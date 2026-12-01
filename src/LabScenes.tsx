import React from 'react';
import { SetP } from './Stage3';
import { M, G, sway, ss, seg, clamp, V3 } from './k3/core';
import { Person, Pose, Expr } from './k3/Person';
import { Mist } from './k3/World';
import { Candle } from './k3/Fx';
import { LabEnv, LabSuite, Institute, Briefing, Office, Theatre, Void, DreamRoom, CRT, TapeDeck, Logbook, Clipboard, Tray, IVStand, PhotoFrame, Chalkboard, Crucifix, RED } from './Lab3';
import { ARTHUR, ARTHUR_HOME, ARTHUR_TEARS, KERR, VALE, REED, REYES, SURGEON1, SURGEON2, MARGARET, DEAD, STAFF } from './LabCast';
// ===== STORY KIT t: the CONTENT of every scene of "Gateway of the Mind" (3D only, no camera). SetsL.tsx (16:9) and SetsR.tsx (9:16)
// each give every scene its OWN camera; vert = the 9:16 composition (side things move toward the centre line).
// Time t = seconds into the shot. Every scene keeps something moving: reels, tubes, mist, breathing, heads turning, drips, ash.
type SC = React.FC<SetP>;
const A = (v: any) => (v?.tears ? ARTHUR_TEARS : ARTHUR);
// ---- the team in the observation room, standing at the glass (they face the white room, -z). who: list of ids
const TEAM: Record<string, any> = { kerr: KERR, vale: VALE, reed: REED, reyes: REYES };
const Team: React.FC<{ t: number; who?: string[]; vert?: boolean; pose?: Record<string, Pose>; expr?: Expr; turn?: number }> = ({ t, who = ['kerr', 'vale', 'reed', 'reyes'], vert, pose = {}, expr = 'calm', turn = 0 }) => {
  const xs: Record<string, number> = vert ? { kerr: -0.35, vale: 0.45, reed: 0.05, reyes: -0.75 } : { kerr: -1.5, vale: 0.9, reed: -0.3, reyes: 1.9 };
  const zs: Record<string, number> = { kerr: 1.15, vale: 1.25, reed: 1.6, reyes: 1.7 };
  return <>{who.map((id, i) => <Person key={id} s={TEAM[id]} at={[xs[id], 0, zs[id]]} rot={Math.PI + (i - 1.5) * 0.12 + turn} t={t + i * 1.3} pose={pose[id] || 'idle'} expr={expr} seed={i * 4 + 2} />)}</>;
};
// ---- THE CHOIR: rows of the dead (ONE spec: DEAD). They face Arthur (at the origin); heads turn together. n rows, near = closest row distance
const Crowd: React.FC<{ t: number; rows?: number; near?: number; howl?: boolean; vert?: boolean; around?: boolean; turnAt?: number; cx?: number }> = ({ t, rows = 3, near = 3.5, howl = false, vert, around = false, turnAt = 0.6, cx = 0 }) => {
  const out: React.ReactNode[] = []; const turn = ss((t - turnAt) / 1.4);
  for (let r = 0; r < rows; r++) {
    const n = around ? 9 : (vert ? 4 : 7) + r * 2; const z = -(near + r * 2.6);
    for (let i = 0; i < n; i++) {
      let x: number, zz: number;
      if (around) { const a = -Math.PI * 0.95 + (i / (n - 1)) * Math.PI * 1.9; const rr = near + r * 1.6; x = Math.sin(a) * rr; zz = -Math.cos(a) * rr; }
      else { const sp = vert ? 1.15 : 1.5; x = cx + (i - (n - 1) / 2) * sp + (r % 2) * sp * 0.5; zz = z + Math.sin(i * 2.3 + r) * 0.4; }
      const rot = Math.atan2(-x, -zz); const look: [number, number] = [(1 - turn) * (0.7 * Math.sin(i * 1.7 + r)), -0.05];
      out.push(<Person key={r + '_' + i} s={DEAD} at={[x, 0, zz]} rot={rot} t={t + i * 0.37 + r} pose="idle" expr={howl ? 'scream' : 'calm'} seed={i * 7 + r * 3 + 1} look={look} far={r > 1 || Math.hypot(x, zz) > 9} />);
    }
  }
  return <>{out}</>;
};
// 1. OUTSIDE: the institute in the pine forest at night. keys: snow, chained, lit, team (the leavers walking out with boxes), gate
export const S_gate: SC = ({ t, v, vert }) => <>
  <LabEnv t={t} mode={v?.snow ? 'snow' : 'night'} />
  <Institute t={t} snow={v?.snow} chained={v?.chained} lit={v?.snow ? 0 : (v?.lit ?? 1)} gate={v?.gate ?? (v?.team ? 0.6 : 0)} />
  {v?.team && [0, 1, 2].map((i) => <Person key={i} s={STAFF[i]} at={[(vert ? -0.4 : -1.2) + i * 0.9, 0, -2.2 + i * 1.4 + t * 0.45]} rot={0.05} t={t + i} pose="carry" travel expr="sad" seed={i * 3 + 5} />)}
