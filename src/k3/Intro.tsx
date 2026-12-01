import React from 'react';
import { ss, ss2, seg, sway, noise1, clamp, lerp, V3, G } from './core';
import { Creature, C3, CPose, MONSTER } from './Creature';
import { CamSpec } from './Cam';
import { Halo } from './World';
// ===== THE MONSTER INTRO (engine v0.5). Fixed engine file: do not change per story.
// This is the channel's standard way to show a creature for the FIRST time, as a run of six beats. A story kit does not
// invent a reveal: it lays these beats over its own shots and its own room, and the creature does the rest.
// THE SIX BEATS (in order; a story may drop 'wrong' or 'scale', never reorder):
//   0 'dark'    something is standing in the dark where nothing should stand. Rim light only, no face.
//   1 'wrong'   the shape moves once - a head turn, a finger curl - and is still again. The first proof it is alive.
//   2 'loom'    it unfolds from a crouch to its full height. The slowest beat: this is where the size lands.
//   3 'over'    it bends over the person. Head low, jaw working, hands open.
//   4 'sockets'  close on the skull: the empty eyes, with the shoulders and the ceiling still in frame (never a face alone).
//   5 'scale'   it stands at full height in the room, so the audience can measure it against the door and the bed.
//   6 'lunge'   it comes at the camera. Ends the intro. Pair it with flashK() for the white hit.
// LAWS THIS FILE KEEPS FOR THE STORY:
//   * EASING: every beat moves on smoothstep (ss/ss2) over the shot, never linear, and never reaches a standstill at a cut.
//   * SECONDARY MOTION: the creature breathes, sways, twitches its head and curls its fingers in every beat, including 'dark'.
//   * NEVER A FACE ALONE: the 'sockets' camera keeps the shoulders in frame.
//   * NO FLASHING: flashK() is one smooth rise and fall over the shot, not a strobe.
export type IntroBeat = 'dark' | 'wrong' | 'loom' | 'over' | 'sockets' | 'scale' | 'lunge';
export const INTRO_BEATS: IntroBeat[] = ['dark', 'wrong', 'loom', 'over', 'sockets', 'scale', 'lunge'];

// ---- the pose a beat asks of the creature. t = seconds into the shot, len = shot length in seconds.
// Returns everything the Creature needs: the pose (and the pose it is blending into), the blend progress and the jaw.
export type IntroPose = { pose: CPose; pose2?: CPose; at2?: number; blend?: number; p?: number; jaw?: number; look: [number, number] };
export const introPose = (beat: IntroBeat, t: number, len = 4, o: { seed?: number } = {}): IntroPose => {
  const sd = o.seed ?? 9; const p = ss(t / Math.max(0.6, len)); // shot progress, eased
  switch (beat) {
    // standing very still in the dark: only the breath and a slow sway. 'hide' keeps one arm up against the wall.
    case 'dark': return { pose: 'hide', jaw: 0.06, look: [0.18 + sway(t, 9, 0.06, sd), -0.05] };
    // the one movement that proves it is alive: the head turns toward the camera over the middle of the shot, then holds.
    case 'wrong': return { pose: 'hide', jaw: 0.08 + 0.06 * seg(t, len * 0.45, len * 0.8), look: [lerp(0.55, -0.04, ss2(clamp((t - len * 0.3) / Math.max(0.5, len * 0.45)))), -0.08] };
    // the reveal of the height: 'loom' already interpolates crouch -> full height on p. Give it the whole shot.
    case 'loom': return { pose: 'loom', p, jaw: 0.1 + 0.5 * p, look: [sway(t, 7, 0.1, sd), -0.12 * p] };
    // bent over the bed. The jaw works slowly, as if it is smelling the person.
    case 'over': return { pose: 'bend', jaw: 0.14 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.1 + sd)), look: [sway(t, 6.5, 0.14, sd), 0.04] };
    // the close shot on the skull: almost no movement, so the stillness is what frightens.
    case 'sockets': return { pose: 'bend', jaw: 0.1 + 0.05 * Math.sin(t * 0.9 + sd), look: [sway(t, 8, 0.1, sd) - 0.06, 0.02] };
    // full height, square to the room. A small weight shift from 'stand' into 'stalk' keeps it from looking like a statue.
    case 'scale': return { pose: 'stand', pose2: 'stalk', at2: len * 0.55, blend: Math.max(0.8, len * 0.45), jaw: 0.12, look: [sway(t, 7.5, 0.12, sd), -0.05] };
    // it comes at the camera: 'lunge' interpolates on p. Start it late in the shot so the hit is a surprise.
    case 'lunge': { const k = ss2(clamp((t - len * 0.35) / Math.max(0.35, len * 0.5))); return { pose: 'lunge', p: k, jaw: 0.3 + 0.7 * k, look: [0, -0.1 - 0.2 * k] }; }
  }
};

