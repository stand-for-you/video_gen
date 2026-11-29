import type { Spec } from './Cast';
import { CAST } from './Cast';
// Extra permanent-style cast for Ickbarr Bigelsteine (same Cast.tsx builder).
export const LYRA: Spec = { id: 'lyra', name: 'LYRA (teen girl)', sex: 'f', age: 0, skin: '#dcb090', skinD: '#93684a', hair: '#b08a48', hairStyle: 'long', eyeC: '#2a2418', lip: '#a05656', fw: 0.95, top: 'shirt', topC: '#7a7a76', topD: '#555552', inner: '#d8d0bc', sw: 250, hw: 230, rolled: true, bottom: 'trousers', botC: '#3c4b66', shoeC: '#2b2019', gs: 0.93, acc: [] } as Spec;
export const OLIVER: Spec = { id: 'oliver', name: 'DR. OLIVER (young doctor)', sex: 'f', age: 0, skin: '#e0b896', skinD: '#98704e', hair: '#d2bc84', hairStyle: 'bun', eyeC: '#3a3020', lip: '#a65a5a', fw: 0.97, top: 'cardigan', topC: '#26242a', topD: '#16151a', inner: '#e4dcc8', sw: 252, hw: 240, bottom: 'dressKnee', botC: '#26242a', shoeC: '#1a1612', gs: 0.96, acc: [] } as Spec;
export const TERENCE: Spec = { id: 'terence', name: 'TERENCE', sex: 'm', age: 2, skin: '#c69a76', skinD: '#80603f', hair: '#4a3a2e', hairStyle: 'crop', glasses: true, fw: 1.0, top: 'cardigan', topC: '#5c5648', topD: '#3e3a30', inner: '#cfc6b0', sw: 300, hw: 244, bottom: 'trousers', botC: '#3a3a44', shoeC: '#2b2019', gs: 1.0 } as Spec;

export const CHILD_NOAH: Spec = {
  id: 'childnoah', name: 'YOUNG NOAH (age 6)', sex: 'm', age: 0,
  skin: '#c19468', skinD: '#85613f', hair: '#17120f', hairStyle: 'crop',
  eyeC: '#1a0f08', lip: '#8a4a3a', fw: 0.98,
  top: 'shirt', topC: '#4f7377', topD: '#2b4448', inner: '#dcd2b6',
  sw: 238, hw: 210, rolled: false, bottom: 'trousers', botC: '#363242', shoeC: '#2b2019',
  legK: 0.62, hs: 1.28, gs: 0.78, acc: [],
};

export const MOM: Spec = {
  ...CAST.mira,
  id: 'mom', name: 'MOM', hairStyle: 'bun',
  top: 'cardigan', topC: '#6e5246', topD: '#4a352c', inner: '#e2d9c2',
  acc: [],
};

export const GARAGE_MAN: Spec = {
  ...TERENCE,
  id: 'garageman', name: 'GARAGE STRANGER',
  top: 'jacket', topC: '#363b45', topD: '#21252d', inner: '#cfc6b0',
  acc: [],
};
