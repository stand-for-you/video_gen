import React from 'react';
import { SetP } from './Stage3';
import { M, G, sway, ss, seg, lerp, clamp, flick, V3 } from './k3/core';
import { Night, Mist, Halo, Flakes } from './k3/World';
import { Person } from './k3/Person';
import { Sky3, Tod, ZP, Sign, Entrance, Walk, CatHouse, GiraffeYard, PettingBarn, GorillaPen, ReptileHouse, Cafe, NightHouse, Plains, BusInside, HomeKitchen, HomeFront,
  Cracker, EmptyCoat, LampPost, Tree, Bus, ZooGround, IronFence, drawMap, drawSlip, drawPlains, drawSimple } from './Zoo3';
import { Quad, LION, LIONESS, GOAT, GIRAFFE, WOLF, Croc, Snake, Gorilla, Bat, Birds, Parrot } from './ZooAnimals';
import { KidLine, KidRow, Pell, PellThing, PellHand, HandWrap, Badge } from './ZooPeople';
import { YOU, JONAH, LILY, BEA, DANNY, KIDS, WALT, HALE, DRIVER, TICKET, PELL, ISLA } from './ZooCast';
const ISLA2 = ISLA;
// ===== STORY KIT s: the CONTENT of every scene of "The Lion Cage" (3D only, no camera). SetsL.tsx (16:9) and SetsR.tsx (9:16) each give
// every scene its OWN camera and framing; vert = the 9:16 composition (side things move closer to the centre line).
// Shared keys: tod (day | dusk | night | dawn), fr (framing), and story keys listed at each scene. Time t is seconds into the shot.
type SC = React.FC<SetP>;
const tod = (v: any, d: Tod): Tod => (v?.tod as Tod) || d;
// ---- lions in the cage (4). pose: lie | stand | roar
const Lions: React.FC<{ t: number; pose?: string; near?: boolean }> = ({ t, pose = 'lie', near }) => {
  const P: [V3, number, any][] = [[[-3.0, 0, -2.4], 0.35, LION], [[-0.9, 0, -3.3], -0.2, LIONESS], [[1.0, 0, -2.6], 0.25, LIONESS], [[3.3, 0, -3.2], -0.45, LION]];
  return <>{P.map(([at, r, s], i) => <Quad key={i} s={s} at={near ? [at[0] * 0.8, 0, at[2] * 0.75 - 0.2] : at} rot={r} t={t + i * 0.7} seed={i + 2}
    pose={pose === 'roar' ? 'roar' : pose === 'stand' ? (i % 2 ? 'stand' : 'walk') : i === 3 ? 'stand' : 'lie'} travel={false} speed={0.5} />)}</>;
};
// ---- the class standing at the visitor rail (they face the cage, -z); YOU near the left, Lily and Ms. Pell at the back
const ClassAtRail: React.FC<{ t: number; vert?: boolean }> = ({ t, vert }) => {
  const K = [KIDS[0], JONAH, KIDS[1], KIDS[2], KIDS[3], KIDS[4]]; const xs = vert ? [-1.0, -0.4, 0.3, 0.9, -0.7, 0.6] : [-2.6, -1.6, -0.4, 0.6, 1.8, 2.8];
  return <group>
    {K.map((s, i) => <Person key={i} s={s} at={[xs[i], 0, 2.1 + (i % 2) * 0.5 + (i > 3 ? 0.9 : 0)]} rot={Math.PI + 0.1 * Math.sin(i)} t={t + i} pose="idle" seed={i * 3 + 1} far={i > 3} />)}
    <Person s={YOU} at={[vert ? 0.1 : -0.9, 0, 3.4]} rot={Math.PI - 0.15} t={t} pose="idle" expr="fear" seed={4} />
    <Person s={LILY} at={[vert ? -0.5 : 1.4, 0, 4.6]} rot={Math.PI} t={t} pose="idle" expr="smile" seed={8} rig={{ shRf: -0.3 }} />
    <Pell at={[vert ? -0.15 : 1.75, 0, 5.2]} rot={Math.PI - 0.2} t={t} pose="idle" hold />
  </group>;
};
// 1. the big cat house from the visitor side. keys: gate, lions, wpose (idle|raise|point|reach), wexpr, class (kids at the rail), tod
export const S_cage: SC = ({ t, v, vert }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} indoor density={0.02} amb={0.7} />
  <CatHouse t={t} tod={tod(v, 'dusk')} gate={v?.gate ?? 0.3} shake={v?.shake ?? 0} />
  <Lions t={t} pose={v?.lions} />
  {v?.walt !== false && <Person s={WALT} at={[1.45, 0, -0.75]} rot={v?.wrot ?? 0.15} t={t} pose={v?.wpose || 'idle'} expr={v?.wexpr || 'determined'} seed={5} rig={v?.wpose === 'reach' ? { shRf: 1.1 + 0.25 * Math.abs(Math.sin(t * 3)), elR: 0.2 } : undefined} />}
  {v?.cls && <ClassAtRail t={t} vert={vert} />}
  {v?.you && !v?.cls && <Person s={YOU} at={[vert ? 0.6 : 0.4, 0, 2.6]} rot={Math.PI - 0.25} t={t} pose={v?.ypose || 'idle'} expr={v?.yexpr || 'fear'} seed={4} />}
  {v?.thing && <PellThing at={[vert ? -0.3 : -1.2, 0, v?.thingZ ?? 1.4]} rot={Math.PI} t={t} pose={v?.tpose || 'loom'} open={v?.open ?? 0.85} />}
  {v?.coat && <EmptyCoat at={[-0.6, 0, 0.7]} rot={0.4} />}
