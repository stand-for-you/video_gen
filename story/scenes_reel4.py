# Scene table for REEL PART 4 of 5 (9:16 native). Beat 0 recaps Part 3 (~10s).
def S(st, **v): return (st, v)

SC = [
 # b00 (need 6): Part 3 Recap (~10s)
 [
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='three', dusty=True, who='none', dark=0.22, fc=[600, 680, 1.7]),
  S('bikeroad', dogs=True, bike=True, who='noah', dark=0.22, fc=[420, 860, 1.5]),
  S('kidbed', c='ickbarr_awakened', ick='standing', angle='front', who='none', lamp=False, dark=0.24, fc=[670, 780, 1.7]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='noah', nx=300, ick=True, ix=740, k=0.46, dark=0.3, fc=[740, 820, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, talk=True, x=540, y=780, k=1.35, dark=0.2, fc=[540, 780, 1.5]),
  S('faces', who='noah', bg='dark', expr='fear', x=540, y=760, k=1.5, dark=0.24, fc=[540, 740, 1.4]),
 ],
 # b01 (need 5): rotting forest, chartreuse lightning, twisted husks, swarming insects
 [
  S('hellforest', husks=True, insects=True, lightning=False, beast=False, who='noah', dark=0.16, fc=[380, 840, 1.6]),
  S('hellforest', husks=True, insects=False, lightning=True, beast=False, who='none', dark=0.14, fc=[540, 560, 1.6]),
  S('hellforest', husks=False, insects=True, lightning=True, beast=False, who='none', dark=0.18, fc=[540, 1180, 1.6]),
  S('faces', who='noah', bg='forest', expr='fear', tears=True, x=540, y=760, k=1.48, dark=0.16, fc=[540, 740, 1.4]),
  S('dreamworld', c='ickbarr_dream', ick=True, ghouls=True, who='none', ix=560, k=0.52, dark=0.18, fc=[560, 780, 1.6]),
 ],
 # b02 (need 4): giant footsteps behind him -> "bring me what I need"
 [
  S('hellforest', c='ickbarr_dream', husks=True, insects=False, lightning=True, beast=True, who='noah', nx=340, dark=0.18, fc=[760, 740, 1.8]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='front', talk=True, x=540, y=1380, k=0.62, dark=0.14, fc=[540, 800, 1.5]),
  S('faces', who='noah', bg='forest', expr='fear', tears=True, rot=-4, x=540, y=760, k=1.55, dark=0.16, fc=[540, 740, 1.4]),
  S('kidbed', who='adult', nx=860, ick='none', expr='fear', bedState='torn', lamp=True, dark=0.18, fc=[860, 840, 1.6]),
 ],
 # b03 (need 4): raided brother's baby teeth, sister's pillow, stray teeth
 [
  S('closet', ick='none', open=0.7, shadow=False, who='none', dark=0.18, fc=[580, 820, 1.6]),
  S('teethstash', mode='closetbox', blood=False, hand=True, dark=0.16, fc=[540, 880, 1.6]),
  S('teethstash', mode='pillow', blood=True, hand=True, dark=0.2, fc=[540, 880, 1.6]),
  S('teethstash', mode='alley', blood=False, hand=False, dark=0.22, fc=[540, 860, 1.5]),
 ],
 # b04 (need 4): Ickbarr moving while out, extra curtains, glistening teeth, warm touch
 [
  S('bookshelf', c='ickbarr_awakened', ick='shelf', state='awakened', angle='three', dusty=False, extraCurtains=True, who='none', dark=0.2, fc=[600, 680, 1.7]),
  S('bedroomwin', c='ickbarr_awakened', ick=True, state='awakened', angle='front', extraCurtain=True, who='none', dark=0.24, fc=[540, 780, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, x=540, y=780, k=1.34, dark=0.14, fc=[540, 780, 1.5]),
  S('hallway', c='ickbarr_awakened', open=0.2, ick=True, ix=580, who='noah', nx=280, expr='fear', dark=0.2, fc=[580, 920, 1.6]),
 ],
 # b05 (need 4): high school & college -> wait till 22
 [
  S('teethstash', mode='jar', blood=True, hand=True, dark=0.18, fc=[540, 860, 1.6]),
  S('faces', who='noah', bg='bedroom', expr='fear', rot=3, x=540, y=760, k=1.46, dark=0.18, fc=[540, 740, 1.4]),
  S('dreamworld', c='ickbarr_dream', ick=True, ghouls=True, who='none', ix=540, k=0.58, dark=0.18, fc=[540, 800, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', blood=True, x=540, y=1380, k=0.62, dark=0.18, last=True),
 ],
]
