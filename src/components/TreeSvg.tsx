import React from 'react';
import {
  ActiveTool,
  BackdropMode,
  DrawnGarland,
  GarlandStyle,
  ORNAMENT_OPTIONS,
  OrnamentStyle,
  PlacedOrnament,
  PlacedStar,
  SvgPoint,
  TreeColor,
  TreeShape,
} from '../types/tree';

interface TreeSvgProps {
  shape: TreeShape;
  color: TreeColor;
  placedStar: PlacedStar | null;
  placedOrnaments: PlacedOrnament[];
  drawnGarlands: DrawnGarland[];
  inProgressGarland: DrawnGarland | null;
  activeTool: ActiveTool;
  backdrop: BackdropMode;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onSvgPointerDown: (e: React.PointerEvent<SVGSVGElement>) => void;
  onSvgPointerMove: (e: React.PointerEvent<SVGSVGElement>) => void;
  onSvgPointerUp: (e: React.PointerEvent<SVGSVGElement>) => void;
  onSvgPointerCancel: (e: React.PointerEvent<SVGSVGElement>) => void;
  className?: string;
}

interface TierSpec {
  shoulderX: number;
  shoulderY: number;
  dipX: number;
  dipY: number;
  curlR: number;
  branchThick: number;
  notchX: number;
  notchY: number;
  leftOffsetY?: number;
  leftOffsetX?: number;
}

interface ShapeSpec {
  apexX: number;
  apexY: number;
  apexLean: number;
  bottomDipY: number;
  trunkWidth: number;
  trunkTopY: number;
  tiers: TierSpec[];
}

const CX = 220;

const SHAPE_SPECS: Record<TreeShape, ShapeSpec> = {
  fin: {
    apexX: CX,
    apexY: 74,
    apexLean: -2,
    bottomDipY: 458,
    trunkWidth: 44,
    trunkTopY: 444,
    tiers: [
      {
        shoulderX: 0,
        shoulderY: 74,
        dipX: 54,
        dipY: 196,
        curlR: 16,
        branchThick: 14,
        notchX: 28,
        notchY: 208,
        leftOffsetY: -6,
        leftOffsetX: -3,
      },
      {
        shoulderX: 28,
        shoulderY: 208,
        dipX: 76,
        dipY: 318,
        curlR: 17,
        branchThick: 15,
        notchX: 38,
        notchY: 330,
        leftOffsetY: 5,
        leftOffsetX: 2,
      },
      {
        shoulderX: 38,
        shoulderY: 330,
        dipX: 98,
        dipY: 442,
        curlR: 18,
        branchThick: 16,
        notchX: 0,
        notchY: 458,
        leftOffsetY: -4,
        leftOffsetX: -2,
      },
    ],
  },
  large: {
    apexX: CX,
    apexY: 92,
    apexLean: -2,
    bottomDipY: 460,
    trunkWidth: 62,
    trunkTopY: 446,
    tiers: [
      {
        shoulderX: 0,
        shoulderY: 92,
        dipX: 92,
        dipY: 222,
        curlR: 23,
        branchThick: 18,
        notchX: 44,
        notchY: 232,
        leftOffsetY: -6,
        leftOffsetX: -4,
      },
      {
        shoulderX: 44,
        shoulderY: 232,
        dipX: 128,
        dipY: 334,
        curlR: 24,
        branchThick: 19,
        notchX: 62,
        notchY: 344,
        leftOffsetY: 6,
        leftOffsetX: 3,
      },
      {
        shoulderX: 62,
        shoulderY: 344,
        dipX: 162,
        dipY: 442,
        curlR: 25,
        branchThick: 20,
        notchX: 0,
        notchY: 460,
        leftOffsetY: -5,
        leftOffsetX: -4,
      },
    ],
  },
  haut: {
    apexX: CX,
    apexY: 56,
    apexLean: 4,
    bottomDipY: 460,
    trunkWidth: 50,
    trunkTopY: 446,
    tiers: [
      {
        shoulderX: 0,
        shoulderY: 56,
        dipX: 54,
        dipY: 162,
        curlR: 16,
        branchThick: 14,
        notchX: 26,
        notchY: 172,
        leftOffsetY: 4,
        leftOffsetX: -2,
      },
      {
        shoulderX: 26,
        shoulderY: 172,
        dipX: 76,
        dipY: 258,
        curlR: 18,
        branchThick: 15,
        notchX: 38,
        notchY: 268,
        leftOffsetY: -5,
        leftOffsetX: 3,
      },
      {
        shoulderX: 38,
        shoulderY: 268,
        dipX: 98,
        dipY: 354,
        curlR: 20,
        branchThick: 16,
        notchX: 48,
        notchY: 364,
        leftOffsetY: 5,
        leftOffsetX: -3,
      },
      {
        shoulderX: 48,
        shoulderY: 364,
        dipX: 118,
        dipY: 444,
        curlR: 21,
        branchThick: 17,
        notchX: 0,
        notchY: 460,
        leftOffsetY: -4,
        leftOffsetX: 2,
      },
    ],
  },
};