</>;
// 2. close on the keeper's gate. keys: gate, slam (gate shuts + bolt during the shot), hand (Walt's hand on the gate)
export const S_gate: SC = ({ t, v }) => {
  const gate = v?.slam ? lerp(0.35, 0, ss(t / 0.5)) : v?.gate ?? 0.3; const bolt = v?.slam ? ss((t - 0.55) / 0.35) : v?.bolt ?? 0;
  return <>
    <Sky3 t={t} tod={tod(v, 'dusk')} indoor density={0.02} amb={0.75} />
    <CatHouse t={t} tod={tod(v, 'dusk')} gate={gate} bolt={bolt} shake={v?.shake ?? 0} />
    <Lions t={t} pose={v?.lions || 'stand'} near />
    <Person s={WALT} at={[1.25, 0, -0.55]} rot={0.55} t={t} pose="reach" expr={v?.wexpr || 'determined'} seed={5} />
    {v?.you && <Person s={YOU} at={[0.8, 0, -1.3]} rot={0.3} t={t} pose="idle" expr="fear" seed={4} tremble={0.6} />}
  </>;
};
// 3. Ranger Walt behind the bars. keys: wpose (raise = four fingers up, point, reach = taps the gate, idle), wexpr, tod
export const S_walt: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} indoor density={0.02} amb={0.75} />
  <CatHouse t={t} tod={tod(v, 'dusk')} gate={v?.gate ?? 0.25} />
  <Lions t={t} pose={v?.lions || 'lie'} near />
  <Person s={WALT} at={[1.45, 0, -0.6]} rot={0.1} t={t} pose={v?.wpose || 'idle'} expr={v?.wexpr || 'determined'} seed={5} rig={v?.wpose === 'reach' ? { shRf: 1.0 + 0.3 * Math.abs(Math.sin(t * 3.2)), elR: 0.15 } : undefined} />
</>;
// 4. the lions, low and close through the bars. keys: lions (lie | stand | roar), thing (the grey thing outside the bars)
export const S_lions: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} indoor density={0.02} amb={0.72} />
  <CatHouse t={t} tod={tod(v, 'dusk')} gate={v?.gate ?? 0} shake={v?.shake ?? 0} />
  <Lions t={t} pose={v?.lions || 'lie'} near />
  {v?.walt && <Person s={WALT} at={[0.4, 0, -3.9]} rot={0.2} t={t} pose="idle" expr="fear" seed={5} />}
  {v?.you && <Person s={YOU} at={[-0.4, 0, -4.1]} rot={0.3} t={t} pose="idle" expr="fear" seed={4} tremble={0.5} />}
</>;
// 5. the zoo entrance in the morning: the bus at the kerb, the class stepping off, Walt at the gate with his box
export const S_entrance: SC = ({ t, v, vert }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <Entrance t={t} tod={tod(v, 'day')} busDoor={1} />
  <group position={[0.5, 0, 1.9]} rotation={[0, 0.52, 0]}><KidLine t={t} n={6} gap={0.8} walk move={0.5} you={2} lily pell={false} zombie={false} youExpr="calm" farFrom={4} /></group>
  <Person s={WALT} at={[vert ? 0.2 : -0.7, 0, 0.9]} rot={0.6} t={t} pose="carry" expr="smile" seed={5} />
  <mesh position={[vert ? 0.5 : -0.4, 1.0, 1.2]} rotation={[0, 0.6, 0]} material={M('#c8a050')}><boxGeometry args={[0.36, 0.16, 0.26]} /></mesh>
</>;
// 6. Walt waist-up at the gate with the box of animal crackers; a kid reaching up. keys: tod, say (mouth moves)
export const S_waltgate: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <Entrance t={t} tod={tod(v, 'day')} bus={v?.bus !== false} busDoor={1} />
  <Person s={WALT} at={[-0.7, 0, 0.9]} rot={0.35} t={t} pose="carry" expr={v?.wexpr || 'smile'} seed={5} rig={v?.say ? { jaw: 0.2 * Math.max(0, Math.sin(t * 9)) } : undefined} />
  <group position={[-0.5, 1.03, 1.28]} rotation={[0, 0.35, 0]}><mesh material={M('#c8a050')}><boxGeometry args={[0.38, 0.17, 0.27]} /></mesh>
    <Sign k="crackers" w={0.34} h={0.12} at={[0, 0.02, 0.14]} draw={drawSimple('ANIMAL CRACKERS', '#8a3a2a', '#f2e2c0')} /></group>
  <Person s={v?.kid === 'you' ? YOU : KIDS[2]} at={[0.05, 0, 1.3]} rot={-1.75} t={t} pose="reach" expr="calm" seed={7} />
  {v?.more && <Person s={KIDS[4]} at={[0.9, 0, 2.6]} rot={-2.5} t={t} pose="idle" seed={9} />}
</>;
// 7. the giraffes backing away to the far corner (morning); the class walks the path in front (along x)
export const S_giraffes: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <GiraffeYard t={t} tod={tod(v, 'day')} />
  <Quad s={GIRAFFE} at={[-1.5, 0, -5.4]} rot={0.2} t={t} pose="back" seed={3} />
  <Quad s={GIRAFFE} at={[1.8, 0, -7.2]} rot={-0.3} t={t + 1} pose="back" seed={6} scale={0.9} />
  {v?.line !== false && <group position={[-3.6, 0, 0.4]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={5} gap={0.85} walk move={0.55} you={3} lily pell zombie={false} youExpr="calm" farFrom={3} /></group>}
</>;
// 8. the goats hiding behind the hay by the barn (day); keys: tod
export const S_goats: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <PettingBarn t={t} tod={tod(v, 'day')} />
  {[[-3.2, -6.4, 0.4], [-2.5, -6.6, -0.3], [3.5, -6.0, 0.2], [2.8, -6.5, 1.0]].map(([x, z, r], i) => <Quad key={i} s={GOAT} at={[x, 0, z]} rot={r + Math.PI} t={t + i} pose={i % 2 ? 'shake' : 'back'} seed={i + 5} travel={false} scale={0.95 + 0.1 * (i % 2)} />)}
  {v?.line && <group position={[-4, 0, 0.9]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={4} gap={0.85} walk move={0.5} you={2} lily pell zombie={false} youExpr="calm" farFrom={3} /></group>}
</>;
// 9. the parrots on their perches in the aviary, gone quiet (day)
export const S_parrots: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <ZooGround t={t} tod={tod(v, 'day')} axis="x" pz={2.2} z0={30} z1={-30} seed={7} />
  <mesh position={[0, 2.4, -1.5]} material={G('#9aa49e', 0.12)}><sphereGeometry args={[3.4, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0, 0, -1.5]} rotation={[0, (i / 10) * Math.PI, 0]} material={M(ZP.iron)}><torusGeometry args={[3.4, 0.015, 3, 24, Math.PI]} /></mesh>)}
  <mesh position={[0, 1.6, -1.5]} rotation={[0, 0, Math.PI / 2]} material={M('#5a4430')}><cylinderGeometry args={[0.04, 0.04, 3.6, 5]} /></mesh>
  <mesh position={[0.4, 2.3, -2.1]} rotation={[0, 0.4, Math.PI / 2]} material={M('#5a4430')}><cylinderGeometry args={[0.035, 0.035, 2.6, 5]} /></mesh>
  <mesh position={[-0.9, 1.2, -1.5]} material={M('#4a3a2a')}><cylinderGeometry args={[0.06, 0.08, 2.4, 5]} /></mesh>
  {[[-1.2, 1.64, -1.5, '#4e6a42'], [-0.3, 1.64, -1.5, '#6a7a3a'], [0.7, 1.64, -1.5, '#4e6a42'], [0.1, 2.34, -2.0, '#5a7a5a'], [1.2, 2.34, -2.4, '#6a6a3a']].map(([x, y, z, c], i) => <Parrot key={i} at={[Number(x), Number(y), Number(z)]} t={t + i} c={String(c)} seed={i + 1} />)}
  <Tree at={[-5, 0, -4]} t={t} seed={91} /><Tree at={[5.5, 0, -3]} t={t} seed={93} />
</>;
// 10. Ms. Pell at the back of the line (day intro), holding the last child's hand. keys: tod, walk
export const S_pell: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <Walk t={t} tod={tod(v, 'day')} post={false} />
  <group position={[0.2, 0, -3.2]}><KidLine t={t} n={3} gap={0.9} walk={v?.walk !== false} move={0.45} you={-1} lily pell zombie={false} farFrom={2} /></group>
</>;
// 11. the visitor badge on her coat: VISITOR, CHAPERONE, and a dashed empty square where a photo should be
export const S_badge: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} />
  <Walk t={t} tod={tod(v, 'day')} post={false} />
  <Pell at={[0, 0, 0]} rot={0.15} t={t} pose="idle" expr="smile" />