</>;
// 2. THE BRIEFING ROOM: the team plans. keys: kpose (Kerr: point|idle|pray), marks (crossed-out senses), team
export const S_brief: SC = ({ t, v, vert }) => <>
  <LabEnv t={t} mode="brief" />
  <Briefing t={t} marks={v?.marks ?? Math.min(5, Math.floor(1 + t * 1.2))} />
  <Person s={KERR} at={[vert ? -0.6 : -1.5, 0, -3.2]} rot={v?.kpose === 'point' ? 0.9 : 0.25} t={t} pose={v?.kpose || 'point'} expr="determined" seed={3} />
  {v?.team !== false && <>
    <Person s={VALE} at={[vert ? 0.5 : 0.4, 0, -0.35]} rot={Math.PI + 0.2} t={t + 1} pose="sit" expr="calm" seed={6} />
    <Person s={REED} at={[vert ? -0.4 : -1.0, 0, -0.35]} rot={Math.PI - 0.1} t={t + 2} pose="sit" expr="calm" seed={8} />
    <Person s={REYES} at={[vert ? 0.9 : 1.3, 0, -2.0]} rot={-0.3} t={t + 3} pose="sit" expr="calm" seed={10} />
  </>}
</>;
// 3. KERR PRAYS at the crucifix (a candle on the cabinet). keys: none
export const S_kerr: SC = ({ t, vert }) => <>
  <LabEnv t={t} mode="dark" dim={1.2} />
  <Briefing t={t} />
  <Person s={KERR} at={[vert ? 2.1 : 2.4, 0, -3.1]} rot={Math.PI} t={t} pose="pray" expr="sad" seed={3} />
  <Candle at={[1.85, 0.79, -3.7]} t={t} light={1.8} />
  <Candle at={[2.95, 0.79, -3.75]} t={t} seed={7} light={1.4} />
  <mesh position={[2.4, 0.39, -3.75]} material={M('#4a3a2c')}><boxGeometry args={[1.6, 0.78, 0.4]} /></mesh>
</>;
// 4. THE OFFICE: Arthur (still himself) signs. keys: sign (the pen moves), photo (look at the photo)
export const S_office: SC = ({ t, v, vert }) => <>
  <LabEnv t={t} mode="warm" />
  <Office t={t} />
  <Person s={ARTHUR_HOME} at={[0, 0, -0.15]} rot={Math.PI} t={t} pose="sit" expr={v?.photo ? 'sad' : 'calm'} seed={4}
    rig={{ shRf: 0.75, elR: 0.9 + 0.12 * Math.sin(t * 6), shLf: 0.5, elL: 0.7 }} look={[v?.photo ? 0.35 : 0, 0.35]} />
  <Person s={KERR} at={[vert ? -0.45 : -0.95, 0, -1.6]} rot={0.35} t={t} pose="idle" expr="calm" seed={3} />
