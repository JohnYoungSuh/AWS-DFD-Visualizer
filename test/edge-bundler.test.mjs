import test from 'node:test';
import assert from 'node:assert/strict';
import { 
    aggregateEdges, 
    worseHopStatus, 
    getEdgeStrokeWidth, 
    getLinkGeometry,
    getLinkLabelMetrics,
    resolveLinkLabelLayouts
} from '../src/components/AwsDfdVisualizer/parsers/edgeBundler.js';

test('worseHopStatus prioritizes critical violations over warnings and planned states', () => {
    assert.equal(worseHopStatus('ok', 'warning'), 'warning');
    assert.equal(worseHopStatus('warning', 'violation'), 'violation');
    assert.equal(worseHopStatus('planned', 'incident'), 'incident');
    assert.equal(worseHopStatus('ok', 'noncompliant'), 'noncompliant');
    assert.equal(worseHopStatus('noncompliant', 'violation'), 'violation');
    assert.equal(worseHopStatus('planned', 'non-compliant'), 'non-compliant');
    assert.equal(worseHopStatus('ok', 'planned'), 'planned');
    assert.equal(worseHopStatus('ok', 'ok'), 'ok');
});

test('aggregateEdges deduplicates bidirectional relationships and aggregates count & protocols', () => {
    const rawLinks = [
        { source: 'server-a', target: 'server-b', label: 'HTTP/80', status: 'OK' },
        { source: 'server-b', target: 'server-a', label: 'HTTPS/443', status: 'warning' },
        { source: 'server-a', target: 'server-b', label: 'SSH/22', status: 'violation' }
    ];

    const aggregated = aggregateEdges(rawLinks);
    assert.equal(aggregated.length, 1);
    const edge = aggregated[0];
    
    // Canonical key sorts source and target deterministically
    assert.equal(edge.count, 3);
    assert.equal(edge.status, 'violation'); // Worst hop status preserved
    assert.ok(edge.label.includes('HTTP/80'));
    assert.ok(edge.label.includes('HTTPS/443'));
    assert.ok(edge.label.includes('SSH/22'));
});

test('getEdgeStrokeWidth scales logarithmically within [2, 10]px bounds', () => {
    // 0 rows -> clamped to 2px floor
    assert.equal(getEdgeStrokeWidth(0), 2);
    
    // 1 row -> 2 + log2(2) = 3px
    assert.equal(getEdgeStrokeWidth(1), 3);

    // 7 rows -> 2 + log2(8) = 5px
    assert.equal(getEdgeStrokeWidth(7), 5);

    // 100 rows -> 2 + log2(101) ~ 8.65px
    const w100 = getEdgeStrokeWidth(100);
    assert.ok(w100 > 8 && w100 < 9);

    // 500 rows -> clamped to 10px ceiling
    assert.equal(getEdgeStrokeWidth(500), 10);
});

test('getLinkGeometry returns geometry and styling attributes for links', () => {
    const source = { id: 'src', x: 100, y: 100 };
    const target = { id: 'tgt', x: 400, y: 100 };

    // Standard OK link in Zero Trust mode
    const okLink = { source, target, label: 'HTTPS', status: 'OK' };
    const okGeom = getLinkGeometry(okLink, {}, true, target, source);
    assert.ok(okGeom);
    assert.equal(okGeom.strokeColor, '#00FF00');
    assert.equal(okGeom.strokeDash, 'none');
    assert.equal(okGeom.markerEnd, 'url(#arrow-green)');

    // Violated link in Zero Trust mode
    const violLink = { source, target, label: 'SSH/22', status: 'violation' };
    const violGeom = getLinkGeometry(violLink, {}, true, target, source);
    assert.ok(violGeom);
    assert.equal(violGeom.isViolated, true);
    assert.equal(violGeom.strokeColor, '#FF0000');
    assert.equal(violGeom.strokeDash, '4,4');
    assert.equal(violGeom.markerEnd, 'url(#arrow-red)');

    // Noncompliant link in Zero Trust mode
    const ncLink = { source, target, label: 'Custom Protocol', status: 'noncompliant' };
    const ncGeom = getLinkGeometry(ncLink, {}, true, target, source);
    assert.ok(ncGeom);
    assert.equal(ncGeom.isNonCompliant, true);
    assert.equal(ncGeom.strokeColor, '#FFA500');
    assert.equal(ncGeom.strokeDash, '5,3');
    assert.equal(ncGeom.markerEnd, 'url(#arrow-amber)');

    // Planned link in Zero Trust mode
    const plannedLink = { source, target, label: 'Future Migration', status: 'planned' };
    const plannedGeom = getLinkGeometry(plannedLink, {}, true, target, source);
    assert.ok(plannedGeom);
    assert.equal(plannedGeom.isPlanned, true);
    assert.equal(plannedGeom.strokeColor, '#FFA500');
    assert.equal(plannedGeom.strokeDash, '6,4');
    assert.equal(plannedGeom.markerEnd, 'url(#arrow-amber)');
});