</>;
// 12. the line walking down the main path. keys: tod, n, you (index), zombie, pell, horn, offAt, move, turn
export const S_linewalk: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} horn={v?.horn ?? 0} offAt={v?.offAt} off={v?.off ?? 0} />
  <group position={[0.15, 0, v?.z0 ?? -6]}><KidLine t={t} n={v?.n ?? 8} gap={0.95} walk={v?.walk !== false} move={v?.move ?? 0.6} you={v?.you ?? 6} lily={v?.lily !== false} pell={v?.pell !== false}
    zombie={v?.zombie !== false} turn={v?.turn ?? 0} look={[0, 1.2, 14]} youExpr={v?.yexpr || 'fear'} farFrom={v?.farFrom ?? 5} /></group>
</>;
// 13. inside the bus. keys: tod, empty (the empty seat with the map), danny (Danny beside you, drawing), full (every seat taken)
export const S_busin: SC = ({ t, v }) => {
  const kidAt = (i: number): V3 => { const bench = Math.floor(i / 2), slot = i % 2, side = bench % 2 ? 1 : -1, row = Math.floor(bench / 2); return [side * 0.68 + (slot ? 0.21 : -0.21) * side, 0.25, 0.6 - row * 0.95]; };
  const crowd = [KIDS[0], KIDS[1], KIDS[5], JONAH, null, null, KIDS[2], LILY, KIDS[3], KIDS[4], KIDS[1], KIDS[0], ISLA2, KIDS[2], KIDS[5], KIDS[3]];
  return <>
    <Sky3 t={t} tod={tod(v, 'day')} indoor density={0.01} amb={0.9} />
    <BusInside t={t} tod={tod(v, 'day')} />
    {crowd.map((s, i) => s ? <Person key={i} s={s} at={kidAt(i)} rot={0} t={t + i} pose="sit" expr={v?.yawn ? 'sleepy' : 'calm'} seed={i + 2} far={i > 9}
      rig={v?.yawn && i % 3 === 0 ? { jaw: 0.6 * ss(Math.sin(t * 0.9 + i) * 0.5 + 0.5) } : undefined} /> : null)}
    {v?.hale && <Person s={HALE} at={[0.05, 0, 1.45]} rot={Math.PI} t={t} pose="point" expr="calm" seed={12} />}
    <Person s={YOU} at={kidAt(4)} rot={0.1} t={t} pose="sit" expr={v?.yexpr || 'calm'} seed={4} look={v?.danny ? [0.5, 0.1] : undefined} />
    {(v?.danny || v?.full) && <Person s={v?.full ? KIDS[4] : DANNY} at={kidAt(5)} rot={-0.15} t={t} pose="sit" expr="smile" seed={6} rig={v?.danny ? { shRf: 0.9, elR: 1.2, hdX: 0.35 } : undefined} />}
    {v?.danny && <group position={[-0.68, 0.72, -0.2]} rotation={[-1.0, 0, -0.2]}><Sign k="map" w={0.3} h={0.22} at={[0, 0, 0]} draw={drawMap} back="#bcae8e" /></group>}
    {v?.empty && !v?.full && <group position={[-0.89, 0.56, -0.35]} rotation={[-Math.PI / 2, 0, 0.3]}><Sign k="map" w={0.3} h={0.22} at={[0, 0, 0]} draw={drawMap} back="#bcae8e" /></group>}
  </>;
};
// 14. Danny's drawing: a crayon lion on the back of a zoo map, in your hands. keys: tod (the light), pocket (half folded)
export const S_drawing: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'day')} indoor density={0.01} amb={1.0} />
  <BusInside t={t} tod={tod(v, 'day')} />
  <group position={[0, 1.05, -0.4]} rotation={[-0.55 + 0.02 * Math.sin(t * 0.8), 0.04 * Math.sin(t * 0.5), 0]}>
    <Sign k="map" w={0.56} h={0.42} at={[0, 0, 0]} draw={drawMap} back="#bcae8e" />
    {[-1, 1].map((k) => <mesh key={k} position={[k * 0.3, -0.12, 0.03]} scale={[0.05, 0.035, 0.03]} material={M(YOU.skin)}><icosahedronGeometry args={[1, 1]} /></mesh>)}
    {[-1, 1].map((k) => <mesh key={'s' + k} position={[k * 0.36, -0.2, 0.02]} rotation={[0, 0, k * 0.4]} material={M(YOU.topC)}><cylinderGeometry args={[0.05, 0.06, 0.25, 7]} /></mesh>)}
  </group>