</>;
// 5. THE PHOTO of Margaret on the desk (detail), the lamp breathing. keys: none
export const S_photo: SC = ({ t }) => <>
  <LabEnv t={t} mode="warm" />
  <Office t={t} />
</>;
// 6. THEATRE DOORS from the corridor (the glow behind), or inside (surgeons around the sheet, the big lamp). keys: inside
export const S_theatre: SC = ({ t, v, vert }) => <>
  <LabEnv t={t} mode="theatre" />
  <Theatre t={t} doors={0} outside={!v?.inside} />
  {v?.inside && <>
    <Person s={ARTHUR_HOME} at={[0.05, 0.09, -0.6]} rot={Math.PI / 2} t={t} pose="sleep" expr="sleepy" seed={4} />
    <Person s={SURGEON1} at={[vert ? -0.1 : 0.1, 0, -1.25]} rot={0} t={t} pose="reach" expr="determined" seed={5} rig={{ shRf: 0.9, shLf: 0.8, elR: 0.5, elL: 0.5 }} />
    <Person s={SURGEON2} at={[vert ? 0.5 : 0.8, 0, 0.05]} rot={Math.PI} t={t + 1} pose="reach" expr="determined" seed={9} rig={{ shRf: 0.8, shLf: 0.9, elR: 0.6, elL: 0.4 }} />
  </>}
</>;
// 7. A MONITOR close (the red vital line). keys: flat (the line goes flat after flatAt seconds), room (white|theatre)
export const S_monitor: SC = ({ t, v }) => <>
  <LabEnv t={t} mode={v?.room === 'theatre' ? 'theatre' : 'dark'} />
  {v?.room === 'theatre' ? <Theatre t={t} /> : <LabSuite t={t} straps monitor={v?.flat ? 'flat' : 'ekg'} flatAt={v?.flatAt ?? 99} deck={false} />}
</>;
// 8. THE WHITE ROOM: Arthur alone (no senses). keys: apose (sit|idle|cover|scream|kneel|cower|look|raise), aexpr, ax/az, tears, toGlass (turns to the glass)
export const S_room: SC = ({ t, v, vert }) => {
  const sitting = (v?.apose || 'sit') === 'sit'; const tg = v?.toGlass ? ss((t - 0.6) / 1.6) : 0;
  const at: V3 = sitting ? [-1.5, 0.12, -5.0] : [v?.ax ?? (vert ? 0.1 : 0.3), 0, v?.az ?? -3.6];
  return <>
    <LabEnv t={t} mode="white" />
    <LabSuite t={t} mess={v?.mess ?? 0} />
    <Person s={A(v)} at={at} rot={(sitting ? 0.25 : v?.arot ?? 0.2) + tg * 0.5} t={t} pose={v?.apose || 'sit'} expr={v?.aexpr || 'calm'} seed={4} tremble={v?.tremble}
      look={[tg * 0.4, -0.05 + (v?.up ?? 0)]} />
  </>;
};
// 9. THE OBSERVATION ROOM: the team at the glass, Arthur small in the bright room. keys: who, apose, tpose (team poses), rec, texpr, tears
export const S_obs: SC = ({ t, v, vert }) => <>
  <LabEnv t={t} mode="dark" dim={1.1} />
  <LabSuite t={t} rec={v?.rec !== false} deck={v?.deck !== false} straps={v?.straps} drip={!!v?.straps} monitor={v?.flat ? 'flat' : 'ekg'} />
  <Team t={t} who={v?.who} vert={vert} expr={v?.texpr || 'calm'} pose={v?.tpose || {}} />
  {v?.straps ? <Person s={A(v)} at={[0.0, 0.04, -3.3]} rot={Math.PI / 2} t={t} pose="lie" expr="sad" seed={4} />
    : <Person s={A(v)} at={(v?.apose || 'sit') === 'sit' ? [-1.5, 0.12, -5.0] : [vert ? 0 : 0.3, 0, -3.8]} rot={0.3} t={t} pose={v?.apose || 'sit'} expr={v?.aexpr || 'calm'} seed={4} tremble={v?.tremble} />}