const pillBoxFromPos = (link, pos, config = {}) => {
    const metrics = getLinkLabelMetrics(link, config);
    const pillH = metrics.pillHeight || metrics.badgeHeight;
    return {
        x1: pos.midX - metrics.totalWidth / 2,
        y1: pos.midY - pillH / 2,
        x2: pos.midX + metrics.totalWidth / 2,
        y2: pos.midY - pillH / 2 + metrics.totalHeight
    };
};

const aabbOverlap = (a, b) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;

test('resolveLinkLabelLayouts separates crossing Zero-Trust edge labels with identical midpoints', () => {
    const nodes = [
        { id: 'iam-user', x: 200, y: 100 },
        { id: 'iam-admin', x: 600, y: 100 },
        { id: 'app-1', x: 600, y: 500 },
        { id: 'app-2', x: 200, y: 500 }
    ];
    const links = [
        { source: nodes[0], target: nodes[2], label: 'HTTPS/443', boundaries: 'vpc-prod', status: 'OK', count: 12 },
        { source: nodes[1], target: nodes[3], label: 'SSH/22', boundaries: 'vpc-mgmt', status: 'violation', count: 4 }
    ];

    const layouts = resolveLinkLabelLayouts(links, nodes, { layoutMode: 'zero-trust' }, true);
    assert.equal(layouts.size, 2);

    const pos0 = layouts.get(0);
    const pos1 = layouts.get(1);
    assert.ok(pos0 && pos1);
    assert.equal(aabbOverlap(pillBoxFromPos(links[0], pos0), pillBoxFromPos(links[1], pos1)), false);
    assert.ok(pos0.isOffset || pos1.isOffset);
});

test('resolveLinkLabelLayouts separates same-row horizontal edge pills and avoids intermediate node cards', () => {
    const nodes = [
        { id: 'alb', x: 150, y: 550, width: 280, height: 100 },
        { id: 'waf', x: 500, y: 550, width: 280, height: 100 },
        { id: 'app', x: 850, y: 550, width: 280, height: 100 },
        { id: 'db', x: 1200, y: 550, width: 280, height: 100 }
    ];
    const links = [
        { source: nodes[0], target: nodes[3], label: 'TCP/443 (52 flows)', status: 'OK' },
        { source: nodes[1], target: nodes[2], label: 'TCP/8080 (18 flows)', status: 'OK' }
    ];

    const layouts = resolveLinkLabelLayouts(links, nodes, { layoutMode: 'zero-trust' }, true);
    assert.equal(layouts.size, 2);

    const box0 = pillBoxFromPos(links[0], layouts.get(0));
    const box1 = pillBoxFromPos(links[1], layouts.get(1));
    assert.equal(aabbOverlap(box0, box1), false);
});

test('getLinkGeometry computes arc-shifted midpoint in Force mode when smoothEdges is true', () => {
    const source = { id: 'a', x: 100, y: 300 };
    const target = { id: 'b', x: 500, y: 300 };
    const link = { source, target, label: 'HTTPS/443', status: 'OK' };

    const smoothGeom = getLinkGeometry(link, { layoutMode: 'force', smoothEdges: 'true' }, false, target, source);
    const straightGeom = getLinkGeometry(link, { layoutMode: 'force', smoothEdges: 'false' }, false, target, source);

    assert.equal(straightGeom.midY, 300);
    assert.ok(smoothGeom.midY < 300);
});
