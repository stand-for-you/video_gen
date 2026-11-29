# Scene table for REEL PART 1 of 5 (9:16 native).
def S(st, **v): return (st, v)

SC = [
 # b00 (need 6): sock monster beside pillow, button eyes, floppy ears, zigzag teeth
 [
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', x=540, y=1380, k=0.64, dark=0.14, fc=[540, 820, 1.4]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=890, expr='fear', lamp=True, dark=0.2, fc=[470, 840, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', headOnly=True, x=540, y=780, k=1.24, dark=0.12, fc=[540, 760, 1.5]),
  S('hallway', c='ickbarr_toy', ick=True, state='toy', open=0.2, who='none', dark=0.22, fc=[580, 920, 1.6]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='front', faceOut=True, dark=0.18, fc=[540, 780, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, talk=True, x=540, y=820, k=1.34, dark=0.1, last=True),
 ],
 # b01 (need 4): age 6 terrified of dark, shifting shapes, window faces
 [
  S('kidbed', who='child', nx=860, ick='none', expr='fear', lamp=True, dark=0.22, fc=[860, 880, 1.6]),
  S('bedroomwin', ick=False, faceOut=True, who='child', dark=0.22, fc=[420, 590, 1.7]),
  S('closet', ick='none', open=0.35, shadow=True, who='child', expr='fear', dark=0.26, fc=[580, 780, 1.6]),
  S('faces', who='child', bg='bedroom', expr='fear', rot=-3, x=540, y=760, k=1.42, dark=0.18, fc=[540, 740, 1.4]),
 ],
 # b02 (need 5): mom sews Ickbarr from scraps, striped socks, green football sock
 [
  S('sewing', mom=True, ick=False, expr='neutral', dark=0.14, fc=[540, 880, 1.6]),
  S('faces', who='mom', bg='sewing', expr='neutral', x=540, y=760, k=1.4, dark=0.14, fc=[540, 740, 1.4]),
  S('sewing', c='ickbarr_toy', mom=True, ick=True, angle='three', dark=0.15, fc=[840, 840, 1.7]),
  S('sewing', c='ickbarr_toy', mom=False, ick=True, angle='front', dark=0.18, fc=[840, 840, 1.8]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', headOnly=True, x=540, y=780, k=1.2, dark=0.14, fc=[540, 780, 1.5]),
 ],
 # b03 (need 4): hated sun, guarded closet, window, under bed
 [
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', dusty=False, who='none', dark=0.2, fc=[600, 680, 1.7]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', angle='front', open=0.15, shadow=True, who='child', dark=0.22, fc=[580, 880, 1.6]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='three', faceOut=True, who='none', dark=0.22, fc=[540, 820, 1.6]),
  S('kidbed', c='ickbarr_toy', ick='under', who='child', nx=860, lamp=True, dark=0.24, fc=[670, 1280, 1.6]),
 ],
 # b04 (need 4): following into dreams -> asking for something terrible
 [
  S('kidbed', c='ickbarr_toy', ick='pillow', who='none', bedState='slept', lamp=False, dark=0.28, fc=[470, 840, 1.6]),
  S('dreamworld', c='ickbarr_dream', ick=True, ghouls=True, who='child', dark=0.16, fc=[640, 820, 1.5]),
  S('faces', who='child', bg='dark', expr='fear', glow='#6d4a8a', x=540, y=760, k=1.48, dark=0.16, fc=[540, 740, 1.4]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, ghouls=False, who='none', ix=540, k=0.6, dark=0.12, last=True),
 ],
]