const COLOR_FILLS: Record<TreeColor, string> = {
  'vert-fonce': '#2F5E25',
  'vert-clair': '#5A9A49',
  blanc: '#FFFFFF',
  'vert-neige': '#2F5E25',
};

function fmt(n: number): string {
  return n.toFixed(1);
}

interface CurlPoints {
  dipX: number;
  dipY: number;
  ox: number;
  oy: number;
  tx: number;
  ty: number;
  ix: number;
  iy: number;
  bx: number;
  by: number;
  budEndX: number;
  budEndY: number;
  inTopX: number;
  inTopY: number;
  inOutX: number;
  inOutY: number;
  underX: number;
  underY: number;
}

function getRightCurlPoints(dipXAbs: number, dipY: number, r: number, thick: number): CurlPoints {
  const ox = dipXAbs + r * 1.08;
  const oy = dipY - r * 0.88;
  const tx = dipXAbs + r * 0.42;
  const ty = dipY - r * 1.54;
  const ix = dipXAbs - r * 0.08;
  const iy = dipY - r * 1.05;
  const bx = dipXAbs + r * 0.18;
  const by = dipY - r * 0.72;
  const inset = Math.max(4.5, r * 0.27);
  return {
    dipX: dipXAbs,
    dipY,
    ox,
    oy,
    tx,
    ty,
    ix,
    iy,
    bx,
    by,
    budEndX: bx + inset * 0.65,
    budEndY: by - inset * 0.85,
    inTopX: tx,
    inTopY: ty + inset,
    inOutX: ox - inset,
    inOutY: oy + 1,
    underX: dipXAbs - 4,
    underY: dipY + thick,
  };
}

function getLeftCurlPoints(dipXAbs: number, dipY: number, r: number, thick: number): CurlPoints {
  const ox = dipXAbs - r * 1.08;
  const oy = dipY - r * 0.88;
  const tx = dipXAbs - r * 0.42;
  const ty = dipY - r * 1.54;
  const ix = dipXAbs + r * 0.08;
  const iy = dipY - r * 1.05;
  const bx = dipXAbs - r * 0.18;
  const by = dipY - r * 0.72;
  const inset = Math.max(4.5, r * 0.27);
  return {
    dipX: dipXAbs,
    dipY,
    ox,
    oy,
    tx,
    ty,
    ix,
    iy,
    bx,
    by,
    budEndX: bx - inset * 0.65,
    budEndY: by - inset * 0.85,
    inTopX: tx,
    inTopY: ty + inset,
    inOutX: ox + inset,
    inOutY: oy + 1,
    underX: dipXAbs + 4,
    underY: dipY + thick,
  };
}

