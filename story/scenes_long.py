# Scene table for the LONG video (16:9, 5 Parts + punchy 7s ending).
# ONE-USE LAW: every (set, v) entry is a unique picture across the whole video.
# ONE-CREATURE LAW: every shot showing Ickbarr sets c='ickbarr_*' matching story/creature.json.
def S(st, **v): return (st, v)

SC = [
 # ---- TEASER (beats 0..2, cuts <= 2.2 s; zero ending twist spoilers)
 # b00 (need 7): stitched sock monster by pillow, button eyes, floppy ears, zigzag grin
 [
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', x=960, y=890, k=0.58, dark=0.14, fc=[960, 500, 1.4]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=490, expr='fear', lamp=True, dark=0.2, fc=[840, 460, 1.8]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', headOnly=True, x=920, y=520, k=1.28, dark=0.12, fc=[820, 440, 1.6]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='side', x=1040, y=880, k=0.54, moonX=1380, dark=0.22, fc=[1040, 460, 1.5]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='front', faceOut=True, dark=0.18, fc=[960, 480, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, talk=True, x=980, y=540, k=1.4, dark=0.1, fc=[980, 620, 1.5]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', angle='three', open=0.22, shadow=True, who='child', dark=0.24, fc=[960, 660, 1.7]),
 ],
 # b01 (need 7): mom made him -> stood upright on bed -> locked door -> "Can I have your tooth?"
 [
  S('sewing', c='ickbarr_toy', mom=True, ick=True, angle='three', dark=0.15, fc=[1340, 440, 1.8]),
  S('kidbed', c='ickbarr_awakened', ick='standing', who='adult', nx=460, expr='fear', lamp=False, dark=0.28, fc=[1130, 420, 1.7]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=True, ick=True, ix=1240, k=0.42, dark=0.26, fc=[1240, 620, 1.6]),
  S('faces', who='noah', bg='dark', expr='fear', x=960, y=540, k=1.55, dark=0.2, fc=[960, 500, 1.4]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, who='noah', nx=500, ick=True, ix=1120, k=0.48, angle='front', talk=True, dark=0.24, fc=[1120, 580, 1.7]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, tooth=True, ghouls=True, who='child', dark=0.14, fc=[1020, 520, 1.6]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='three', headOnly=True, talk=True, x=960, y=540, k=1.48, dark=0.1, last=True),
 ],
 # b02 (need 4): why did a pile of fabric need human teeth? -> Let's go back
 [
  S('teethstash', mode='jar', blood=True, hand=True, dark=0.18, fc=[960, 560, 1.7]),
  S('faces', who='child', bg='bedroom', expr='fear', tears=True, x=960, y=540, k=1.42, dark=0.16, fc=[960, 500, 1.4]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='none', bedState='made', lamp=False, dark=0.3, fc=[840, 460, 1.9]),
  S('sewing', mom=True, ick=False, child=True, dark=0.22, last=True),
 ],

 # ---- PART 1: The Sock Monster
 # b03 (need 6): six years old, terrified of dark, shifting shapes, window faces
 [
  S('kidbed', who='child', nx=540, ick='none', expr='fear', bedState='made', lamp=True, dark=0.24, fc=[540, 580, 1.8]),
  S('bedroomwin', ick=False, faceOut=True, who='child', dark=0.22, fc=[840, 390, 1.8]),
  S('closet', ick='none', open=0.38, shadow=True, who='child', expr='fear', dark=0.26, fc=[960, 440, 1.7]),
  S('faces', who='child', bg='bedroom', expr='fear', rot=-3, x=940, y=540, k=1.45, dark=0.18, fc=[940, 500, 1.4]),
  S('kidbed', who='child', nx=620, ick='none', expr='fear', faceOut=True, lamp=False, dark=0.28, fc=[1530, 310, 2.0]),
  S('bedroomwin', ick=False, faceOut=True, who='none', extraCurtain=True, dark=0.26, fc=[840, 390, 1.7]),
 ],
 # b04 (need 6): hiding under blankets, running to parents' room
 [
  S('kidbed', who='none', ick='none', bedState='slept', lamp=False, openWin=True, dark=0.3, fc=[1150, 580, 1.7]),
  S('kidbed', who='child', nx=380, ick='none', expr='fear', mode='shake', bedState='slept', lamp=True, dark=0.22, fc=[380, 580, 1.8]),
  S('hallway', open=0.4, ick=False, who='none', dark=0.24, fc=[960, 560, 1.7]),
  S('faces', who='child', bg='dark', expr='fear', tears=True, rot=4, x=980, y=540, k=1.52, dark=0.16, fc=[980, 500, 1.4]),
  S('closet', ick='none', open=0.55, shadow=True, who='none', dark=0.28, fc=[960, 480, 1.6]),
  S('breakfast', who='child', expr='fear', mexpr='fear', dark=0.2, fc=[1180, 560, 1.6]),
 ],
 # b05 (need 5): parents got clever, Mom at sewing machine with scraps
 [
  S('sewing', mom=True, ick=False, child=False, expr='neutral', dark=0.14, fc=[1060, 620, 1.8]),
  S('faces', who='mom', bg='sewing', expr='neutral', x=960, y=540, k=1.42, dark=0.14, fc=[960, 500, 1.4]),
  S('sewing', mom=True, ick=False, child=True, expr='speak', dark=0.16, fc=[540, 560, 1.7]),
  S('sewing', c='ickbarr_toy', mom=False, ick=True, angle='front', dark=0.18, fc=[1340, 480, 1.9]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', x=960, y=880, k=0.5, dark=0.18, fc=[960, 520, 1.5]),
 ],
 # b06 (need 6): Mr. Ickbarr Bigelsteine, Frankenstein gremlin, black cloth & green football sock
 [
  S('sewing', c='ickbarr_toy', mom=True, ick=True, angle='front', child=True, dark=0.14, fc=[1340, 480, 1.8]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', headOnly=True, x=960, y=520, k=1.18, dark=0.12, fc=[960, 480, 1.5]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', x=900, y=890, k=0.55, moonX=440, dark=0.16, fc=[900, 460, 1.6]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='side', headOnly=True, x=1000, y=520, k=1.22, dark=0.14, fc=[1000, 480, 1.6]),
  S('sewing', c='ickbarr_toy', mom=True, ick=True, angle='side', expr='speak', dark=0.16, fc=[1340, 500, 1.7]),
  S('faces', who='child', bg='sewing', expr='neutral', x=960, y=540, k=1.4, dark=0.15, fc=[960, 500, 1.4]),
 ],
 # b07 (need 7): striped sock limbs, button eyes, floppy ears, zigzag teeth -> "I loved him"
 [
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', x=960, y=860, k=0.62, moonX=1500, dark=0.14, fc=[960, 680, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', headOnly=True, x=940, y=560, k=1.35, dark=0.12, fc=[860, 460, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', headOnly=True, x=960, y=480, k=1.42, dark=0.1, fc=[960, 600, 1.6]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=580, expr='neutral', lamp=True, dark=0.18, fc=[840, 470, 1.8]),
  S('faces', who='child', bg='bedroom', expr='neutral', rot=2, x=940, y=540, k=1.45, dark=0.14, fc=[940, 500, 1.4]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=700, expr='neutral', bedState='made', lamp=True, dark=0.16, fc=[700, 540, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', x=1020, y=890, k=0.52, dark=0.16, last=True),
 ],
 # b08 (need 5): hated sun, upset at school, only after dusk, told where monsters hid
 [
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='side', extraCurtain=True, dark=0.22, fc=[960, 520, 1.7]),
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', dusty=False, who='none', deskLamp=True, dark=0.18, fc=[960, 320, 1.9]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=460, expr='neutral', openWin=False, lamp=False, dark=0.24, fc=[840, 480, 1.7]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', open=0.15, shadow=True, who='none', dark=0.24, fc=[960, 560, 1.7]),
  S('faces', who='child', bg='bedroom', expr='fear', turn=0.3, x=980, y=540, k=1.4, dark=0.18, fc=[980, 500, 1.4]),
 ],
 # b09 (need 6): blocked closet door, pressed against window, went under the bed
 [
  S('closet', c='ickbarr_toy', ick='guard', state='toy', angle='front', open=0.1, shadow=False, who='child', expr='neutral', dark=0.2, fc=[960, 680, 1.7]),
  S('closet', c='ickbarr_toy', ick='guard', state='toy', angle='three', ix=880, open=0.28, shadow=True, who='none', dark=0.24, fc=[880, 640, 1.8]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='front', faceOut=True, who='child', dark=0.2, fc=[960, 500, 1.7]),
  S('bedroomwin', c='ickbarr_toy', ick=True, state='toy', angle='side', faceOut=False, who='none', dark=0.22, fc=[960, 520, 1.8]),
  S('kidbed', c='ickbarr_toy', ick='under', who='child', nx=500, expr='neutral', lamp=True, dark=0.22, fc=[1150, 820, 1.8]),
  S('kidbed', c='ickbarr_toy', ick='under', who='none', bedState='made', lamp=False, dark=0.26, fc=[1150, 820, 1.9]),
 ],

 # ---- PART 2: The First Tooth
 # b10 (need 5): monsters in dreams, Ickbarr joins to fight ghouls and demons
 [
  S('dreamworld', c='ickbarr_dream', ick=True, angle='three', ghouls=True, who='child', expr='fear', dark=0.16, fc=[1020, 560, 1.6]),
  S('dreamworld', c='ickbarr_dream', ick=True, angle='front', ghouls=True, who='none', ix=820, k=0.52, dark=0.14, fc=[820, 520, 1.7]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='three', x=920, y=880, k=0.58, dark=0.15, fc=[920, 480, 1.5]),
  S('dreamworld', c='ickbarr_dream', ick=True, angle='side', ghouls=True, who='child', nx=460, ix=1060, dark=0.18, fc=[1500, 620, 1.6]),
  S('faces', who='child', bg='dark', expr='fear', glow='#6d4a8a', x=960, y=540, k=1.45, dark=0.16, fc=[960, 500, 1.4]),
 ],
 # b11 (need 3): "How much do you love me?" "More than anything."
 [
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, angle='front', ghouls=False, who='child', ix=960, k=0.5, dark=0.12, fc=[960, 540, 1.7]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='front', headOnly=True, talk=True, x=960, y=540, k=1.32, dark=0.1, fc=[960, 600, 1.5]),
  S('faces', who='child', bg='dark', expr='neutral', glow='#8ab896', x=960, y=540, k=1.48, dark=0.14, last=True),
 ],
 # b12 (need 5): first lost baby tooth -> "Can I have your tooth?" -> "To help me kill the bad things."
 [
  S('teethstash', mode='pillow', blood=True, hand=False, dark=0.18, fc=[960, 600, 1.8]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, tooth=True, ghouls=False, who='child', expr='neutral', dark=0.14, fc=[780, 560, 1.9]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='three', talk=True, x=980, y=880, k=0.56, dark=0.14, fc=[980, 460, 1.6]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, ghouls=True, tooth=False, who='child', ix=900, k=0.54, dark=0.16, fc=[900, 540, 1.7]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='side', headOnly=True, talk=True, x=960, y=540, k=1.38, dark=0.12, last=True),
 ],
 # b13 (need 7): next morning Mom asks where tooth went, tooth fairy missed it, Mom shrugs
 [
  S('teethstash', mode='pillow', blood=False, hand=True, dark=0.14, fc=[960, 600, 1.7]),
  S('breakfast', who='child', expr='neutral', mexpr='speak', dark=0.12, fc=[1180, 540, 1.6]),
  S('faces', who='mom', bg='sewing', expr='speak', rot=-2, x=940, y=540, k=1.4, dark=0.14, fc=[940, 500, 1.4]),
  S('sewing', c='ickbarr_toy', mom=True, ick=False, child=True, expr='neutral', dark=0.12, fc=[430, 600, 1.7]),
  S('breakfast', who='child', expr='speak', mexpr='neutral', dark=0.14, fc=[720, 560, 1.7]),
  S('kidbed', who='child', nx=540, ick='none', expr='neutral', bedState='slept', openWin=True, lamp=False, dark=0.12, fc=[540, 560, 1.7]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='none', blood=True, bedState='made', lamp=True, dark=0.18, fc=[840, 480, 1.9]),
 ],
 # b14 (need 5): every lost tooth given to Ickbarr, thanks in sleep
 [
  S('teethstash', mode='jar', blood=True, hand=False, dark=0.16, fc=[960, 620, 1.8]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='child', nx=580, blood=True, lamp=True, dark=0.18, fc=[840, 490, 1.8]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=True, tooth=True, ghouls=False, who='none', k=0.56, dark=0.14, fc=[960, 540, 1.6]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='front', talk=True, x=960, y=880, k=0.56, dark=0.14, fc=[960, 480, 1.6]),
  S('dreamworld', c='ickbarr_dream', ick=True, talk=False, tooth=False, ghouls=False, who='child', nx=560, ix=1040, dark=0.16, last=True),
 ],

 # ---- PART 3: Forgotten on the Shelf
 # b15 (need 6): ran out of baby teeth, too old for dolls, dusty on bookshelf
 [
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='front', dusty=True, who='noah', dark=0.18, fc=[960, 320, 1.9]),
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='three', dusty=True, who='none', deskLamp=False, dark=0.22, fc=[960, 320, 2.0]),
  S('faces', who='noah', bg='bedroom', expr='neutral', x=960, y=540, k=1.4, dark=0.18, fc=[960, 500, 1.4]),
  S('bookshelf', c='ickbarr_toy', ick='shelf', state='toy', angle='side', dusty=True, who='noah', deskLamp=True, dark=0.24, fc=[960, 330, 1.8]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='front', x=960, y=890, k=0.48, dark=0.28, fc=[960, 500, 1.5]),
  S('kidbed', who='adult', nx=520, ick='none', bedState='made', lamp=False, dark=0.24, fc=[520, 540, 1.7]),
 ],
 # b16 (need 5): nightmares return worse, leaking into waking world & dark bushes
 [
  S('dreamworld', c='ickbarr_dream', ick=False, ghouls=True, who='none', dark=0.22, fc=[1480, 580, 1.7]),
  S('faces', who='noah', bg='dark', expr='fear', rot=3, x=960, y=540, k=1.48, dark=0.18, fc=[960, 500, 1.4]),
  S('bikeroad', dogs=True, bike=False, who='none', dark=0.26, fc=[1360, 780, 1.8]),
  S('bedroomwin', ick=False, faceOut=True, extraCurtain=False, dark=0.24, fc=[840, 390, 1.8]),
  S('closet', ick='none', open=0.45, shadow=True, who='none', dark=0.28, fc=[960, 480, 1.7]),
 ],
 # b17 (need 6): biking home, chased by rabid shadow dogs, bursts into room & freezes
 [
  S('bikeroad', dogs=True, bike=True, who='noah', nx=560, dark=0.2, fc=[620, 620, 1.6]),
  S('bikeroad', dogs=True, bike=True, who='noah', nx=640, bx=780, dark=0.22, fc=[1340, 790, 1.9]),
  S('faces', who='noah', bg='dark', expr='fear', tears=False, rot=-4, x=940, y=540, k=1.56, dark=0.2, fc=[940, 500, 1.4]),
  S('bikeroad', dogs=True, bike=False, who='noah', nx=480, dark=0.24, fc=[480, 580, 1.7]),
  S('hallway', open=0.65, ick=False, who='noah', nx=660, expr='fear', dark=0.24, fc=[660, 540, 1.7]),
  S('kidbed', c='ickbarr_awakened', ick='standing', who='adult', nx=450, expr='fear', lamp=False, dark=0.26, fc=[1130, 460, 1.8]),
 ],
 # b18 (need 5): Ickbarr standing upright on bed in moonlight; light switch clicks dead
 [
  S('kidbed', c='ickbarr_awakened', ick='standing', angle='front', who='none', lamp=False, bedState='slept', dark=0.24, fc=[1130, 460, 1.8]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', x=960, y=890, k=0.58, moonX=1520, dark=0.2, fc=[960, 460, 1.6]),
  S('darkroom', doorShut=False, hand=True, who='none', ick=False, dark=0.26, fc=[620, 520, 2.0]),
  S('hallway', open=0.1, ick=False, who='noah', nx=580, expr='fear', dark=0.26, fc=[580, 540, 1.7]),
  S('darkroom', c='ickbarr_awakened', doorShut=False, hand=True, who='noah', nx=440, ick=True, ix=1240, k=0.44, dark=0.3, fc=[1240, 600, 1.6]),
 ],
 # b19 (need 7): backing toward door, hand reaching doorknob, door slams shut into pitch darkness
 [
  S('darkroom', c='ickbarr_awakened', doorShut=False, hand=False, who='noah', nx=480, ick=True, ix=1180, k=0.45, angle='front', dark=0.26, fc=[480, 560, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', x=960, y=890, k=0.62, dark=0.28, fc=[960, 480, 1.7]),
  S('darkroom', doorShut=False, hand=False, who='noah', nx=380, ick=False, dark=0.28, fc=[360, 540, 1.8]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='noah', nx=420, ick=True, ix=1160, k=0.46, dark=0.32, fc=[360, 540, 1.8]),
  S('faces', who='noah', bg='dark', expr='fear', x=960, y=540, k=1.6, dark=0.3, fc=[960, 500, 1.4]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='none', ick=True, ix=1060, k=0.52, dark=0.34, fc=[1060, 540, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', headOnly=True, x=960, y=540, k=1.42, dark=0.28, last=True),
 ],
 # b20 (need 5): frozen in silence -> "You stopped feeding me..." "Protect me from what?" "Let me show you."
 [
  S('darkroom', c='ickbarr_awakened', doorShut=True, hand=False, who='noah', nx=540, ick=True, ix=1200, k=0.44, talk=False, dark=0.32, fc=[540, 540, 1.7]),
  S('darkroom', c='ickbarr_awakened', doorShut=True, who='noah', nx=460, ick=True, ix=1100, k=0.5, talk=True, dark=0.3, fc=[1100, 560, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, talk=True, x=960, y=540, k=1.46, dark=0.22, fc=[960, 620, 1.5]),
  S('faces', who='noah', bg='dark', expr='fear', turn=0.4, x=1000, y=540, k=1.5, dark=0.28, fc=[1000, 500, 1.4]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='side', talk=True, x=960, y=880, k=0.6, dark=0.22, last=True),
 ],

 # ---- PART 4: What He Held Back
 # b21 (need 7): blinked -> rotting nightmare forest, pale husks in canopy, swarming insects
 [
  S('hellforest', husks=True, insects=True, lightning=False, beast=False, who='noah', dark=0.16, fc=[760, 560, 1.7]),
  S('hellforest', husks=True, insects=False, lightning=True, beast=False, who='none', dark=0.14, fc=[680, 320, 1.8]),
  S('hellforest', husks=False, insects=True, lightning=False, beast=False, who='none', dark=0.18, fc=[960, 820, 1.8]),
  S('faces', who='noah', bg='forest', expr='fear', x=960, y=540, k=1.48, dark=0.16, fc=[960, 500, 1.4]),
  S('hellforest', husks=True, insects=True, lightning=True, beast=False, who='noah', nx=540, dark=0.16, fc=[1140, 340, 1.8]),
  S('hellforest', husks=True, insects=True, lightning=False, beast=True, who='none', dark=0.2, fc=[1320, 420, 1.7]),
  S('faces', who='noah', bg='forest', expr='fear', rot=-4, x=940, y=540, k=1.52, dark=0.16, fc=[940, 500, 1.4]),
 ],
 # b22 (need 7): thick fog, chartreuse lightning, agonizing screams, tears pouring
 [
  S('hellforest', husks=True, insects=True, lightning=True, beast=False, who='noah', nx=880, dark=0.14, fc=[1220, 260, 1.8]),
  S('faces', who='noah', bg='forest', expr='fear', tears=True, x=960, y=540, k=1.56, dark=0.14, fc=[960, 500, 1.4]),
  S('hellforest', husks=True, insects=False, lightning=True, beast=True, who='noah', nx=640, dark=0.18, fc=[1320, 400, 1.7]),
  S('hellforest', husks=False, insects=True, lightning=True, beast=True, who='none', dark=0.18, fc=[960, 620, 1.6]),
  S('hellforest', husks=True, insects=False, lightning=False, beast=False, who='noah', nx=700, dark=0.22, fc=[700, 540, 1.7]),
  S('hellforest', husks=True, insects=True, lightning=False, beast=True, who='noah', nx=920, dark=0.22, fc=[920, 540, 1.7]),
  S('faces', who='noah', bg='dark', expr='fear', tears=True, glow='#b7f238', x=960, y=540, k=1.54, dark=0.18, fc=[960, 500, 1.4]),
 ],
 # b23 (need 7): "This is what reality becomes..." earth-shaking footsteps -> huge creature behind -> wakes up
 [
  S('hellforest', c='ickbarr_dream', husks=True, insects=True, lightning=True, beast=True, who='noah', nx=760, dark=0.16, fc=[1320, 380, 1.8]),
  S('ickstill', c='ickbarr_dream', state='dream', angle='front', talk=True, x=960, y=880, k=0.58, dark=0.14, fc=[960, 500, 1.6]),
  S('hellforest', husks=False, insects=False, lightning=True, beast=True, who='noah', nx=840, dark=0.2, fc=[1320, 360, 2.0]),
  S('hallway', open=0.0, ick=False, who='noah', nx=780, expr='fear', dark=0.22, fc=[780, 540, 1.7]),
  S('hellforest', husks=True, insects=True, lightning=False, beast=True, who='noah', nx=960, dark=0.24, fc=[1320, 440, 1.9]),
  S('kidbed', who='adult', nx=560, ick='none', expr='fear', mode='shake', bedState='torn', lamp=True, dark=0.18, fc=[560, 520, 1.7]),
  S('faces', who='noah', bg='bedroom', expr='fear', tears=True, x=960, y=540, k=1.5, dark=0.16, last=True),
 ],
 # b24 (need 5): raided parents' closet for brother's baby teeth, terrors stopped
 [
  S('closet', ick='none', open=0.7, shadow=False, who='none', dark=0.18, fc=[960, 560, 1.7]),
  S('teethstash', mode='closetbox', blood=False, hand=True, dark=0.16, fc=[960, 540, 1.8]),
  S('teethstash', mode='jar', blood=False, hand=False, dark=0.16, fc=[960, 600, 1.8]),
  S('kidbed', c='ickbarr_toy', ick='pillow', who='adult', nx=480, expr='neutral', bedState='made', lamp=True, dark=0.16, fc=[840, 480, 1.7]),
  S('ickstill', c='ickbarr_toy', state='toy', angle='three', x=980, y=880, k=0.54, dark=0.18, last=True),
 ],
 # b25 (need 6): stealing from sister's pillow, shark-tooth necklaces, stray alley teeth
 [
  S('teethstash', mode='pillow', blood=True, hand=True, dark=0.2, fc=[960, 580, 1.8]),
  S('teethstash', mode='necklace', blood=False, hand=False, dark=0.16, fc=[960, 540, 1.8]),
  S('teethstash', mode='necklace', blood=True, hand=True, dark=0.18, fc=[960, 560, 1.8]),
  S('teethstash', mode='alley', blood=False, hand=False, dark=0.22, fc=[880, 560, 1.6]),
  S('teethstash', mode='jar', blood=True, hand=False, dark=0.2, fc=[960, 640, 1.9]),
  S('faces', who='noah', bg='bedroom', expr='fear', turn=0.3, x=940, y=540, k=1.45, dark=0.2, fc=[940, 500, 1.4]),
 ],
 # b26 (need 7): Ick changing: moving when out, extra curtains, teeth glistening, warm to touch
 [
  S('bookshelf', c='ickbarr_awakened', ick='shelf', state='awakened', angle='three', dusty=False, extraCurtains=True, who='none', dark=0.2, fc=[960, 320, 1.9]),
  S('bedroomwin', c='ickbarr_awakened', ick=True, state='awakened', angle='front', extraCurtain=True, who='none', dark=0.24, fc=[960, 500, 1.7]),
  S('bookshelf', c='ickbarr_awakened', ick='shelf', state='awakened', angle='front', dusty=False, extraCurtains=True, who='noah', expr='fear', dark=0.22, fc=[520, 520, 1.7]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='front', headOnly=True, x=960, y=520, k=1.32, dark=0.14, fc=[960, 620, 1.6]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', x=920, y=890, k=0.58, moonX=420, dark=0.16, fc=[920, 520, 1.6]),
  S('faces', who='noah', bg='bedroom', expr='fear', rot=-3, x=960, y=540, k=1.48, dark=0.2, fc=[960, 500, 1.4]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='side', headOnly=True, talk=False, x=980, y=540, k=1.35, dark=0.16, last=True),
 ],

 # ---- PART 5: More Than Anything
 # b27 (need 5): feeding Ickbarr through high school and college, more fears = more teeth
 [
  S('bookshelf', c='ickbarr_awakened', ick='shelf', state='awakened', angle='side', dusty=False, who='noah', deskLamp=True, dark=0.18, fc=[520, 520, 1.7]),
  S('teethstash', mode='closetbox', blood=True, hand=True, dark=0.22, fc=[960, 580, 1.8]),
  S('dreamworld', c='ickbarr_dream', ick=True, ghouls=True, who='none', ix=940, k=0.56, dark=0.18, fc=[940, 520, 1.6]),
  S('faces', who='noah', bg='dark', expr='fear', x=980, y=540, k=1.46, dark=0.2, fc=[980, 500, 1.4]),
  S('ickstill', c='ickbarr_awakened', state='awakened', angle='three', blood=True, x=960, y=880, k=0.56, dark=0.18, fc=[960, 540, 1.6]),
 ],
 # b28 (need 6): twenty-two now, job, own apartment, dentures; month since last meal, horrors crowding
 [
  S('apartment', ick=False, who='noah', nx=780, open=0.15, dark=0.18, fc=[780, 540, 1.7]),
  S('bathroom', dentures=True, ickMirror=False, who='noah', nx=560, expr='neutral', dark=0.14, fc=[1210, 400, 2.0]),
  S('bathroom', dentures=True, ickMirror=False, who='none', dark=0.16, fc=[1210, 400, 2.2]),
  S('bathroom', c='ickbarr_ceiling', dentures=True, ickMirror=True, who='noah', nx=560, expr='fear', dark=0.18, fc=[960, 380, 1.8]),
  S('faces', who='noah', bg='apartment', expr='fear', x=960, y=540, k=1.48, dark=0.18, fc=[960, 500, 1.4]),
  S('dreamworld', c='ickbarr_dream', ick=False, ghouls=True, who='none', ix=960, dark=0.24, fc=[1460, 620, 1.7]),
 ],
 # b29 (need 5): detour through concrete parking garage, man fumbling with car keys
 [
  S('garage', mode='sedan', dark=0.18, fc=[1120, 680, 1.6]),
  S('garage', mode='walk', dark=0.2, fc=[1260, 580, 1.7]),
  S('faces', who='stranger', bg='garage', expr='neutral', x=960, y=540, k=1.42, dark=0.18, fc=[960, 500, 1.4]),
  S('garage', mode='keys', dark=0.18, fc=[960, 860, 2.0]),
  S('garage', mode='sedan', dark=0.26, fc=[560, 620, 1.8]),
 ],
 # b30 (need 5): didn't want to hurt him, yellow molars, hammer aftermath (non-graphic: pool + hammer + keys)
 [
  S('garage', mode='keys', dark=0.25, fc=[1360, 560, 1.7]),
  S('garage', mode='aftermath', blood=True, dark=0.16, fc=[960, 880, 1.9]),
  S('garage', mode='aftermath', blood=True, dark=0.22, fc=[750, 860, 2.1]),
  S('teethstash', mode='jar', blood=True, hand=True, dark=0.22, fc=[960, 600, 1.8]),
  S('faces', who='noah', bg='dark', expr='fear', glow='#d42620', x=960, y=540, k=1.54, dark=0.22, fc=[960, 500, 1.4]),
 ],
 # b31 (need 6): returns to apartment, Ick waiting on ceiling corner, two white eyes & razor mouth
 [
  S('apartment', c='ickbarr_ceiling', mode='entry', open=0.35, ick=True, state='ceiling', ix=1380, iy=240, k=0.42, who='noah', nx=680, expr='fear', dark=0.2, fc=[680, 540, 1.7]),
  S('ceilingcorner', c='ickbarr_ceiling', angle='front', ix=960, iy=340, k=0.56, dark=0.18, fc=[960, 380, 1.7]),
  S('ickstill', c='ickbarr_ceiling', state='ceiling', angle='front', x=960, y=380, k=0.62, dark=0.16, fc=[960, 440, 1.6]),
  S('ceilingcorner', c='ickbarr_ceiling', angle='three', ix=940, iy=360, k=0.64, talk=False, dark=0.16, fc=[940, 420, 1.8]),
  S('ickstill', c='ickbarr_ceiling', state='ceiling', angle='three', headOnly=True, x=960, y=520, k=1.42, dark=0.14, fc=[960, 600, 1.6]),
  S('apartment', c='ickbarr_ceiling', mode='ceiling', open=0, ick=True, state='ceiling', angle='front', ix=1360, iy=230, k=0.46, who='noah', nx=760, expr='fear', dark=0.2, fc=[1360, 300, 1.7]),
 ],
 # b32 (need 3): "How much do you love me?" "More than anything in the world."
 [
  S('ceilingcorner', c='ickbarr_ceiling', angle='front', ix=960, iy=340, k=0.62, talk=True, dark=0.12, fc=[960, 420, 1.6]),
  S('apartment', c='ickbarr_ceiling', mode='coat', open=0, ick=True, state='ceiling', talk=True, ix=1380, iy=240, k=0.48, who='noah', nx=720, expr='neutral', dark=0.18, fc=[720, 540, 1.7]),
  S('faces', who='noah', bg='apartment', expr='neutral', tears=True, x=960, y=540, k=1.55, dark=0.16, last=True),
 ],

 # ---- CREDIT & CLOSING QUESTION (END_SCREEN_S = 7.0)
 [S('qcard', credit=True)],
 [S('end')],
]
