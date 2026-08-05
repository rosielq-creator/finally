import * as THREE from "three";

export function createClosedSeedGeometry({
  length = 3.45,
  radius = .72,
  lobes = 6,
  axialSegments = 56,
  radialSegments = 96,
  lobeDepth = .18,
} = {}) {
  const vertices = [-length / 2, 0, 0];
  const indices = [];
  const ringCount = axialSegments - 1;

  for (let ring = 1; ring < axialSegments; ring += 1) {
    const t = ring / axialSegments;
    const x = (t - .5) * length;
    const taper = Math.pow(Math.sin(Math.PI * t), .58);
    const shoulder = .9 + .1 * Math.sin(Math.PI * t);
    for (let segment = 0; segment < radialSegments; segment += 1) {
      const theta = segment / radialSegments * Math.PI * 2;
      const petal = 1 + lobeDepth * Math.cos(lobes * theta);
      const profile = radius * taper * shoulder * petal;
      vertices.push(x, Math.cos(theta) * profile, Math.sin(theta) * profile * .9);
    }
  }

  const endTip = vertices.length / 3;
  vertices.push(length / 2, 0, 0);

  for (let segment = 0; segment < radialSegments; segment += 1) {
    const next = (segment + 1) % radialSegments;
    indices.push(0, 1 + next, 1 + segment);
  }

  for (let ring = 0; ring < ringCount - 1; ring += 1) {
    const current = 1 + ring * radialSegments;
    const following = current + radialSegments;
    for (let segment = 0; segment < radialSegments; segment += 1) {
      const next = (segment + 1) % radialSegments;
      const a = current + segment;
      const b = current + next;
      const c = following + segment;
      const d = following + next;
      indices.push(a, b, c, b, d, c);
    }
  }

  const lastRing = 1 + (ringCount - 1) * radialSegments;
  for (let segment = 0; segment < radialSegments; segment += 1) {
    const next = (segment + 1) % radialSegments;
    indices.push(lastRing + segment, lastRing + next, endTip);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.userData.lobes = lobes;
  return geometry;
}