</>;
// 15. the arch sign of the zoo (dusk), mist moving
export const S_zoosign: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Entrance t={t} tod={tod(v, 'dusk')} bus={false} open={0.3} />
  <Mist t={t} n={6} area={[-12, 12, -6, 4]} c="#8a6a9a" o={0.16} />
</>;
// 16. YOU on the path, watching (dusk). keys: tod, yexpr, ypose, jonah (Jonah beside you)
export const S_you: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} horn={v?.horn ?? 0} off={v?.off ?? 0} />
  <Person s={YOU} at={[0.2, 0, 0]} rot={v?.yrot ?? 0.25} t={t} pose={v?.ypose || 'idle'} expr={v?.yexpr || 'determined'} seed={4} tremble={v?.tremble} rig={v?.hum ? { jaw: 0 } : undefined} />
  {v?.jonah && <Person s={JONAH} at={[-0.55, 0, -0.3]} rot={0.6} t={t} pose={v?.jpose || 'idle'} expr={v?.jexpr || 'smile'} seed={9} />}
</>;
// 17. the horn speaker on a lamp post, sound rings leaving it. keys: tod, horn, on
export const S_horn: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} horn={v?.horn ?? 1} off={v?.off ?? 0} />
</>;
// 18. the gorilla glass: Jonah laughing at the gorilla, YOU humming beside him. keys: tod, gpose, jexpr, hum
export const S_gorilla: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <GorillaPen t={t} tod={tod(v, 'dusk')} />
  <Gorilla at={[0.6, 0, -2.0]} rot={0.2} t={t} pose={v?.gpose || 'sit'} />
  <Person s={JONAH} at={[-0.3, 0, 0.6]} rot={Math.PI - 0.2} t={t} pose={v?.jpose || 'point'} expr={v?.jexpr || 'smile'} seed={9} rig={v?.jexpr === 'smile' || !v?.jexpr ? { jaw: 0.25 * Math.max(0, Math.sin(t * 7)) } : undefined} />
  <Person s={YOU} at={[0.6, 0, 1.1]} rot={Math.PI + 0.5} t={t} pose="idle" expr={v?.yexpr || 'determined'} seed={4} tremble={0.4} />
</>;
// 19. the class turning to walk to the back of the line (dusk), faces smooth. keys: tod, turn
export const S_turnback: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} horn={0} />
  <group position={[0.1, 0, -5]}><KidLine t={t} n={9} gap={0.9} walk={v?.walk !== false} move={0.4} you={-1} lily pell zombie farFrom={5} turn={v?.turn ?? 0} look={[0, 1, 20]} /></group>
  {v?.you && <Person s={YOU} at={[1.6, 0, 3.0]} rot={-2.6} t={t} pose="idle" expr="fear" seed={4} />}
</>;
// 20. Ms. Pell at the very end of the line with Lily (dusk), smiling. keys: tod, pexpr, walk
export const S_pellend: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} off={v?.off ?? 0} />
  <group position={[0, 0, -1.6]}><KidLine t={t} n={2} gap={0.9} walk={v?.walk !== false} move={0.4} you={-1} lily pell zombie pellExpr={v?.pexpr || 'smile'} farFrom={1} /></group>
</>;
// 21. close: her long grey finger wrapping around Lily's small hand, twice. keys: wrap0, wrap1 (animated over the shot), tod
export const S_handwrap: SC = ({ t, v, len }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} amb={0.9} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} />
  <HandWrap at={[0, 0.72, 0]} rot={[0.1, 0.3, 0]} t={t} wrap={lerp(v?.wrap0 ?? 0.2, v?.wrap1 ?? 1, ss(t / Math.max(1, len * 0.8)))} s={1.4} />
  <pointLight position={[0.4, 1.3, 0.8]} intensity={1.8} distance={3} decay={1.8} color="#c8d0dc" />
</>;
// 22. Lily, smiling, her hand held (dusk); Ms. Pell's coat at the edge of the frame. keys: tod, lexpr
export const S_lily: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} off={v?.off ?? 0} />
  <Person s={LILY} at={[0, 0, 0]} rot={0.3} t={t} pose="idle" expr={v?.lexpr || 'smile'} seed={8} rig={{ shRf: 0.3, shRo: 0.35 }} />
  <Pell at={[0.55, 0, -0.25]} rot={-0.6} t={t} pose="idle" hold />
</>;
// 23. behind the line: the lamp posts switch off one after another toward the camera (dusk -> night). keys: offAt, tod
export const S_lampsoff: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dusk')} amb={0.6} />
  <Walk t={t} tod={tod(v, 'dusk')} post={false} offAt={v?.offAt ?? 0.3} rev />
  <group position={[0.1, 0, -4]}><KidLine t={t} n={6} gap={0.95} walk={v?.walk !== false} move={0.5} you={5} lily pell zombie farFrom={3} /></group>
</>;
// 24. the line stopped; Ms. Pell walks slowly up the line looking into every face (night). keys: pz (her place), lean (she bends to YOU)
export const S_pellwalk: SC = ({ t, v }) => {
  const lean = v?.lean ? ss(t / 1.6) : 0;
  return <>
    <Sky3 t={t} tod={tod(v, 'night')} />
    <Walk t={t} tod={tod(v, 'night')} post={false} off={3} />
    <group position={[-0.25, 0, -4]}><KidLine t={t} n={7} gap={0.95} walk={false} you={6} lily pell={false} zombie farFrom={4} youExpr="fear" /></group>
    <Pell at={[0.45, 0, (v?.pz ?? 2.4) - (v?.lean ? 0 : 0.32 * t)]} rot={Math.PI} t={t} pose={v?.lean ? 'idle' : 'walk'} speed={0.45} expr="smile"
      look={[0.75 + 0.15 * Math.sin(t * 0.8), 0.2 * lean]} />
  </>;
};
// 25. two-shot, close: Ms. Pell leaning in to YOU, you keep your eyes down. keys: lean
export const S_pellclose: SC = ({ t, v }) => {
  const lean = v?.still ? 1 : ss(t / 1.8);
  return <>
    <Sky3 t={t} tod="night" amb={0.75} />
    <Walk t={t} tod="night" post={false} off={4} />
    <Person s={YOU} at={[0, 0, 0]} rot={0.2} t={t} pose="idle" expr="fear" seed={4} tremble={0.7} look={[0, 0.35]} />
    <Person s={PELL} at={[0.7, 0, 0.25]} rot={-1.4} t={t} pose="idle" expr="smile" seed={21} rig={{ spX: 0.32 * lean, hdX: 0.08 * lean, hdY: -0.25 }} />
    <pointLight position={[-0.4, 1.7, 1.4]} intensity={1.4} distance={4} decay={1.8} color={ZP.lamp} />
  </>;
};
// 26. the reptile house: the line walking in between the glowing tanks. keys: walk, n
export const S_lizhouse: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.05} amb={0.45} />
  <ReptileHouse t={t}>
    <group position={[0.1, 0, v?.z0 ?? -1]}><KidLine t={t} n={v?.n ?? 6} gap={0.9} walk={v?.walk !== false} move={0.45} you={v?.you ?? 4} lily pell zombie farFrom={3} /></group>
    <Snake at={[-2.4, 0.95, 0.9]} t={t} /><Snake at={[2.4, 0.95, -1.3]} t={t} c="#5a4a3a" band="#2a2018" seed={3} />
  </ReptileHouse>
