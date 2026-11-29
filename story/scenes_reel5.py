# Scene table for REEL PART 5 of 5 (9:16 native). Beat 0 recaps Part 4 (~10s).
def S(st, **v): return (st, v)

SC = [
 # b00 (need 6): Part 4 Recap (~10s)
 [
  S('hellforest', husks=True, insects=True, lightning=True, beast=True, who='noah', dark=0.16, fc=[760, 740, 1.6]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='adult', nx=880, blood=True, lamp=True, dark=0.18, fc=[470, 840, 1.6]),
  S('teethstash', mode='jar', blood=True, hand=False, dark=0.18, fc=[540, 860, 1.6]),
  S('bedroomwin', c='ickbarr_awakened', ick=True, state='awakened', angle='front', extraCurtain=True, dark=0.22, fc=[540, 780, 1.6]),
  S('bookshelf', c='ickbarr_awakened', ick='shelf', state='awakened', angle='three', dusty=False, who='none', dark=0.18, fc=[600, 680, 1.7]),
  S('faces', who='noah', bg='bedroom', expr='fear', x=540, y=760, k=1.44, dark=0.18, fc=[540, 740, 1.4]),
 ],
 # b01 (need 4): 22 now, apartment, dentures, horrors closing in
 [
  S('apartment', c='ickbarr_toy', ick=True, state='toy', ix=760, iy=1380, k=0.32, who='noah', nx=480, open=0.15, dark=0.18, fc=[480, 840, 1.6]),
  S('bathroom', dentures=True, ickMirror=False, who='noah', nx=300, expr='neutral', dark=0.14, fc=[770, 840, 1.8]),
  S('bathroom', c='ickbarr_ceiling', dentures=True, ickMirror=True, who='noah', nx=300, expr='fear', dark=0.18, fc=[540, 620, 1.7]),
  S('dreamworld', c='ickbarr_dream', ick=True, ghouls=True, who='none', ix=540, k=0.56, dark=0.24, fc=[540, 820, 1.6]),
 ],
 # b02 (need 5): parking garage shortcut, man with car keys, non-graphic aftermath
 [
  S('garage', mode='sedan', dark=0.18, fc=[580, 1080, 1.5]),
  S('garage', mode='walk', dark=0.2, fc=[780, 960, 1.6]),
  S('faces', who='stranger', bg='garage', expr='neutral', x=540, y=760, k=1.42, dark=0.18, fc=[540, 740, 1.4]),
  S('garage', mode='aftermath', blood=True, dark=0.16, fc=[540, 1320, 1.7]),
  S('teethstash', mode='alley', blood=True, hand=True, dark=0.22, fc=[540, 860, 1.6]),
 ],
 # b03 (need 4): home -> Ickbarr upside down in ceiling corner, white button eyes, razor mouth
 [
  S('hallway', open=0.4, ick=False, who='noah', nx=300, expr='fear', dark=0.2, fc=[300, 840, 1.6]),
  S('apartment', c='ickbarr_ceiling', mode='ceiling', open=0, ick=True, state='ceiling', ix=750, iy=440, k=0.48, who='none', dark=0.18, fc=[750, 480, 1.7]),
  S('ceilingcorner', c='ickbarr_ceiling', angle='front', ix=540, iy=620, k=0.58, dark=0.16, fc=[540, 680, 1.5]),
  S('ickstill', c='ickbarr_ceiling', state='ceiling', angle='three', headOnly=True, x=540, y=780, k=1.38, dark=0.14, fc=[540, 780, 1.5]),
 ],
 # b04 (need 3): "How much do you love me?" -> "More than anything in the world."
 [
  S('ceilingcorner', c='ickbarr_ceiling', angle='three', ix=540, iy=620, k=0.62, talk=True, dark=0.12, fc=[540, 680, 1.5]),
  S('apartment', c='ickbarr_ceiling', mode='coat', open=0, ick=True, state='ceiling', talk=True, ix=750, iy=440, k=0.46, who='noah', nx=460, expr='neutral', dark=0.18, fc=[460, 840, 1.6]),
  S('ickstill', c='ickbarr_ceiling', state='ceiling', angle='front', headOnly=True, talk=True, x=540, y=780, k=1.42, dark=0.14, last=True),
 ],
 # b05: credit card
 [S('rqcard', credit=True)],
 # b06: closing question card
 [S('rqcard', question=True)],
]