</>;
// 10. THE GLASS from inside the white room: Arthur near the glass, the dark glass behind him (faint figures). keys: apose, aexpr, toGlass, tears
export const S_glass: SC = ({ t, v, vert }) => {
  const tg = v?.toGlass ? ss((t - 0.5) / 1.8) : 1;
  return <>
    <LabEnv t={t} mode="white" dim={0.95} />
    <LabSuite t={t} />
    <Team t={t} who={v?.who || ['vale', 'reed', 'kerr']} vert={vert} expr={v?.texpr || 'shock'} />
    <Person s={A(v)} at={[vert ? 0.15 : 0.6, 0, -1.4]} rot={Math.PI * tg + 0.3 * (1 - tg)} t={t} pose={v?.apose || 'idle'} expr={v?.aexpr || 'sad'} seed={4} look={[0, 0.05]} />
  </>;
};
// 11. THE LOGBOOK on the desk: Vale writes "psychosis". keys: none
export const S_log: SC = ({ t, vert }) => <>
  <LabEnv t={t} mode="dark" dim={1.2} />
  <LabSuite t={t} />
  <Person s={VALE} at={[vert ? 0.05 : 0.1, 0, 1.25]} rot={Math.PI} t={t} pose="idle" expr="calm" seed={6} rig={{ shRf: 0.85, elR: 0.6 + 0.1 * Math.sin(t * 7) }} look={[0, 0.5]} />
