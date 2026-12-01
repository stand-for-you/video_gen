import { P3 } from './k3/Person';
import { CAST3, GHOST3 } from './Cast3D';
// ===== STORY CAST of "Gateway of the Mind" (kit t). Faces, hair, bodies and heights come from the permanent cast (Cast3D.ts);
// only clothes change, for the story reasons written in story/scenario.md. Names are said only in the narration.
const COAT = '#dcdcd2', COAT_IN = '#9aa6a2';
// Arthur Lowell, the volunteer = Elias Gray's face. At home / signing: his own grey coat and glasses.
export const ARTHUR_HOME: P3 = { ...CAST3.elias, name: 'Arthur Lowell' };
// After the operation (the user's reference look, our own design): very thin, pale grey skin, bare bony chest with ribs, the head
// wrapped in surgical bandages with two dark eye holes and a dark open mouth, a few white hair tufts. Hospital trousers, bare feet.
export const ARTHUR: P3 = { ...CAST3.elias, name: 'Arthur Lowell', build: 0.72, skin: '#c6c0b3', hair: '#e0ddd4', hairStyle: 'bald', glasses: false, beard: false, stubble: false,
  wrap: true, ribs: true, top: 'bare', topC: '#c6c0b3', inner: '#c6c0b3', bottom: 'trousers', botC: '#aeb9b4', shoeC: '#c6c0b3', acc: [] };
// declared state: crying (Day 18 to Day 32) - the same body, tears leak from the eye holes
export const ARTHUR_TEARS: P3 = { ...ARTHUR, tears: 1 };
// the team (believers): white lab coats over their own clothes
export const KERR: P3 = { ...CAST3.mckenzie, name: 'Father Ambrose Kerr', top: 'coat', topC: COAT, inner: '#1b1b20', acc: ['collar'] };
export const VALE: P3 = { ...CAST3.mira, name: 'Dr. Mira Vale', top: 'coat', topC: COAT, inner: '#6a4a46' };
export const REED: P3 = { ...CAST3.noah, name: 'Dr. Noah Reed', top: 'coat', topC: COAT, inner: '#4e7a84', acc: [] };
export const REYES: P3 = { ...CAST3.dale, name: 'Dr. Dale Reyes', top: 'coat', topC: COAT, inner: COAT_IN, acc: [] };
// surgeons in theatre greens and caps (faces from the cast)
export const SURGEON1: P3 = { ...CAST3.tom, name: 'Surgeon', hairStyle: 'cap', hair: '#5f8a76', top: 'uniform', topC: '#5f8a76', bottom: 'trousers', botC: '#557c6a', acc: [] };
export const SURGEON2: P3 = { ...CAST3.terence, name: 'Surgeon 2', hairStyle: 'cap', hair: '#5f8a76', top: 'uniform', topC: '#5f8a76', bottom: 'trousers', botC: '#557c6a', acc: [] };
// Margaret, his late wife = the channel Ghost Woman (the face never changes)
export const MARGARET: P3 = { ...GHOST3.woman, name: 'Margaret' };
// ===== THE ONE ANTAGONIST: THE CHOIR (the dead). ONE spec, imported everywhere, never re-typed in a set.
// Grey-white burial shroud to the floor, bald, ash-grey skin, huge hollow black eyes with dark tear tracks (ghost law), bare grey feet.
// Declared states only: calm (mouth shut) and howl (Day 17: the SAME body, mouth open) - set with the expr prop, never a new design.
export const DEAD: P3 = { id: 'dead', name: 'The Dead', sex: 'm', age: 2, h: 1.82, skin: '#b9bdbc', hair: '#b9bdbc', hairStyle: 'bald', ghost: 'woman',
  jaw: 'long', nose: 'small', lip: '#5a5a62', top: 'shift', topC: '#9ea19c', bottom: 'skirtLong', botC: '#8f928d', shoeC: '#b9bdbc' };
// three staff members who quit on Day 6 (side-cast faces, coats over their clothes)
export const STAFF: P3[] = [{ ...CAST3.rose, name: 'Staff 1', top: 'coat', topC: '#3a3a40' }, { ...CAST3.sam, name: 'Staff 2', top: 'coat', topC: '#4a4038' }, { ...CAST3.terence, name: 'Staff 3', top: 'coat', topC: COAT, acc: [] }];