// ---- the white hit for the 'lunge' beat (and for a camera flash): ONE smooth rise and fall, never a strobe.
// at = the second the hit lands, w = how long the whole rise and fall takes.
export const flashK = (t: number, at = 0.8, w = 0.9) => { const x = (t - at) / w; return x < 0 || x > 1 ? 0 : Math.sin(Math.PI * ss(x)); };

// ---- the creature's own cold edge light. A creature in a dark room must read as a SHAPE without lighting the whole wall,
// so it carries three small lights of its own: a key on the camera side, a cold fill behind, and a low kicker on the head.
// This is why the monster is always visible on the channel and never a black blob.
// (`keyL` / `fillL`, not `key`: `key` is a reserved React prop and would never reach the component.)
export const CreatureLight: React.FC<{ at?: V3; h?: number; keyL?: number; fillL?: number; c?: string; c2?: string }> =
  ({ at = [0, 0, 0], h = 2, keyL = 3.4, fillL = 1.8, c = '#a8bdd0', c2 = '#5c7f78' }) => (<>
    <pointLight position={[at[0] - 0.9, at[1] + h * 0.9, at[2] + 0.9]} intensity={keyL} distance={6} decay={1.7} color={c} />
    <pointLight position={[at[0] + 1.0, at[1] + h * 0.75, at[2] - 0.8]} intensity={fillL} distance={5} decay={1.8} color={c2} />
    <pointLight position={[at[0] - 0.8, at[1] + h * 0.48, at[2] + 0.35]} intensity={keyL * 0.65} distance={3.2} decay={1.9} color="#b6c6d4" />
  </>);

// ---- THE INTRO ITSELF. Put this in a set, give it the beat, and the creature plays that beat with its own light.
// `c` defaults to the channel's creature model; a story passes its own C3 spec (built from the story's own words, policy 2D).
export type MonsterIntroP = { c?: C3; beat: IntroBeat; t: number; len?: number; at?: V3; rot?: number; seed?: number; scale?: number; light?: number; glow?: number };
export const MonsterIntro: React.FC<MonsterIntroP> = ({ c = MONSTER, beat, t, len = 4, at = [0, 0, 0], rot = 0, seed = 9, scale = 1, light = 1, glow = 0 }) => {
  const ip = introPose(beat, t, len, { seed });
  // 'dark' and 'wrong' are lit from behind only: the key comes up as the reveal goes on, so the face arrives late.
  const reveal = beat === 'dark' ? 0.18 : beat === 'wrong' ? 0.3 : beat === 'loom' ? 0.45 + 0.55 * ss(t / Math.max(0.6, len)) : 1;
  const h = c.height * scale;
  return (<group>
    <Creature c={c} at={at} rot={rot} t={t} pose={ip.pose} pose2={ip.pose2} at2={ip.at2} blend={ip.blend} p={ip.p} jaw={ip.jaw} look={ip.look} seed={seed} scale={scale} />
    {light > 0 && <CreatureLight at={at} h={h} keyL={3.4 * reveal * light} fillL={1.8 * (0.5 + 0.5 * reveal) * light} />}
    {glow > 0 && <Halo at={[at[0], at[1] + h * 0.84, at[2] + 0.1]} r={h * 0.3} c="#8fa8c0" o={0.1 * glow} t={t} seed={seed} />}
  </group>);
};