</>;
// 27. a tank close: the snake pressed into the far corner, the glass between. keys: kind (snake | lizard)
export const S_tank: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.04} amb={0.5} />
  <ReptileHouse t={t}><Snake at={[-2.75, 0.92, 1.55]} t={t} r={0.04} /><Snake at={[-2.8, 0.92, -0.65]} t={t + 2} c="#7a6a3a" band="#3a2a12" seed={5} /></ReptileHouse>
</>;
// 28. the crocodile pool: the eye rolls toward the end of the line, then shuts. keys: eye (0..1 roll), shut (animated when shutAt is set)
export const S_croc: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.04} amb={0.5} />
  <ReptileHouse t={t}><Croc at={[3.5, 0.12, -6.2]} rot={-0.15} t={t} eye={v?.roll ? ss(t / 1.5) : v?.eye ?? 0} shut={v?.shutAt != null ? ss((t - v.shutAt) / 0.35) : 0} /></ReptileHouse>
  {v?.line && <group position={[0.2, 0, -3.5]}><KidLine t={t} n={3} gap={0.9} walk move={0.4} you={-1} lily pell zombie farFrom={2} /></group>}
</>;
// 29. the glass: the kids and YOU reflected, and behind them, not a woman - the grey thing. keys: look (it turns toward you)
export const S_glassghost: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.04} amb={0.5} />
  <ReptileHouse t={t}>
    <group position={[-3.3, 0, -5.6]}>
      <PellThing at={[0, 0, 0]} rot={Math.PI / 2 + 0.15} t={t} pose="stand" open={0.12} look={[v?.look ? ss(t / 1.4) * 0.9 : 0, 0]} scale={0.82} light={false} />
      <Person s={KIDS[1]} at={[0.3, 0, 0.9]} rot={Math.PI / 2} t={t} pose="walk" travel={false} seed={2} far />
      <Person s={LILY} at={[0.4, 0, -0.75]} rot={Math.PI / 2} t={t} pose="walk" travel={false} seed={8} />
      <pointLight position={[1.0, 2.2, 0]} intensity={1.6} distance={4} decay={1.7} color="#8ab8a8" />
    </group>
    <mesh position={[-2.0, 1.25, -5.6]} rotation={[0, Math.PI / 2, 0]} material={G('#4a7a6a', 0.3)}><planeGeometry args={[2.4, 1.5]} /></mesh>
    <Person s={YOU} at={[-0.5, 0, -4.4]} rot={-0.6} t={t} pose="idle" expr="fear" seed={4} look={[0, 0.35]} />
  </ReptileHouse>
</>;
// 30. the floor tiles, blue and white, and YOUR shoes; the shoes of the line ahead
export const S_tiles: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.03} amb={0.55} />
  <ReptileHouse t={t}><group position={[0, 0, -1.5]}><KidLine t={t} n={3} gap={0.85} walk move={0.3} you={2} lily={false} pell={false} zombie farFrom={9} youExpr="fear" /></group></ReptileHouse>
</>;
// 31. the cafe from the path: the grown-ups behind the big window, the line passing. keys: blinds [3], line, hale (Hale standing)
export const S_cafe: SC = ({ t, v }) => {
  const pre = v?.pre ?? 0, dr = v?.drop ?? 0; const b = [0, 1, 2].map((i) => i < pre ? 1 : i < pre + dr ? ss((t - (i - pre) * 0.9) / 0.8) : 0) as [number, number, number];
  return <>
    <Sky3 t={t} tod="night" />
    <Cafe t={t} blinds={b}>
      <Person s={HALE} at={[-3, 0, -3.55]} rot={v?.hstand ? 0.1 : 0.2} t={t} pose={v?.hstand || v?.drop ? 'idle' : 'sit'} expr={v?.hexpr || 'calm'} seed={12} />
      <Person s={DRIVER} at={[0, 0, -5.2]} rot={0} t={t} pose="sit" expr="calm" seed={13} />
      <Person s={TICKET} at={[3, 0, -3.6]} rot={-0.3} t={t} pose="sit" expr="calm" seed={14} />
      {v?.line !== false && <group position={[-4.5, 0, 0.4]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={5} gap={0.9} walk move={0.5} you={4} lily pell zombie farFrom={3} /></group>}
      {v?.run && <Person s={YOU} at={[-5, 0, 0.5]} rot={Math.PI / 2} t={t} pose="run" expr="fear" seed={4} travel speed={0.7} />}
    </Cafe>
  </>;
};
// 32. inside the cafe: Mrs. Hale at her table looks out at YOU, puts down her cup, stands. keys: stand (animated), hexpr
export const S_hale: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.8} />
  <Cafe t={t} blinds={[0, 1, 2].map((i) => i < (v?.pre ?? 0) ? 1 : 0) as [number, number, number]}>
    <Person s={HALE} at={[-3, 0, -3.55]} rot={0.3} t={t} pose={v?.stand ? 'idle' : 'sit'} expr={v?.hexpr || 'sad'} seed={12} look={[0.2, 0]} />
    <mesh position={[-3.0, 0.82, -3.85]} material={M('#e8e0d0')}><cylinderGeometry args={[0.04, 0.035, 0.09, 8]} /></mesh>
    <Person s={TICKET} at={[3, 0, -3.6]} rot={-0.3} t={t} pose="sit" expr="calm" seed={14} />
  </Cafe>