</>;
// 12. THE CLIPBOARD falls / a shocked step back. keys: who (vale|reyes), drop (seconds)
export const S_drop: SC = ({ t, v, vert }) => {
  const d = clamp((t - (v?.drop ?? 0.5)) / 0.5); const fall = d * d;
  const who = v?.who === 'reyes' ? REYES : VALE;
  return <>
    <LabEnv t={t} mode="dark" dim={1.15} />
    <LabSuite t={t} />
    <Person s={who} at={[vert ? 0 : 0.2, 0, 1.3]} rot={Math.PI + 0.1} t={t} pose="recoil" pose2="cover" at2={1.2} expr="shock" seed={6} />
    {v?.who !== 'reyes' && <Clipboard at={[vert ? 0.15 : 0.35, 1.0 - fall * 0.98, 1.55 + d * 0.2]} rot={[-Math.PI / 2 * fall - 0.4 * (1 - d), 0.3 * d, 0.2]} />}
    <Person s={v?.who === 'reyes' ? VALE : REED} at={[vert ? -0.7 : -1.2, 0, 1.8]} rot={Math.PI - 0.5} t={t} pose="idle" expr="fear" seed={8} look={[-0.6, 0]} />
  </>;
};
// 13. THE VOID inside his mind. keys: crowd (0..3 rows), near, around, howl, red, light (1 -> 0 = the light goes out, lightOut = seconds),
//     arthur (pose or 'none'), margaret (distance, 0 = none), mx (her side)
export const S_void: SC = ({ t, v, vert }) => {
  const light = v?.lightOut != null ? 1 - ss((t - v.lightOut) / 1.6) : (v?.light ?? 1);
  return <>
    <LabEnv t={t} mode={v?.red ? 'hell' : 'void'} dim={0.6 + 0.4 * light} />
    <pointLight position={[0, 2.4, 1.8]} intensity={2.6 * (0.4 + 0.6 * light)} distance={16} decay={1.15} color={v?.red ? '#ff9a7a' : '#a8b8e0'} />
    <Void t={t} red={v?.red} light={light} />
    {v?.arthur !== 'none' && <Person s={ARTHUR} at={[0, 0, 0]} rot={v?.arot ?? Math.PI} t={t} pose={v?.arthur || 'idle'} expr={v?.aexpr || 'fear'} seed={4} tremble={v?.red ? 1 : 0} />}
    {(v?.crowd ?? 2) > 0 && <Crowd t={t} rows={v?.crowd ?? 2} near={v?.near ?? 4} howl={v?.howl || v?.red} vert={vert} around={v?.around} />}
    {v?.margaret ? <Person s={MARGARET} at={[(v?.mx ?? 0.9) * (vert ? 0.6 : 1), 0.05 + 0.04 * Math.sin(t * 1.3), -(v.margaret as number)]} rot={Math.atan2(-(v?.mx ?? 0.9), v.margaret)} t={t} pose="idle" expr={v?.mexpr || 'sad'} seed={11} look={[0, -0.05]} /> : null}
  </>;
};
// 14. THE DREAM: his old bedroom, Arthur asleep in bed, the dead standing all around it. keys: wake (he sits up)
export const S_dream: SC = ({ t, v, vert }) => {
  const P: [number, number][] = vert ? [[-1.1, -2.2], [1.1, -2.2], [-1.2, -0.4], [1.2, -0.4], [-0.5, 0.9], [0.6, 0.9]] : [[-1.7, -2.3], [1.8, -2.1], [-1.9, -0.5], [1.9, -0.3], [-1.2, 1.0], [1.1, 1.1], [0, 1.6]];
  return <>
    <LabEnv t={t} mode="dream" />
    <DreamRoom t={t} />
    <Person s={ARTHUR} at={[0, v?.wake ? 0.1 : -0.3, v?.wake ? -0.7 : -1.4]} rot={0} t={t} pose={v?.wake ? 'sit' : 'sleep'} expr={v?.wake ? 'fear' : 'sleepy'} seed={4} />
    {P.map(([x, z], i) => <Person key={i} s={DEAD} at={[x, 0, z]} rot={Math.atan2(-x, -1.4 - z)} t={t + i} pose="idle" expr="calm" seed={i * 5 + 2} look={[0, -0.35]} />)}
    <Mist t={t} n={5} area={[-3, 3, -3, 2]} y={0.2} o={0.12} c="#5a6a9a" />
  </>;
};
// 15. SLEEP (sedatives): the syringe tray in front, Arthur asleep on the bed. keys: none
export const S_sleep: SC = ({ t, vert }) => <>
  <LabEnv t={t} mode="white" dim={0.75} />
  <LabSuite t={t} tubes={0.5} glow={0.6} />
  <Person s={ARTHUR} at={[-1.8, -0.32, -5.4]} rot={Math.PI / 2} t={t} pose="sleep" expr="sleepy" seed={4} />
  <Tray at={[vert ? -0.6 : -0.1, 0, -4.4]} syringe />
</>;
// 16. THE TAPE DECK records five hours (the reels and the wall clock run fast). keys: none
export const S_deck: SC = ({ t }) => <>
  <LabEnv t={t} mode="dark" dim={1.2} />
  <LabSuite t={t * 3} deck />
  <group position={[1.3, 2.5, 0.09]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} material={M('#e8e4d8')}><cylinderGeometry args={[0.22, 0.22, 0.04, 20]} /></mesh>
    <mesh position={[0, 0, 0.03]} rotation={[0, 0, -t * 2.2]}><boxGeometry args={[0.012, 0.18, 0.01]} /><meshBasicMaterial color="#111" /></mesh>
    <mesh position={[0, 0, 0.035]} rotation={[0, 0, -t * 0.18]}><boxGeometry args={[0.018, 0.12, 0.01]} /><meshBasicMaterial color="#111" /></mesh>
  </group>
