# Scene table for REEL PART 3 of 5 (9:16 native). Beat 0 recaps Part 2 (~10s).
def S(st, **v): return (st, v)

SC = [
 # b00 (need 5): Part 2 Recap (~10s)
 [
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, tooth=True, ghouls=False, who='child', dark=0.14, fc=[490, 780, 1.6]),
  S('teethstash', mode='pillow', blood=True, hand=False, dark=0.18, fc=[540, 880, 1.6]),
  S('teethstash', mode='jar', blood=True, hand=False, dark=0.16, fc=[540, 860, 1.6]),
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='front', dusty=True, who='noah', dark=0.2, fc=[600, 680, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', x=540, y=1380, k=0.56, dark=0.24, fc=[540, 800, 1.5]),
 ],
 # b01 (need 3): nightmares bled into waking life
 [
  S('dreamworld', c='ickbarr_dream', ick=False, ghouls=True, who='none', dark=0.22, fc=[820, 860, 1.6]),
  S('faces', who='noah', bg='dark', expr='fear', rot=3, x=540, y=760, k=1.46, dark=0.18, fc=[540, 740, 1.4]),
  S('bedroomwin', ick=False, faceOut=True, extraCurtain=False, dark=0.24, fc=[420, 590, 1.7]),
 ],
 # b02 (need 4): biking home chased by rabid shadow dogs -> burst into bedroom
 [
  S('bikeroad', dogs=True, bike=True, who='noah', dark=0.2, fc=[420, 860, 1.5]),
  S('bikeroad', dogs=True, bike=False, who='noah', dark=0.24, fc=[820, 1180, 1.7]),
  S('hallway', open=0.65, ick=False, who='noah', nx=320, expr='fear', dark=0.24, fc=[320, 800, 1.6]),
  S('darkroom', doorShut=False, hand=False, who='noah', nx=300, ick=False, dark=0.24, fc=[300, 800, 1.6]),
 ],
 # b03 (need 4): standing upright on bed in moonlight -> slapped dead light switch
 [
  S('kidbed', c='ickbarr_awakened', ick='standing', angle='front', who='none', lamp=False, dark=0.24, fc=[670, 780, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', x=540, y=1380, k=0.62, dark=0.2, fc=[540, 800, 1.5]),
  S('darkroom', doorShut=False, hand=True, who='none', ick=False, dark=0.26, fc=[440, 820, 1.8]),
  S('kidbed', c='ickbarr_awakened', ick='standing', angle='three', who='adult', nx=880, lamp=False, dark=0.26, fc=[670, 780, 1.6]),
 ],
 # b04 (need 4): reached for doorknob -> heavy door slammed shut
 [
  S('hallway', c='ickbarr_awakened', open=0.1, ick=True, ix=580, who='noah', nx=280, expr='fear', dark=0.26, fc=[280, 800, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', x=540, y=1380, k=0.66, dark=0.28, fc=[540, 800, 1.6]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='noah', nx=300, ick=True, ix=740, k=0.46, dark=0.32, fc=[250, 800, 1.7]),
  S('faces', who='noah', bg='dark', expr='fear', x=540, y=760, k=1.58, dark=0.3, fc=[540, 740, 1.4]),
 ],
 # b05 (need 4): "You stopped feeding me..." -> "Let me show you what's waiting."
 [
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='none', ick=True, ix=620, k=0.54, talk=True, dark=0.3, fc=[620, 820, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, talk=True, x=540, y=780, k=1.42, dark=0.22, fc=[540, 780, 1.5]),
  S('faces', who='noah', bg='dark', expr='fear', turn=0.4, x=540, y=760, k=1.5, dark=0.28, fc=[540, 740, 1.4]),
  S('closet', c='ickbarr_awakened', ick='guard', state='awakened', open=0.1, shadow=True, who='none', dark=0.26, last=True),
 ],
]
