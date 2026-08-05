# Closed Seed 3D Design Contract

## Scope

Replace only the existing closed-seed mesh in `v2.js`. Do not change copy, layout, other plants, media, navigation, animation timing, or section positioning.

## Approved visual target

- Match the supplied reference image as closely as a real-time Three.js object permits.
- Closed, elongated spindle/seed silhouette with naturally tapered ends.
- Six longitudinal, inflated shell lobes arranged around the long axis.
- Raised, continuous seams/ridges separating the lobes; no open slit.
- Smooth metallic-silver surface with bright white highlights and darker silver valleys.
- Preserve the current seed location, float/parallax behavior, and responsive footprint.

## Implementation

- Build one indexed parametric `BufferGeometry` around the seed's long axis.
- Modulate radius by angle for six lobes and by axial position for tapered tips.
- Use smooth vertex normals and a dedicated silver `MeshPhysicalMaterial`.
- Keep geometry generation isolated in a helper so numeric shape invariants can be tested.
- Retain the existing scene/camera/renderer pipeline and seed group interface.

## Acceptance criteria

1. The seed is visibly closed and has exactly six longitudinal lobes.
2. Both ends taper without holes, pinching artifacts, or visible broken triangles.
3. The material reads as polished silver metal, not gray plastic.
4. No non-seed DOM, text, plant model, asset, or behavior changes.
5. Automated geometry tests and the existing test suite pass.
6. Desktop and mobile screenshots show the seed at the intended position and scale.
7. At least one screenshot-driven correction pass is completed before deployment.

## Known fidelity boundary

Pixel-identical rendering cannot be guaranteed across GPUs and displays. Geometry, silhouette, lobe structure, camera view, and material response are the controlled match criteria.
