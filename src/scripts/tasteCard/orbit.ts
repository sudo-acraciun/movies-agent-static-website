// Where the genre circles stand: the app's own layout (app repo,
// src/components/stats/genreOrbitLayout.ts). Circles whose areas are the
// counts, most first: the first in the middle, the rest around it, touching
// neither it nor each other.
export interface OrbitCircle {
  x: number;
  y: number;
  r: number;
}

// The gap between two circles and the smallest one drawn, against the first
// circle's radius.
const GAP = 0.07;
const SMALLEST = 0.5;
const STEPS = 10;
// The first satellite's place, degrees clockwise from three o'clock.
const FIRST_AT = -52;
// The first circle is never wider than this share of the width: one genre alone
// would otherwise fill the page.
const LEAD_SHARE = 0.3;

/** `needs` are the least radii that hold each circle's words. */
export function genreOrbit(
  counts: number[],
  width: number,
  maxHeight: number,
  needs: number[],
): { circles: OrbitCircle[]; height: number } {
  const floors = counts.map(() => SMALLEST);
  let orbit = place(counts, width, maxHeight, floors);
  for (let step = 1; step <= STEPS; step++) {
    const short = orbit.circles.reduce((last, c, i) => (c.r < needs[i] ? i : last), -1);
    if (short < 0) break;
    // Whatever grows one grows all before it, so none passes a larger count.
    floors.fill(SMALLEST + (step / STEPS) * (1 - SMALLEST), 0, short + 1);
    orbit = place(counts, width, maxHeight, floors);
  }
  return orbit;
}

function place(counts: number[], width: number, maxHeight: number, floors: number[]) {
  const top = Math.max(1, ...counts);
  const [lead, ...around] = counts.map((count, i) => Math.max(Math.sqrt(count / top), floors[i]));
  const n = around.length;
  const turn = 2 * Math.PI;

  // The least angle that keeps two neighbours apart, each at its own distance.
  const apartBy = (i: number, j: number, distance: number[]) => {
    const a = distance[i];
    const b = distance[j];
    const apart = around[i] + around[j] + GAP;
    return Math.acos(Math.max(-1, Math.min(1, (a * a + b * b - apart * apart) / (2 * a * b))));
  };
  const arcsAt = (distance: number[]) => around.map((_, i) => (n > 1 ? apartBy(i, (i + 1) % n, distance) : 0));
  const sum = (list: number[]) => list.reduce((total, value) => total + value, 0);

  let distance = around.map((r) => lead + r + GAP);
  for (let grow = 1.02; n > 2 && sum(arcsAt(distance)) > turn; grow *= 1.02) {
    distance = around.map((r) => (lead + r + GAP) * grow);
  }
  const arcs = arcsAt(distance);
  const spare = n > 0 ? (turn - sum(arcs)) / n : 0;

  const unit: OrbitCircle[] = [{ x: 0, y: 0, r: lead }];
  let at = (FIRST_AT * Math.PI) / 180;
  around.forEach((r, i) => {
    if (i > 0) at += n === 2 ? Math.PI : arcs[i - 1] + spare;
    unit.push({ x: distance[i] * Math.cos(at), y: distance[i] * Math.sin(at), r });
  });

  const left = Math.min(...unit.map((c) => c.x - c.r));
  const topEdge = Math.min(...unit.map((c) => c.y - c.r));
  const unitWidth = Math.max(...unit.map((c) => c.x + c.r)) - left;
  const unitHeight = Math.max(...unit.map((c) => c.y + c.r)) - topEdge;
  const scale = Math.min(width / unitWidth, maxHeight / unitHeight, width * LEAD_SHARE);
  const offset = (width - unitWidth * scale) / 2;
  return {
    circles: unit.map((c) => ({ x: offset + (c.x - left) * scale, y: (c.y - topEdge) * scale, r: c.r * scale })),
    height: unitHeight * scale,
  };
}
