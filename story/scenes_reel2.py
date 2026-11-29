# Scene table for REEL PART 2 of 5 (9:16 native). Beat 0 recaps Part 1 (~10s).
def S(st, **v): return (st, v)

SC = [
 # b00 (need 6): Part 1 Recap (~10s)
 [
  S('kidbed', who='child', nx=880, ick='none', expr='fear', lamp=True, dark=0.22, fc=[880, 860, 1.6]),
  S('sewing', c='ickbarr_toy', mom=True, ick=True, angle='three', dark=0.15, fc=[840, 840, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', x=540, y=1380, k=0.6, dark=0.16, fc=[540, 800, 1.5]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', angle='three', open=0.2, shadow=True, who='child', dark=0.22, fc=[580, 880, 1.6]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='front', faceOut=True, dark=0.2, fc=[540, 800, 1.6]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=860, expr='neutral', lamp=True, dark=0.2, fc=[470, 840, 1.6]),
 ],
 # b01 (need 4): inside nightmares, fighting ghouls, Ickbarr talks
 [
  S('dreamworld', c='ickbarr_dream', ick=True, angle='three', ghouls=True, who='child', dark=0.16, fc=[640, 820, 1.5]),
  S('dreamworld', c='ickbarr_dream', ick=True, angle='front', ghouls=True, who='none', ix=540, k=0.54, dark=0.14, fc=[540, 820, 1.6]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='three', x=540, y=1380, k=0.62, dark=0.14, fc=[540, 800, 1.5]),
  S('faces', who='child', bg='dark', expr='fear', glow='#6d4a8a', x=540, y=760, k=1.45, dark=0.16, fc=[540, 740, 1.4]),
 ],
 # b02 (need 2): "How much do you love me?" "More than anything."
 [
  S('ickstill', c='ickbarr_dream', state='dream', angle='front', headOnly=True, talk=True, x=540, y=780, k=1.34, dark=0.12, fc=[540, 780, 1.5]),
  S('faces', who='child', bg='dark', expr='neutral', glow='#8ab896', x=540, y=760, k=1.48, dark=0.14, last=True),
 ],
 # b03 (need 4): lost first tooth -> "Can I have your tooth?"
 [
  S('teethstash', mode='pillow', blood=True, hand=False, dark=0.18, fc=[540, 880, 1.6]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, tooth=True, ghouls=False, who='child', dark=0.14, fc=[490, 780, 1.7]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='side', headOnly=True, talk=True, x=540, y=780, k=1.32, dark=0.12, fc=[540, 780, 1.5]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, ghouls=True, tooth=False, who='none', ix=560, k=0.56, dark=0.16, fc=[560, 800, 1.6]),
 ],
 # b04 (need 4): tooth fairy found nothing -> every tooth to Ickbarr
 [
  S('teethstash', mode='pillow', blood=False, hand=True, dark=0.14, fc=[540, 880, 1.6]),
  S('breakfast', who='child', expr='speak', mexpr='speak', dark=0.12, fc=[720, 740, 1.6]),
  S('teethstash', mode='jar', blood=True, hand=False, dark=0.16, fc=[540, 860, 1.6]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='none', blood=True, bedState='made', lamp=True, dark=0.18, fc=[470, 840, 1.7]),
 ],
 # b05 (need 4): ran out of baby teeth -> tossed onto dusty shelf
 [
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='front', dusty=True, who='noah', dark=0.18, fc=[600, 680, 1.7]),
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='three', dusty=True, who='none', dark=0.22, fc=[600, 680, 1.8]),
  S('faces', who='noah', bg='bedroom', expr='neutral', x=540, y=760, k=1.42, dark=0.18, fc=[540, 740, 1.4]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', open=0.1, shadow=False, who='none', dark=0.28, last=True),
 ],
]