</>;
// 33. the petting barn at night: the line passing. keys: line
export const S_barn: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" />
  <PettingBarn t={t} tod="night" />
  <Quad s={GOAT} at={[0.6, 0, -1.6]} rot={Math.PI * 0 + 0.1} t={t} pose={v?.gpose || 'shake'} seed={5} travel={false} eyesShut={v?.gpose === 'still' ? 1 : 0} />
  {[[-3.0, -4.6], [3.2, -4.0]].map(([x, z], i) => <Quad key={i} s={GOAT} at={[x, 0, z]} rot={Math.PI} t={t + i} pose="shake" seed={i + 8} travel={false} />)}
  {v?.line !== false && <group position={[-4.5, 0, 0.9]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={5} gap={0.85} walk={v?.walk !== false} move={0.45} you={4} lily pell zombie farFrom={3} /></group>}
  {v?.run && <Person s={YOU} at={[-5.5, 0, 1.0]} rot={Math.PI / 2} t={t} pose="run" expr="fear" seed={4} travel speed={0.7} />}
</>;
// 34. the little goat at the fence, YOUR hand with the animal cracker. keys: gpose (shake | reach | chew | scream | still), cracker (shown in your hand)
export const S_goat: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.8} />
  <PettingBarn t={t} tod="night" />
  <Quad s={GOAT} at={[0.25, 0, -1.45]} rot={0} t={t} pose={v?.gpose || 'shake'} seed={5} travel={false} eyesShut={v?.gpose === 'still' ? 1 : 0} />
  <Person s={YOU} at={[0.35, 0, 0.35]} rot={Math.PI + 0.35} t={t} pose={v?.cracker ? 'reach' : 'idle'} expr="fear" seed={4} tremble={0.5} />
  {v?.cracker && <Cracker at={[0.12, 0.86, -0.42]} rot={[0, 0.3, 0]} s={1.3} />}
</>;
// 35. every animal screams: birds burst out of the trees, wolves howl, the gorilla screams (night). keys: what (birds | wolves)
export const S_scream: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" />
  <Walk t={t} tod="night" post={false} off={2} fenceL={false} />
  <Birds t={t} n={26} at={[-4, 2.8, -6]} spread={8} rise={1.4} />
  <Birds t={t + 0.6} n={14} at={[6, 3.8, -18]} spread={7} rise={1.3} seed={8} />
  {v?.wolves && [[-4.6, -3.6, 0.6], [-6, -5, 0.2], [-3.8, -6.2, 0.9]].map(([x, z, r], i) => <Quad key={i} s={WOLF} at={[x, 0, z]} rot={r} t={t + i} pose="howl" seed={i + 3} travel={false} />)}
  {v?.gorilla && <Gorilla at={[3.6, 0, -4]} rot={-0.6} t={t} pose="scream" />}
</>;
// 36. the line stopped: every head turned to YOU, eyes glassy (YOU's point of view). keys: turn (animated)
export const S_heads: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" />
  <PettingBarn t={t} tod="night" />
  <group position={[-5.6, 0, 1.0]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={8} gap={0.85} walk={false} you={-1} lily pell zombie farFrom={4}
    turn={v?.turn != null ? v.turn : ss(t / 0.8)} look={[v?.lx ?? 1.6, 1.2, v?.lz ?? -3.6]} pellAway={v?.let ? 1 : 0} /></group>
</>;
// 37. the night house: the line going in between the red floor lights. keys: walk, door, flicker, wrap, alone (YOU alone in the dark)
export const S_nh: SC = ({ t, v }) => <>
  <Night t={t} indoor sky="#0c0608" fog="#24101a" density={0.04} amb={0.85} ambC="#7a4a54" moonI={1.1} moonC="#9a6a7a" rim={0.4} fill={0.3} disc={null} stars={false} />
  <NightHouse t={t} flicker={v?.flicker ?? 0} door={v?.dooropen ? ss(t / 0.5) : v?.door ?? 0} wrap={v?.wrap ? ss(t / 1.2) : 0}>
    {!v?.alone && <group position={[0.1, 0, v?.z0 ?? -2]}><KidLine t={t} n={4} gap={0.8} walk move={0.45} you={v?.you ?? 3} lily pell={false} zombie farFrom={2} /></group>}
    {v?.alone && <Person s={YOU} at={[0.15, 0, -1.2]} rot={v?.yrot ?? 0.3} t={t} pose="idle" expr={v?.yexpr || 'fear'} seed={4} tremble={v?.tremble ?? 0.7} rig={v?.still ? { shLf: 0.02, shRf: 0.02, hdX: 0.3 } : undefined} />}
    {v?.thing && <PellThing at={[v?.tx ?? -0.4, 0, v?.tz ?? 1.8]} rot={v?.trot ?? Math.PI} t={t} pose={v?.tpose || 'crawl'} open={0.4} scale={0.9} light={false} />}
  </NightHouse>
</>;
// 38. close, in the dark: something soft brushes YOUR cheek - one long grey finger from the dark. keys: touch (cheek | neck | ear), breath
export const S_feather: SC = ({ t, v }) => {
  const reach = v?.away ? 1 - ss(t / 1.1) : ss(t / 1.2); const y = v?.touch === 'neck' ? 0.95 : v?.touch === 'ear' ? 1.13 : 1.06;
  return <>
    <Night t={t} indoor sky="#0c0608" fog="#24101a" density={0.04} amb={0.9} ambC="#7a4a54" moonI={1.1} moonC="#9a6a7a" rim={0.5} fill={0.3} disc={null} stars={false} />
    <NightHouse t={t}>
      <Person s={YOU} at={[0, 0, 0]} rot={0.15} t={t} pose="idle" expr="fear" seed={4} tremble={0.9} rig={{ hdX: 0.32, shLf: 0.02, shRf: 0.02 }} />
      <PellHand at={[-0.62 + 0.36 * reach, y + 0.02 * Math.sin(t * 2), 0.02]} rot={[0, Math.PI / 2 - 0.15, 0.1]} t={t} glove={1} open={0.12} s={0.45} />
      {v?.breath && <Halo at={[-0.16, 1.07, 0.1]} r={0.15} c="#c8d0d8" o={0.18 + 0.1 * Math.sin(t * 2.2)} t={t} />}
      <pointLight position={[0.6, 1.3, 0.8]} intensity={1.6} distance={3} decay={1.8} color="#ff5040" />
    </NightHouse>
  </>;
};
// 39. the bats under the ceiling folding their wings over their faces
export const S_bats: SC = ({ t, v }) => <>
  <Night t={t} indoor sky="#0c0608" fog="#24101a" density={0.03} amb={0.85} ambC="#7a4a54" moonI={1.2} moonC="#9a6a7a" rim={0.5} fill={0.4} disc={null} stars={false} />
  <NightHouse t={t} wrap={v?.wrap ? ss(t / 1.4) : 0} />
  <pointLight position={[0, 2.5, -1.5]} intensity={5} distance={6} decay={1.5} color="#ff6a5a" /><pointLight position={[0, 2.45, 0.4]} intensity={4.5} distance={5} decay={1.5} color="#e0aaa4" /><pointLight position={[0, 2.5, -3.6]} intensity={3.5} distance={5} decay={1.5} color="#ff7a6a" /><pointLight position={[0.5, 2.6, 0.8]} intensity={1.8} distance={5} decay={1.6} color="#8a9ac8" />
</>;
// 40. the African Plains fence and its rusty sign (night)
export const S_fence: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.7} />
  <Plains t={t} beam={v?.beam ?? 0} />
  {v?.line && <group position={[-4, 0, 4.2]} rotation={[0, -Math.PI / 2, 0]}><KidLine t={t} n={4} gap={0.85} walk move={0.45} you={3} lily pell zombie farFrom={3} /></group>}
