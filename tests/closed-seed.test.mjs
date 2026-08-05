import assert from "node:assert/strict";
import { createClosedSeedGeometry } from "../seed-geometry.mjs";

const geometry = createClosedSeedGeometry();
const position = geometry.getAttribute("position");
const normal = geometry.getAttribute("normal");

assert.equal(geometry.userData.lobes, 6, "the seed must have exactly six longitudinal lobes");
assert.ok(geometry.index?.count > 0, "the seed must use indexed triangle geometry");
assert.equal(position.count, normal.count, "every seed vertex must have a smooth normal");
assert.ok([...position.array].every(Number.isFinite), "all seed positions must be finite");
assert.ok([...normal.array].every(Number.isFinite), "all seed normals must be finite");

geometry.computeBoundingBox();
const size = geometry.boundingBox.getSize({
  x: 0,
  y: 0,
  z: 0,
  subVectors(max, min) {
    this.x = max.x - min.x;
    this.y = max.y - min.y;
    this.z = max.z - min.z;
    return this;
  },
});
assert.ok(size.x / Math.max(size.y, size.z) > 2, "the seed must have an elongated spindle silhouette");

const tipTolerance = 0.0001;
const minX = geometry.boundingBox.min.x;
const maxX = geometry.boundingBox.max.x;
for (let index = 0; index < position.count; index += 1) {
  const x = position.getX(index);
  if (Math.abs(x - minX) > tipTolerance && Math.abs(x - maxX) > tipTolerance) continue;
  assert.ok(Math.hypot(position.getY(index), position.getZ(index)) < tipTolerance, "both seed tips must be closed");
}

console.log("closed seed geometry contract passed");
