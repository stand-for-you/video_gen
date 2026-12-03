import * as THREE from 'three';
// ===== THE INK LINE (engine v0.5). Fixed engine file: do not change per story.
// Every solid body gets an inverted-hull shell (BackSide, pushed out along its normal) drawn in ink. That is what makes a
// character read as a clean, closed, drawn figure instead of melting into a dark room. Without it a flat-shaded model in a
// night scene has no edge at all where its colour happens to match the wall behind it.
//
// WHY THE SHELL IS PUSHED IN PIXELS, NOT SCALED
// Scaling the hull up by a factor does not work: on a 6 m wall the factor rounds to 1.0 and the line disappears, and on a
// thin plate it fattens the wrong axis. So the shell is pushed out along the vertex normal in VIEW space by exactly the
// world distance that covers `uPx` pixels at that vertex's depth. A hand 30 cm away and a house 40 m away then carry the
// same line weight, which is what a drawn frame does.
//   projectionMatrix[1][1] == 1 / tan(fovY / 2)
//   world units per pixel at depth d == 2 * d / (resH * projectionMatrix[1][1])
//
// WHY THERE IS A SECOND NORMAL ATTRIBUTE
// Box, cylinder and cone geometry have SPLIT normals at their corners, so a shell built on the raw normals tears open at
// every edge. `aInkNormal` = normalize(position - centre), measured in half-extents, is gap-free for every convex
// primitive this engine uses, and on a long thin wall it pushes sideways instead of forward.
export const INK = '#0a0a0c';
let RES_H = 1080;
const mats: THREE.ShaderMaterial[] = [];
const cache = new Map<string, THREE.ShaderMaterial>();
// Call once per composition with the render height, so a 1080-tall frame and a 1920-tall Reel carry the same line weight.
export const setInkResolution = (h: number) => { RES_H = h; for (const m of mats) m.uniforms.uResH.value = h; };
export const inkMaterial = (px: number, color = INK): THREE.ShaderMaterial => {
  const key = px + '|' + color;
  const hit = cache.get(key); if (hit) return hit;
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { uPx: { value: px }, uResH: { value: RES_H }, uColor: { value: new THREE.Color(color) } },
    vertexShader: `
      attribute vec3 aInkNormal;
      uniform float uPx; uniform float uResH;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * aInkNormal);
        float depth = max(0.0001, -mv.z);
        float perPx = 2.0 * depth / (uResH * projectionMatrix[1][1]);
        mv.xyz += n * (uPx * perPx);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 1.0); }`,
  });
  cache.set(key, m); mats.push(m); return m;
};
// add the gap-free shell normal (once per geometry)
export const withInkNormal = (geo: THREE.BufferGeometry): THREE.BufferGeometry => {
  if (geo.getAttribute('aInkNormal')) return geo;
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  if (!pos) return geo;
  geo.computeBoundingBox();
  const bb = geo.boundingBox!;
  const cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
  const hx = Math.max(1e-4, (bb.max.x - bb.min.x) / 2), hy = Math.max(1e-4, (bb.max.y - bb.min.y) / 2), hz = Math.max(1e-4, (bb.max.z - bb.min.z) / 2);
  const a = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    let x = (pos.getX(i) - cx) / hx, y = (pos.getY(i) - cy) / hy, z = (pos.getZ(i) - cz) / hz;
    const l = Math.hypot(x, y, z) || 1;
    a[i * 3] = x / l; a[i * 3 + 1] = y / l; a[i * 3 + 2] = z / l;
  }
  geo.setAttribute('aInkNormal', new THREE.BufferAttribute(a, 3));
  return geo;
};
// Does this mesh get a line? Only solid, lit, reasonably sized bodies do.
// Skipped on purpose: glow and flame (MeshBasicMaterial), mist and halo sprites, anything see-through, instanced woods
// and grass (one shell for 700 blades would be meaningless and ruinous), and anything smaller than `minR` across -
// eye whites, pupils, freckles, buttons. A line around a pupil reads as a smudge, not as drawing.
const wants = (m: THREE.Mesh, minR: number): boolean => {
  if ((m as any).isInstancedMesh || (m as any).isPoints || (m as any).isSprite) return false;
  if (m.userData.noInk) return false;
  const mat = m.material as THREE.Material;
  if (!mat || Array.isArray(mat)) return false;
  if (!(mat as any).isMeshStandardMaterial) return false;      // basic/glow materials are light, not matter
  if (mat.transparent && (mat as any).opacity < 0.95) return false;
  const geo = m.geometry;
  if (!geo) return false;
  if (!geo.boundingSphere) geo.computeBoundingSphere();
  const r = geo.boundingSphere?.radius ?? 0;
  const s = m.getWorldScale(new THREE.Vector3());
  return r * Math.max(s.x, s.y, s.z) >= minR;
};
// Walk a subtree once and give every solid mesh its shell. The shell is added as a CHILD of the mesh, so it inherits every
// transform the rig applies for free and never has to be kept in step by hand.
export const applyInk = (root: THREE.Object3D, px: number, color = INK, minR = 0.022) => {
  const todo: THREE.Mesh[] = [];
  root.updateWorldMatrix(true, true);
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as any).isMesh || m.userData.inkShell || m.userData.inked) return;
    if (wants(m, minR)) todo.push(m); else m.userData.inked = true;   // remember the decision, so this costs nothing next frame
  });
  for (const m of todo) {
    const shell = new THREE.Mesh(withInkNormal(m.geometry), inkMaterial(px, color));
    shell.renderOrder = -1;
    shell.userData.inkShell = true;
    shell.frustumCulled = false;
    m.userData.inked = true;
    m.add(shell);
  }
};