</>;
// 41. the dead enclosure: claw marks, the dry moat; the class in a row along it, Ms. Pell in front. keys: count (her pointing arm), shadow, row, pell, thing
export const S_kidrow: SC = ({ t, v, vert }) => <>
  <Sky3 t={t} tod="night" amb={0.72} />
  <Plains t={t} fence={v?.fence ?? false} shadow={v?.shadow ?? (v?.grow ? lerp(v.grow[0], v.grow[1], ss(t / 1.6)) : 0)} beam={v?.beam ?? 0} />
  {v?.row !== false && <KidRow t={t} at={[0, 0, -2.45]} n={vert ? 5 : 8} gap={vert ? 0.56 : 0.6} you={vert ? 4 : 6} answered={v?.answered ?? 0} farFrom={vert ? 9 : 7} />}
  {v?.pell !== false && <Pell at={[v?.px ?? 0.2, 0, v?.pz ?? 0.2]} rot={Math.PI + (v?.prot ?? 0)} t={t} pose={v?.ppose || 'idle'} expr="smile" seed={21} />}
  {v?.lamp !== false && <pointLight position={[0.6, 2.4, 2.6]} intensity={3.2} distance={9} decay={1.6} color="#c8d4e8" />}
</>;
// 42. her hand, close: the glove slides off, the long grey fingers folded like an umbrella begin to open. keys: glove0/1, open0/1 (animated)
export const S_pellhand: SC = ({ t, v, len }) => {
  const k = ss(t / Math.max(1, len * 0.85));
  return <>
    <Sky3 t={t} tod="night" amb={0.8} />
    <Plains t={t} fence={false} shadow={0} />
    <PellHand at={[0, 1.1, 0]} rot={[0.15, 0, 0]} t={t} glove={lerp(v?.glove0 ?? 0, v?.glove1 ?? 1, k)} open={lerp(v?.open0 ?? 0, v?.open1 ?? 0, k)} s={1.3} />
    <Person s={PELL} at={[0.25, 0, -1.05]} rot={0} t={t} pose="reach" expr="smile" seed={21} far />
    <pointLight position={[0.5, 1.6, 1.2]} intensity={2.4} distance={3} decay={1.8} color="#c8d4e8" />
  </>;
};
// 43. over the fence: the flashlight beam swinging across the zoo from the big cat house (night)
export const S_beam: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.6} />
  <Plains t={t} beam={1} shadow={0} />
  <group position={[-16, 0, -26]}><CatHouseOut t={t} /></group>
  {v?.you && <Person s={YOU} at={[0.6, 0, -1.2]} rot={Math.PI - 0.6} t={t} pose="idle" expr="determined" seed={4} look={[0, -0.35]} />}
</>;
// the big cat house from outside: brick, a lit doorway, a sign, a lamp
export const CatHouseOut: React.FC<{ t: number; tod?: Tod }> = ({ t, tod: td = 'night' }) => <group>
  <mesh position={[0, 2.4, 0]} material={M(ZP.brick)}><boxGeometry args={[10, 4.8, 6]} /></mesh>
  <mesh position={[0, 5.0, 0]} material={M('#3a3028')}><boxGeometry args={[10.6, 0.4, 6.6]} /></mesh>
  <mesh position={[0, 1.3, 3.02]} material={G('#ffc070', td === 'night' ? 0.95 : 0.5)}><boxGeometry args={[1.6, 2.6, 0.02]} /></mesh>
  {[-3.2, -1.8, 1.8, 3.2].map((x) => <mesh key={x} position={[x, 3.2, 3.02]} material={G('#e8a860', td === 'night' ? 0.85 : 0.3)}><boxGeometry args={[0.9, 0.8, 0.02]} /></mesh>)}
  <Sign k="bigcats" w={3.0} h={0.6} at={[0, 4.1, 3.04]} draw={drawSimple('BIG CAT HOUSE')} />
  <pointLight position={[0, 1.6, 4.2]} intensity={4} distance={10} decay={1.5} color={ZP.lamp} />
  <Halo at={[0, 1.4, 3.3]} r={1.6} c={ZP.lampGlow} o={0.32} t={t} />
</group>;
// 44. YOU running down the dark path toward the light, lamps out. keys: past (cafe | barn | nh), the cat house ahead
export const S_dash: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.66} />
  <Walk t={t} tod="night" post={false} off={7} fenceL={false} />
  <group position={[0.3, 0, -46]}><CatHouseOut t={t} /></group>
  <Person s={YOU} at={[0.2, 0, -2]} rot={Math.PI} t={t} pose="run" expr="fear" seed={4} travel={v?.travel !== false} speed={0.8} />
  {v?.goat && <group position={[-3.2, 0, -6]}><Quad s={GOAT} at={[0, 0, 0]} rot={0.6} t={t} pose="still" seed={5} eyesShut={1} /></group>}