</>;
// 17. THE RESTRAINT TABLE: Arthur strapped down. keys: fight (struggles), tears, rush (the team runs in), reed (Reed at the side), turn (head turns
//     to Reed at this second), flatAt, drip
export const S_straps: SC = ({ t, v, vert }) => {
  const turn = v?.turn != null ? ss((t - v.turn) / 2.2) : 0; const f = v?.fight ? Math.sin(t * 9) * 0.25 : 0;
  return <>
    <LabEnv t={t} mode="white" dim={v?.dim ?? 0.95} />
    <LabSuite t={t} straps drip={v?.drip !== false} monitor={v?.flat ? 'flat' : 'ekg'} flatAt={v?.flatAt ?? 99} />
    <Person s={A(v)} at={[0.0, 0.04, -3.3]} rot={Math.PI / 2} t={t} pose="lie" expr={v?.fight ? 'scream' : v?.tears ? 'sad' : 'calm'} seed={4}
      look={[-turn * 1.15 + f, 0]} rig={v?.fight ? { shRf: 0.3 + f, shLf: 0.3 - f } : undefined} />
    {v?.reed && <Person s={REED} at={[-0.6, 0, -2.35]} rot={Math.PI + 0.1} t={t} pose="idle" expr={turn > 0.5 ? 'shock' : 'sad'} seed={8} look={[0, 0.35]} />}
    {v?.rush && <>
      <Person s={REYES} at={[1.6 - Math.min(t, 1.2) * 0.9, 0, -2.4]} rot={-Math.PI / 2 - 0.4} t={t} pose="reach" expr="fear" seed={10} rig={{ shRf: 0.9, shLf: 0.9 }} />
      <Person s={REED} at={[-1.3, 0, -2.4 - Math.min(t, 1.2) * 0.3]} rot={Math.PI / 2 + 0.3} t={t} pose="reach" expr="fear" seed={8} rig={{ shRf: 0.9, shLf: 0.7 }} />
      <Person s={KERR} at={[vert ? 0.2 : 0.4, 0, -1.7]} rot={Math.PI} t={t} pose="point" expr="determined" seed={3} />
    </>}
  </>;
};
// 18. THE TEAM RUNS IN through the white-room door (the bed is gone, the table waits). keys: none
export const S_rush: SC = ({ t, vert }) => <>
  <LabEnv t={t} mode="white" />
  <LabSuite t={t} />
  <Person s={ARTHUR} at={[vert ? -0.4 : -0.9, 0, -4.6]} rot={0.6} t={t} pose="cower" expr="pain" seed={4} tremble={1} />
  {[REYES, REED, VALE].map((s, i) => <Person key={i} s={s} at={[2.7 - Math.min(t, 2) * 0.9 - i * 0.7, 0, -4.4 + i * 0.5]} rot={-Math.PI / 2 - 0.2} t={t + i * 0.3} pose="run" travel={false} expr="fear" seed={i * 3 + 7} />)}
</>;
// 19. KERR REFUSES at the glass (the others turn to him). keys: none
export const S_refuse: SC = ({ t, vert }) => <>
  <LabEnv t={t} mode="dark" dim={1.2} />
  <LabSuite t={t} />
  <Person s={KERR} at={[vert ? -0.1 : -0.4, 0, 1.2]} rot={Math.PI - 0.3 + ss((t - 0.8) / 1.2) * 0.9} t={t} pose="idle" pose2="point" at2={1.2} expr="determined" seed={3} />
  <Person s={VALE} at={[vert ? 0.6 : 1.0, 0, 1.7]} rot={-2.2} t={t} pose="reach" expr="fear" seed={6} rig={{ shRf: 0.7 }} />
  <Person s={REED} at={[vert ? -0.7 : -1.6, 0, 1.9]} rot={2.4} t={t} pose="idle" expr="sad" seed={8} />
  <Person s={ARTHUR} at={[0.3, 0, -3.6]} rot={0.2} t={t} pose="kneel" expr="scream" seed={4} />
</>;
// 20. THE END-SCREEN BACKDROP: the empty white room seen through the glass, the bed empty, the RECORDING lamp off
export const S_endback: SC = ({ t }) => <>
  <LabEnv t={t} mode="dark" dim={0.9} />
  <LabSuite t={t} rec={false} deck={false} monitor="off" glow={0.7} mess={1} />
</>;
