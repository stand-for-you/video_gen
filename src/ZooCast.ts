import { CAST3 } from './Cast3D';
import { P3 } from './k3/Person';
import { C3 } from './k3/Creature';
// ---- cast for "The Lion Cage" (kit s). Faces and bodies come from the channel's permanent cast; only clothes change, each for a
// story reason (a school trip, a ranger's uniform, a teacher). NEW SPECS (people not in the cast): Ms. Pell (the chaperone, a thing
// wearing a person), Danny, and six classmates for the crowd of the line. Their faces never change from now on.
// YOU: the hero, a fourth grader - Erik's face, in the class trip hoodie (teal) and jeans
export const YOU: P3 = { ...CAST3.erik, name: 'You', top: 'hoodie', topC: '#3e6a6c', bottom: 'jeans', botC: '#39424e', shoeC: '#2a2622' };
export const JONAH: P3 = { ...CAST3.matthew, name: 'Jonah', top: 'hoodie', topC: '#7a6a3e', bottom: 'jeans', botC: '#3b4450', shoeC: '#2a2622' };
// Lily keeps her red ribbons: the ONE red accent of every line shot
export const LILY: P3 = { ...CAST3.lily, name: 'Lily', top: 'dress', topC: '#6a5f78', botC: '#6a5f78' };
export const BEA: P3 = { ...CAST3.lyra, name: 'Bea', top: 'dress', topC: '#7a6a5a', botC: '#7a6a5a' };
export const ISLA: P3 = { ...CAST3.isla, name: 'classmate', top: 'hoodie', topC: '#5a6a5a', bottom: 'jeans', botC: '#3e3e48' };
// NEW SPECS
export const DANNY: P3 = { id: 'danny', name: 'Danny', sex: 'm', age: 0, kid: true, h: 1.32, skin: '#d9ae8a', hair: '#8a4a26', hairStyle: 'short', eyeC: '#3d2a18', jaw: 'round', nose: 'button', freckles: true, top: 'hoodie', topC: '#5a5e7a', bottom: 'jeans', botC: '#363c48', shoeC: '#2a2420' };
const KID = (id: string, sex: 'm' | 'f', skin: string, hair: string, hs: P3['hairStyle'], topC: string, botC: string, h = 1.3): P3 =>
  ({ id, name: 'classmate', sex, age: 0, kid: true, h, skin, hair, hairStyle: hs, eyeC: '#2e2016', jaw: 'round', nose: 'button', top: 'hoodie', topC, bottom: 'jeans', botC, shoeC: '#2a2420' });
export const KIDS: P3[] = [
  KID('k1', 'm', '#8a5a3a', '#16120e', 'short', '#4e5a6e', '#34383e', 1.34),
  KID('k2', 'f', '#c89a74', '#1a1410', 'bun', '#6a5a4e', '#3a3a44', 1.28),
  KID('k3', 'm', '#e0b896', '#c8a060', 'messy', '#5a6e5a', '#3e4048', 1.31),
  KID('k4', 'f', '#6e4a32', '#120e0c', 'pigtails', '#7a6a7e', '#3a3640', 1.26),
  KID('k5', 'm', '#d2a07a', '#4a3020', 'short', '#6e5e44', '#38404a', 1.36),
  KID('k6', 'f', '#e4c2a2', '#6a4426', 'long', '#4a6a72', '#3a3c46', 1.3),
];
// the line, in walking order (index 0 = front). YOU and LILY are placed by each set.
export const LINE: P3[] = [KIDS[0], JONAH, KIDS[1], ISLA, KIDS[2], DANNY, KIDS[3], KIDS[4], KIDS[5], KIDS[1], KIDS[0], KIDS[2]];
// ADULTS: Ranger Walt = Elias Gray's face (grey beard, glasses) in a ranger's olive uniform and wide hat
export const WALT: P3 = { ...CAST3.elias, name: 'Ranger Walt', top: 'uniform', topC: '#56603e', inner: '#c8c0a4', bottom: 'trousers', botC: '#6a5e44', shoeC: '#2a2018', acc: ['hat', 'badge'], accC: '#6a5434' };
export const HALE: P3 = { ...CAST3.mira, name: 'Mrs. Hale', top: 'cardigan', topC: '#5a6474', inner: '#d8d0c0' };
export const DRIVER: P3 = { ...CAST3.terence, name: 'the bus driver', acc: [], top: 'jacket', topC: '#4a4e56' };
export const TICKET: P3 = { ...CAST3.agnes, name: 'the ticket lady', top: 'cardigan', topC: '#6a5a4a' };
// NEW SPEC: Ms. Pell, the chaperone. Tall, thin, pale grey skin, a neat grey bun, a kind smile, a long grey coat.
export const PELL: P3 = { id: 'pell', name: 'Ms. Pell', sex: 'f', age: 2, h: 1.86, build: 0.86, skin: '#c9c6c0', hair: '#8e8c88', hairStyle: 'bun',
  eyeC: '#1c1c20', jaw: 'narrow', nose: 'small', lip: '#7a6a6a', brow: 0.8, top: 'coat', topC: '#66666a', inner: '#b8b4ac', bottom: 'skirtLong', botC: '#48484c', shoeC: '#1c1c20' };
// her TRUE shape (seen in the reptile-house glass, in the dark, at the bars): built only from the story's words -
// no skin under the glove, long grey fingers folded like an umbrella, too many feet, and a kind smile that stays.
export const PELL_THING: C3 = { id: 'pellthing', name: 'THE EXHIBIT', skin: '#8e8c88', height: 2.7, hunch: 0.42, armL: 1.42, fingerL: 1.7, legL: 1.18, thin: 0.9,
  eyes: 'black', mouth: 'grin', teeth: 16, veins: false, ribs: true, claws: '#3a3836', dress: 'bare', veinC: '#5e5a62' };