</>;
// 45. the grey thing coming fast, on too many feet (night path). keys: open
export const S_chase: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.66} />
  <Walk t={t} tod="night" post={false} off={7} fenceL={false} />
  <PellThing at={[0, 0, v?.z0 ?? 4]} rot={Math.PI} t={t} pose="run" open={v?.open ?? 1} run travel speed={0.55} />
</>;
// 46. the big cat house from outside at night, the light in the doorway (YOU arriving). keys: you
export const S_catout: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" amb={0.66} />
  <ZooGround t={t} tod="night" z0={14} z1={-4} seed={88} />
  <group position={[0, 0, -5]}><CatHouseOut t={t} /></group>
  {[[-8, -4], [8, -3], [-9, 3], [9, 4]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 120} />)}
  {v?.you && <Person s={YOU} at={[0.2, 0, 3.5 - (v?.travel ? 0 : 0)]} rot={Math.PI} t={t} pose="run" expr="fear" seed={4} travel speed={0.7} />}
</>;
// 47. inside the cage, behind the lions: Walt's hand on YOUR shoulder; the thing beyond the bars. keys: thing, hand
export const S_shoulder: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'night')} indoor density={0.02} amb={0.7} />
  <CatHouse t={t} tod={tod(v, 'night')} gate={0} bolt={1} />
  <Lions t={t} pose={v?.lions || 'stand'} near />
  <Person s={YOU} at={[0.3, 0, -3.9]} rot={0.1} t={t} pose="idle" expr="fear" seed={4} tremble={0.6} />
  <Person s={WALT} at={[0.85, 0, -4.25]} rot={-0.35} t={t} pose="reach" expr={v?.wexpr || 'fear'} seed={5} tremble={0.5} rig={{ shRf: 0.75, shRo: -0.25, elR: 0.6 }} />
  {v?.thing && <PellThing at={[-0.8, 0, 1.7]} rot={Math.PI} t={t} pose={v?.tpose || 'crouch'} open={0.5} scale={0.95} />}
</>;
// 48. dawn in the cat house: the windows grey then gold; only an empty grey coat at the bars. keys: tod
export const S_dawn: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dawn')} indoor density={0.015} amb={0.85} />
  <CatHouse t={t} tod={tod(v, 'dawn')} gate={0} bolt={1} lamps={0.4} />
  <Lions t={t} pose="lie" near />
  <EmptyCoat at={[-0.6, 0, 0.7]} rot={0.4} />
  {v?.you && <><Person s={YOU} at={[0.3, 0, -3.9]} rot={0.1} t={t} pose="sit" expr="sleepy" seed={4} /><Person s={WALT} at={[1.1, 0, -4.2]} rot={-0.3} t={t} pose="idle" expr="sad" seed={5} /></>}
  <Flakes t={t} n={90} kind="dust" box={[-5, 5, 0.5, 4, -5, 2]} />
</>;
// 49. the bus at the gate in the morning, every face at the windows; Walt waving with his box. keys: wave
export const S_busmorning: SC = ({ t, v }) => <>
  <Sky3 t={t} tod={tod(v, 'dawn')} />
  <Entrance t={t} tod={tod(v, 'dawn')} busDoor={0} />
  <Person s={WALT} at={[-0.6, 0, 1.0]} rot={0.5} t={t} pose={v?.wave ? 'raise' : 'carry'} expr="smile" seed={5} rig={v?.wave ? { shRf: 2.5 + 0.25 * Math.sin(t * 4), shRo: 0.3 + 0.2 * Math.sin(t * 4) } : undefined} />
</>;
// 50. home: Bea runs out of the front door to meet YOU (day)
export const S_home: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="day" />
  <HomeFront t={t} door={1} />
  <Person s={BEA} at={[0, 0, -0.6]} rot={0} t={t} pose="run" expr="smile" seed={11} travel speed={0.5} />
  <Person s={YOU} at={[0.35, 0, 4.5]} rot={Math.PI} t={t} pose="idle" expr="sad" seed={4} />
</>;
// 51. the kitchen fridge with the permission slip (and the slip close). keys: none
export const S_fridge: SC = ({ t, v }) => <>
  <Night t={t} indoor sky="#b8b0a4" fog="#a8a094" density={0.01} amb={0.95} ambC="#c8c0b4" moonI={1.6} moonC="#fff0dc" disc={null} stars={false} />
  <HomeKitchen t={t} />
  {v?.bea && <Person s={BEA} at={[-0.4, 0, -1.4]} rot={0.6} t={t} pose="idle" expr="smile" seed={11} />}
</>;
// 52. Ms. Pell's true shape in the open (the exhibit), outside the bars, backing away; keys: open, tpose
export const S_thing: SC = ({ t, v }) => <>
  <Sky3 t={t} tod="night" indoor density={0.02} amb={0.66} />
  <CatHouse t={t} tod="night" gate={v?.gate ?? 0} bolt={v?.gate ? 0 : 1} shake={v?.shake ?? 0} />
  {v?.walt && <Person s={WALT} at={[1.45, 0, -0.75]} rot={0.3} t={t} pose="reach" expr="fear" seed={5} />}
  <PellThing at={[-0.6, 0, v?.back ? 1.4 + ss(t / 2) * 1.2 : 1.4]} rot={Math.PI} t={t} pose={v?.tpose || 'stand'} open={v?.open ?? 0.7} />
  <Lions t={t} pose={v?.lions || 'roar'} near />
</>;
// the end screen backdrop: the cat house bars at night, one lion lying, mist (the End3 overlay draws the question)
export const S_endback: SC = ({ t }) => <>
  <Sky3 t={t} tod="night" indoor density={0.03} amb={0.55} />
  <CatHouse t={t} tod="night" gate={0} bolt={1} lamps={0.6} />
  <Lions t={t} pose="lie" near />
</>;
export const _S = { flick, clamp, Mist, Bus, IronFence, LampPost, Badge, sway, Bat, Croc, drawSlip, drawPlains, Snake, LION };