function buildWhimsicalTreePath(shape: TreeShape): {
  treePath: string;
  snowPatches: string[];
  snowDots: Array<{ x: number; y: number; r: number }>;
} {
  const spec = SHAPE_SPECS[shape];
  const tiers = spec.tiers;
  const apexX = spec.apexX + spec.apexLean;
  const apexY = spec.apexY;

  const segments: string[] = [];
  const snowPatches: string[] = [];
  const snowDots: Array<{ x: number; y: number; r: number }> = [];

  segments.push(`M ${fmt(apexX - 3.5)} ${fmt(apexY + 4)}`);
  segments.push(
    `C ${fmt(apexX - 2)} ${fmt(apexY - 2)}, ${fmt(apexX + 2)} ${fmt(apexY - 2)}, ${fmt(apexX + 3.5)} ${fmt(apexY + 4)}`
  );

  for (let i = 0; i < tiers.length; i++) {
    const t = tiers[i];
    const startX = i === 0 ? apexX + 3.5 : CX + t.shoulderX;
    const startY = i === 0 ? apexY + 4 : t.shoulderY;
    const dipXAbs = CX + t.dipX;
    const c = getRightCurlPoints(dipXAbs, t.dipY, t.curlR, t.branchThick);

    segments.push(
      `C ${fmt(startX + (c.dipX - startX) * 0.34)} ${fmt(startY + (c.dipY - startY) * 0.56)}, ${fmt(c.dipX - t.curlR * 0.8)} ${fmt(c.dipY + 3)}, ${fmt(c.dipX)} ${fmt(c.dipY)}`
    );
    segments.push(
      `C ${fmt(c.dipX + t.curlR * 0.65)} ${fmt(c.dipY - 1)}, ${fmt(c.ox + 2)} ${fmt(c.dipY - t.curlR * 0.32)}, ${fmt(c.ox)} ${fmt(c.oy)}`
    );
    segments.push(
      `C ${fmt(c.ox - 2)} ${fmt(c.oy - t.curlR * 0.58)}, ${fmt(c.tx + t.curlR * 0.38)} ${fmt(c.ty)}, ${fmt(c.tx)} ${fmt(c.ty)}`
    );
    segments.push(
      `C ${fmt(c.tx - t.curlR * 0.36)} ${fmt(c.ty)}, ${fmt(c.ix - 1)} ${fmt(c.iy - t.curlR * 0.25)}, ${fmt(c.ix)} ${fmt(c.iy)}`
    );
    segments.push(
      `C ${fmt(c.ix + 1)} ${fmt(c.iy + t.curlR * 0.25)}, ${fmt(c.bx - 3)} ${fmt(c.by + 1)}, ${fmt(c.bx)} ${fmt(c.by)}`
    );
    segments.push(
      `C ${fmt(c.bx + 4)} ${fmt(c.by + 2)}, ${fmt(c.bx + 5)} ${fmt(c.by - 4)}, ${fmt(c.budEndX)} ${fmt(c.budEndY)}`
    );
    segments.push(
      `C ${fmt(c.ix + 5)} ${fmt(c.iy + 2)}, ${fmt(c.inTopX - t.curlR * 0.16)} ${fmt(c.inTopY)}, ${fmt(c.inTopX)} ${fmt(c.inTopY)}`
    );
    segments.push(
      `C ${fmt(c.inTopX + t.curlR * 0.24)} ${fmt(c.inTopY)}, ${fmt(c.inOutX)} ${fmt(c.oy - t.curlR * 0.36)}, ${fmt(c.inOutX)} ${fmt(c.inOutY)}`
    );
    segments.push(
      `C ${fmt(c.inOutX)} ${fmt(c.inOutY + t.curlR * 0.58)}, ${fmt(c.dipX + t.curlR * 0.32)} ${fmt(c.underY)}, ${fmt(c.underX)} ${fmt(c.underY)}`
    );

    if (i < tiers.length - 1) {
      const nx = CX + t.notchX;
      const ny = t.notchY;
      segments.push(
        `Q ${fmt((c.underX + nx) * 0.5)} ${fmt(c.underY + 4)}, ${fmt(nx)} ${fmt(ny)}`
      );
    }

    const snowSpanY = startY + (c.dipY - startY) * 0.42;
    const snowSpanX = startX + (c.dipX - startX) * 0.44;
    snowPatches.push(
      [
        `M ${fmt(snowSpanX - 8)} ${fmt(snowSpanY - 8)}`,
        `Q ${fmt(c.dipX - t.curlR * 0.5)} ${fmt(c.dipY + 2)}, ${fmt(c.dipX)} ${fmt(c.dipY)}`,
        `Q ${fmt(c.ox + 2)} ${fmt(c.oy + 4)}, ${fmt(c.ox)} ${fmt(c.oy)}`,
        `Q ${fmt(c.tx + 6)} ${fmt(c.ty)}, ${fmt(c.tx)} ${fmt(c.ty)}`,
        `Q ${fmt(c.tx - 8)} ${fmt(c.ty + 6)}, ${fmt(c.tx - 4)} ${fmt(c.ty + 14)}`,
        `Q ${fmt(c.dipX - 8)} ${fmt(c.dipY + 12)}, ${fmt(snowSpanX - 10)} ${fmt(snowSpanY + 7)}`,
        'Z',
      ].join(' ')
    );
  }

  const lastTier = tiers[tiers.length - 1];
  const leftLastDipX = CX - lastTier.dipX + (lastTier.leftOffsetX ?? 0);
  const leftLastDipY = lastTier.dipY + (lastTier.leftOffsetY ?? 0);
  const leftLastUnderX = leftLastDipX + 4;
  const leftLastUnderY = leftLastDipY + lastTier.branchThick;

  segments.push(
    `Q ${fmt(CX)} ${fmt(spec.bottomDipY + 12)}, ${fmt(leftLastUnderX)} ${fmt(leftLastUnderY)}`
  );

  for (let i = tiers.length - 1; i >= 0; i--) {
    const t = tiers[i];
    const dipXAbs = CX - t.dipX + (t.leftOffsetX ?? 0);
    const dipY = t.dipY + (t.leftOffsetY ?? 0);
    const c = getLeftCurlPoints(dipXAbs, dipY, t.curlR, t.branchThick);

    if (i < tiers.length - 1) {
      const nextT = tiers[i];
      const notchX = CX - nextT.notchX + (nextT.leftOffsetX ?? 0) * 0.4;
      const notchY = nextT.notchY + (nextT.leftOffsetY ?? 0) * 0.5;
      segments.push(
        `Q ${fmt((notchX + c.underX) * 0.5)} ${fmt(c.underY + 4)}, ${fmt(c.underX)} ${fmt(c.underY)}`
      );
    }

    segments.push(
      `C ${fmt(c.dipX - t.curlR * 0.32)} ${fmt(c.underY)}, ${fmt(c.inOutX)} ${fmt(c.inOutY + t.curlR * 0.58)}, ${fmt(c.inOutX)} ${fmt(c.inOutY)}`
    );
    segments.push(
      `C ${fmt(c.inOutX)} ${fmt(c.oy - t.curlR * 0.36)}, ${fmt(c.inTopX - t.curlR * 0.24)} ${fmt(c.inTopY)}, ${fmt(c.inTopX)} ${fmt(c.inTopY)}`
    );
    segments.push(
      `C ${fmt(c.inTopX + t.curlR * 0.16)} ${fmt(c.inTopY)}, ${fmt(c.ix - 5)} ${fmt(c.iy + 2)}, ${fmt(c.budEndX)} ${fmt(c.budEndY)}`
    );
    segments.push(
      `C ${fmt(c.bx - 5)} ${fmt(c.by - 4)}, ${fmt(c.bx - 4)} ${fmt(c.by + 2)}, ${fmt(c.bx)} ${fmt(c.by)}`
    );
    segments.push(
      `C ${fmt(c.bx + 3)} ${fmt(c.by + 1)}, ${fmt(c.ix - 1)} ${fmt(c.iy + t.curlR * 0.25)}, ${fmt(c.ix)} ${fmt(c.iy)}`
    );
    segments.push(
      `C ${fmt(c.ix + 1)} ${fmt(c.iy - t.curlR * 0.25)}, ${fmt(c.tx + t.curlR * 0.36)} ${fmt(c.ty)}, ${fmt(c.tx)} ${fmt(c.ty)}`
    );
    segments.push(
      `C ${fmt(c.tx - t.curlR * 0.38)} ${fmt(c.ty)}, ${fmt(c.ox + 2)} ${fmt(c.oy - t.curlR * 0.58)}, ${fmt(c.ox)} ${fmt(c.oy)}`
    );
    segments.push(
      `C ${fmt(c.ox - 2)} ${fmt(c.dipY - t.curlR * 0.32)}, ${fmt(c.dipX - t.curlR * 0.65)} ${fmt(c.dipY - 1)}, ${fmt(c.dipX)} ${fmt(c.dipY)}`
    );

    const targetX = i === 0 ? apexX - 3.5 : CX - t.shoulderX + (tiers[i - 1]?.leftOffsetX ?? 0) * 0.4;
    const targetY = i === 0 ? apexY + 4 : t.shoulderY + (tiers[i - 1]?.leftOffsetY ?? 0) * 0.5;

    segments.push(
      `C ${fmt(c.dipX + t.curlR * 0.8)} ${fmt(c.dipY + 3)}, ${fmt(targetX + (c.dipX - targetX) * 0.34)} ${fmt(targetY + (c.dipY - targetY) * 0.56)}, ${fmt(targetX)} ${fmt(targetY)}`
    );

    const snowSpanY = targetY + (c.dipY - targetY) * 0.42;
    const snowSpanX = targetX + (c.dipX - targetX) * 0.44;
    snowPatches.push(
      [
        `M ${fmt(snowSpanX + 8)} ${fmt(snowSpanY - 8)}`,
        `Q ${fmt(c.dipX + t.curlR * 0.5)} ${fmt(c.dipY + 2)}, ${fmt(c.dipX)} ${fmt(c.dipY)}`,
        `Q ${fmt(c.ox - 2)} ${fmt(c.oy + 4)}, ${fmt(c.ox)} ${fmt(c.oy)}`,
        `Q ${fmt(c.tx - 6)} ${fmt(c.ty)}, ${fmt(c.tx)} ${fmt(c.ty)}`,
        `Q ${fmt(c.tx + 8)} ${fmt(c.ty + 6)}, ${fmt(c.tx + 4)} ${fmt(c.ty + 14)}`,
        `Q ${fmt(c.dipX + 8)} ${fmt(c.dipY + 12)}, ${fmt(snowSpanX + 10)} ${fmt(snowSpanY + 7)}`,
        'Z',
      ].join(' ')
    );
  }

  segments.push('Z');

  snowPatches.push(
    [
      `M ${fmt(apexX - 40)} ${fmt(apexY - 4)}`,
      `L ${fmt(apexX + 40)} ${fmt(apexY - 4)}`,
      `L ${fmt(apexX + 38)} ${fmt(apexY + 42)}`,
      `Q ${fmt(apexX + 14)} ${fmt(apexY + 50)}, ${fmt(apexX)} ${fmt(apexY + 40)}`,
      `Q ${fmt(apexX - 14)} ${fmt(apexY + 52)}, ${fmt(apexX - 38)} ${fmt(apexY + 40)}`,
      'Z',
    ].join(' ')
  );

  tiers.forEach((t, idx) => {
    const midY = (t.shoulderY + t.dipY) * 0.55;
    snowDots.push(
      { x: CX - t.dipX * 0.34 + (idx % 2 === 0 ? 6 : -8), y: midY - 6, r: 4.5 },
      { x: CX + t.dipX * 0.28 + (idx % 2 === 0 ? -5 : 7), y: midY + 12, r: 3.6 }
    );
  });

  return {
    treePath: segments.join(' '),
    snowPatches,
    snowDots,
  };
}

function buildRoundedStarPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number
): string {
  const total = points * 2;
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < total; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push({
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    });
  }

  const mids = pts.map((p, idx) => {
    const next = pts[(idx + 1) % pts.length];
    return { x: (p.x + next.x) / 2, y: (p.y + next.y) / 2 };
  });

  let d = `M ${fmt(mids[mids.length - 1].x)} ${fmt(mids[mids.length - 1].y)}`;
  for (let i = 0; i < pts.length; i++) {
    d += ` Q ${fmt(pts[i].x)} ${fmt(pts[i].y)}, ${fmt(mids[i].x)} ${fmt(mids[i].y)}`;
  }
  return d + ' Z';
}

function buildSmoothFreehandPath(points: SvgPoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${fmt(points[0].x)} ${fmt(points[0].y)} L ${fmt(points[0].x + 0.1)} ${fmt(points[0].y)}`;
  }
  let d = `M ${fmt(points[0].x)} ${fmt(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${fmt(points[i].x)} ${fmt(points[i].y)}, ${fmt(midX)} ${fmt(midY)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${fmt(last.x)} ${fmt(last.y)}`;
  return d;
}

function samplePolyline(points: SvgPoint[], spacing: number): SvgPoint[] {
  if (points.length === 0) return [];
  const sampled: SvgPoint[] = [points[0]];
  let accum = 0;

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const dx = curr.x - prev.x;
    const dy = curr.y - prev.y;
    const segLen = Math.hypot(dx, dy);
    if (segLen < 0.001) continue;

    let distAlong = spacing - accum;
    while (distAlong <= segLen) {
      const ratio = distAlong / segLen;
      sampled.push({
        x: prev.x + dx * ratio,
        y: prev.y + dy * ratio,
      });
      distAlong += spacing;
    }
    accum = segLen - (distAlong - spacing);
  }
  return sampled;
}

function getOrnamentPalette(style: OrnamentStyle, treeColor: TreeColor): string[] {
  if (style === 'givrees' && treeColor === 'blanc') {
    return ['#B8D0E2', '#D4E4F0'];
  }
  return ORNAMENT_OPTIONS.find((o) => o.id === style)?.colors ?? ['#F5A623'];
}

export const TreeSvg: React.FC<TreeSvgProps> = ({
  shape,
  color,
  placedStar,
  placedOrnaments,
  drawnGarlands,
  inProgressGarland,
  activeTool,
  backdrop,
  svgRef,
  onSvgPointerDown,
  onSvgPointerMove,
  onSvgPointerUp,
  onSvgPointerCancel,
  className = '',
}) => {
  const spec = SHAPE_SPECS[shape];
  const treeFill = COLOR_FILLS[color];
  const isNight = backdrop === 'nuit';
  const showSnow = color === 'vert-neige';

  const { treePath, snowPatches, snowDots } = React.useMemo(
    () => buildWhimsicalTreePath(shape),
    [shape]
  );

  const trunkHalfW = spec.trunkWidth / 2;

  const allGarlands = inProgressGarland
    ? [...drawnGarlands, inProgressGarland]
    : drawnGarlands;

  const renderGarland = (garland: DrawnGarland) => {
    const pathD = buildSmoothFreehandPath(garland.points);
    if (!pathD) return null;

    if (garland.style === 'ruban-rouge') {
      return (
        <path
          key={garland.id}
          d={pathD}
          fill="none"
          stroke="#DF5135"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    }

    if (garland.style === 'perles-or') {
      const beads = samplePolyline(garland.points, 11);
      return (
        <g key={garland.id}>
          {beads.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={idx % 2 === 0 ? 4.6 : 3.4}
              fill={idx % 2 === 0 ? '#F4B22A' : '#FAD06C'}
            />
          ))}
        </g>
      );
    }

    // lumineuse
    const bulbs = samplePolyline(garland.points, 19);
    const cordColor = color === 'blanc' ? '#8FA79B' : '#1E3C18';
    return (
      <g key={garland.id}>
        <path
          d={pathD}
          fill="none"
          stroke={cordColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {bulbs.map((pt, idx) => (
          <g key={idx}>
            <circle
              cx={pt.x}
              cy={pt.y + 4}
              r={isNight ? 9 : 6.8}
              fill="#FFE680"
              opacity={isNight ? 0.36 : 0.32}
            />
            <circle
              cx={pt.x}
              cy={pt.y + 4}
              r={4.4}
              fill={idx % 2 === 0 ? '#FFE270' : '#FFB946'}
            />
          </g>
        ))}
      </g>
    );
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 440 535"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Sapin ${shape} ${color}`}
      onPointerDown={onSvgPointerDown}
      onPointerMove={onSvgPointerMove}
      onPointerUp={onSvgPointerUp}
      onPointerCancel={onSvgPointerCancel}
      className={`select-none ${activeTool ? 'touch-none cursor-crosshair' : ''} ${className}`}
    >
      <defs>
        <clipPath id="treeSilhouetteClip">
          <path d={treePath} />
        </clipPath>
      </defs>

      {/* Soft flat ground shadow under tree */}
      <ellipse
        cx={CX}
        cy="508"
        rx={shape === 'large' ? 116 : shape === 'fin' ? 68 : 90}
        ry="12"
        fill={isNight ? '#0C1714' : '#DDD9CE'}
      />

      {/* Cute flat terracotta trunk — zero stroke */}
      <path
        d={`M ${fmt(CX - trunkHalfW)} ${fmt(spec.trunkTopY)} L ${fmt(CX + trunkHalfW)} ${fmt(spec.trunkTopY)} C ${fmt(CX + trunkHalfW + 2)} 478, ${fmt(CX + trunkHalfW + 3)} 504, ${fmt(CX + trunkHalfW - 8)} 507 C ${fmt(CX + 10)} 510, ${fmt(CX - 10)} 510, ${fmt(CX - trunkHalfW + 8)} 507 C ${fmt(CX - trunkHalfW - 3)} 504, ${fmt(CX - trunkHalfW - 2)} 478, ${fmt(CX - trunkHalfW)} ${fmt(spec.trunkTopY)} Z`}
        fill="#D85337"
      />

      {/* Main Whimsical Flat Tree Silhouette — zero stroke */}
      <path d={treePath} fill={treeFill} />

      {/* Snow-dusted patches & snow dots clipped inside silhouette */}
      {showSnow && (
        <g clipPath="url(#treeSilhouetteClip)">
          {snowPatches.map((p, idx) => (
            <path key={idx} d={p} fill="#FFFFFF" />
          ))}
          {snowDots.map((dot, idx) => (
            <circle key={idx} cx={dot.x} cy={dot.y} r={dot.r} fill="#FFFFFF" />
          ))}
        </g>
      )}

      {/* User-drawn freehand garlands */}
      <g pointerEvents="none">
        {allGarlands.map((g) => renderGarland(g))}
      </g>

      {/* User-placed ornaments (Boules) */}
      <g pointerEvents="none">
        {placedOrnaments.map((orb) => {
          const palette = getOrnamentPalette(orb.style, color);
          const fill = palette[orb.colorIndex % palette.length];
          return (
            <circle
              key={orb.id}
              cx={orb.x}
              cy={orb.y}
              r={orb.r}
              fill={fill}
            />
          );
        })}
      </g>

      {/* User-placed star topper */}
      {placedStar && (
        <g pointerEvents="none">
          {placedStar.style === 'doree' && (
            <path
              d={buildRoundedStarPath(placedStar.x, placedStar.y, 23, 10.5, 5)}
              fill="#F4B22A"
            />
          )}
          {placedStar.style === 'polaire' && (
            <g>
              <path
                d={buildRoundedStarPath(placedStar.x, placedStar.y, 25, 7.5, 8)}
                fill="#F9D356"
              />
              <circle cx={placedStar.x} cy={placedStar.y} r="5.5" fill="#FFF3B8" />
            </g>
          )}
          {placedStar.style === 'rouge' && (
            <path
              d={buildRoundedStarPath(placedStar.x, placedStar.y, 23, 10.5, 5)}
              fill="#DF5135"
            />
          )}
        </g>
      )}
    </svg>
  );
};