// ---- the camera for each beat (the reveal's camera habit, inherited whole).
// The offsets below are written in the CREATURE'S OWN frame - +z is the side it faces, +x is its left - and are then turned
// by `rot` into the room. That is why a beat frames the creature wherever it stands and whichever way it is turned: a set
// only has to say where the creature is. (Getting this wrong aims the camera at a blank wall, which is how it was found.)
// Every move is eased by camAt and carries the breathing sway, so the reveal is never a locked-off shot.
const place = (at: V3, rot: number, lx: number, ly: number, lz: number): V3 => {
  const s = Math.sin(rot), c = Math.cos(rot);
  return [at[0] + lx * c + lz * s, at[1] + ly, at[2] - lx * s + lz * c];
};
// STANDOFF: 'dark', 'wrong', 'scale' and 'lunge' put the camera about 3 to 3.6 m from the creature. Give the creature that
// much clear floor on its facing side, or the camera lands behind a wall and the shot is blank planks.
// Indoors that means a room of roughly 6 x 6 m for those beats; 'over' and 'sockets' are close shots and fit anywhere.
export const introCam = (beat: IntroBeat, at: V3 = [0, 0, 0], h = 2.2, rot = 0): CamSpec => {
  const P = (lx: number, ly: number, lz: number) => place(at, rot, lx, ly, lz);
  switch (beat) {
    // wide and low, the shape small in the frame: the room is the subject, the creature is the wrong detail in it.
    case 'dark': return { p: P(1.9, 0.95, 3.4), l: P(0, h * 0.62, 0), fov: 46, move: 'push', amt: 0.3, breath: 1.0 };
    // a slow sideways truck, so the audience is moving when the head turns.
    case 'wrong': return { p: P(1.5, 1.05, 2.8), l: P(0, h * 0.7, 0), fov: 44, move: 'truck', amt: 1.2, dir: 1, breath: 1.1 };
    // from the floor, rising with it: the camera cranes while the creature unfolds, which is what sells the height.
    case 'loom': return { p: P(1.2, 0.5, 2.2), l: P(0, h * 0.5, 0), fov: 42, move: 'crane', amt: 1.4, dir: -1, breath: 1.2 };
    // close and low in front of the bent head, pushing in. A bent creature carries its head FORWARD, so the look point
    // sits out along the facing side, not over the feet.
    case 'over': return { p: P(0.9, 0.95, 2.9), l: P(0, h * 0.5, 0.4), fov: 44, move: 'push', amt: 0.35, breath: 1.2 };
    // the arc round the skull. NEVER A FACE ALONE: this is a BUST, not a macro of the head - the camera stays far enough
    // out (and the arc shallow enough) that the shoulders, the ribs and a piece of the room stay in the frame all through.
    case 'sockets': return { p: P(0.45, h * 0.5, 2.0), l: P(0, h * 0.46, 0.35), fov: 36, move: 'arc', amt: 0.3, dir: -1, breath: 1.3 };
    // the measuring shot: the WHOLE creature, feet to skull, with the floor and the ceiling in frame, and a crane that
    // ends looking up at it. It has to be far enough out to hold its full height - a 2.5 m creature needs about 3.5 m of
    // lens at this field of view, or the shot cuts the head off and measures nothing.
    case 'scale': return { p: P(1.5, 0.9, 3.6), l: P(0, h * 0.5, 0), fov: 44, move: 'crane', amt: 0.9, dir: -1, breath: 1.2 };
    // the hit: push in while the lens widens (vertigo), so the room stretches as it arrives. Start WIDE: the lunge itself
    // carries the creature about 0.8 m toward the lens on top of the camera move, and a camera set close ends up inside
    // the ribs with nothing readable in frame.
    case 'lunge': return { p: P(0.35, 1.1, 3.4), l: P(0, h * 0.55, 0.45), fov: 46, move: 'vertigo', amt: 0.35, breath: 1.4 };
  }
};
export const _intro = { ss, ss2, noise1, G };
