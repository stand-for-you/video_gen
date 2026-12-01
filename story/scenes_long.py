# Scene table for the LONG video - "Gateway of the Mind" (kit t, engine v0.5, 3D). Made by story/expand.py from story/plan_long.py.
# ONE LIST PER SPOKEN SENTENCE (the sync law).
def S(st, **v): return (st, v)
SC = [
 #   0   9.7s [nar] On the thirty-second day, a blind man turned his head on the hospital table, and
 [S('turnb', fr='waist', tears=1, reed=1, turn=0.3, yaw=0.22, hy=0.3), S('straps', fr='wide', tears=1, reed=1, yaw=0.35), S('turn', fr='bust', tears=1, reed=1, turn=-0.4, yaw=0.2), S('obs', fr='wide', straps=1, tears=1, who=['reed', 'vale', 'kerr'], yaw=0.2)],
 #   1   1.4s [nar] He could not see.
 [S('wroom', fr='bust', apose='idle', aexpr='calm', yaw=0.2)],
 #   2   5.4s [nar] He could not hear, or taste, or smell, or feel anything at all.
 [S('wroom', fr='wide', apose='sit'), S('wroom', fr='close', apose='idle', up=0.2, yaw=-0.25), S('glass', fr='wide', who=['reed', 'kerr'], texpr='calm', apose='idle', yaw=0.25)],
 #   3   5.4s [nar] For a whole month, the only voices he could hear belonged to the dead.
 [S('void', fr='wide', crowd=2, near=4), S('choir', fr='waist', crowd=2, near=3.5), S('voidtop', fr='wide', crowd=2, near=4, yaw=0.3)],
 #   4   3.9s [nar] They told him secrets that only the dead could know.
 [S('margaret', fr='waist', margaret=1.2, crowd=1, near=6), S('glass', fr='waist', who=['vale', 'reed', 'kerr'], texpr='shock')],
 #   5   5.6s [nar] And at the very end, he gave the scientists the answer they had prayed for.
 [S('obs', fr='wide', apose='idle'), S('kerr', fr='waist'), S('brief', fr='wide', kpose='pray', team=False, yaw=-0.4)],
 #   6   2.2s [arthur]  'I have spoken with God.'
 [S('turn', fr='close', tears=1, reed=1, turn=-2, yaw=0.18, hy=0.2)],
 #   7   2.3s [nar] Let us go back to the beginning.
 [S('gate', fr='wide', cm='pull')],
 #   8  13.2s [nar] In nineteen eighty-three, behind a locked gate in a pine forest, a small team of
 [S('gate', fr='wide', yaw=0.2), S('leave', fr='waist'), S('brief', fr='wide'), S('board', fr='waist', marks=0), S('obs', fr='waist', apose='sit', yaw=-0.3)],
 #   9   2.6s [nar] Every one of them was a believer.
 [S('kerr', fr='wide')],
 #  10   5.6s [nar] Their leader, Father Ambrose Kerr, was both a doctor and a priest.
 [S('brief', fr='waist', kpose='idle', yaw=-0.3), S('kerr', fr='bust', yaw=0.4)],
 #  11   1.3s [nar] They had a theory.
 [S('board', fr='wide', marks=0, yaw=0.2)],
 #  12   3.3s [nar] Our five senses, they said, are a wall.
 [S('brief', fr='bust', kpose='point', yaw=0.3)],
 #  13   9.4s [nar] Sight, sound, touch, taste and smell keep us so busy with this world that we can
 [S('board', fr='waist', marks=5, yaw=-0.15), S('board', fr='close', marks=5), S('void', fr='wide', crowd=1, near=9, yaw=0.3), S('brief', fr='wide', team=True, yaw=0.4)],
 #  14   6.1s [nar] Take the senses away, and a human mind might reach God by thought alone.
 [S('voidtop', fr='wide', crowd=0, arthur='none'), S('void', fr='waist', crowd=0, arthur='none', yaw=0.3)],
 #  15   7.4s [nar] This story is inspired by the creepypasta Gateway of the Mind, by an unknown aut
 [S('gate', fr='wide', yaw=-0.5, hy=0.6, cm='crane'), S('obs', fr='waist', who=['reed', 'vale'], apose='sit', yaw=0.3), S('deck', fr='waist')],
 #  16   4.3s [nar] All they needed was someone willing to lose everything.
 [S('photo', fr='wide'), S('voidtop', fr='wide', crowd=0, arthur='none', light=0.6, yaw=-0.4)],
 #  17   2.3s [nar] Only one person said yes.
 [S('office', fr='wide')],
 #  18   3.1s [nar] An old widower named Arthur Lowell.
 [S('office', fr='bust', photo=1, yaw=-0.3)],
 #  19   4.0s [arthur]  'I have nothing left to live for. Take whatever you need.'
 [S('office', fr='waist', yaw=0.35)],
 #  20   6.5s [nar] He signed with a steady hand, beside a photo of his late wife, Margaret.
 [S('office', fr='close', sign=1, yaw=0.2, hy=0.3), S('photo', fr='detail')],
 #  21   2.5s [nar] The operation took all night.
 [S('doors', fr='wide')],
 #  22   7.6s [nar] One by one, the surgeons disconnected every nerve that carried the world into hi
 [S('theatre', fr='wide', inside=1), S('monitor', fr='close', room='theatre'), S('doors', fr='waist', yaw=0.3)],
 #  23   5.1s [nar] When Arthur woke up, he could still move every muscle in his body.
 [S('wroom', fr='wide', apose='sit', yaw=0.2), S('wroom', fr='waist', apose='raise', aexpr='fear')],
 #  24   5.4s [nar] But he could not see, hear, taste, smell, or feel a single thing.
 [S('wroom', fr='bust', apose='idle', aexpr='calm', yaw=-0.3), S('glass', fr='wide', who=['reed'], texpr='calm')],
 #  25   1.1s [nar] No light.
 [S('void', fr='wide', crowd=0, light=0.08, arthur='idle')],
 #  26   1.1s [nar] No sound.
 [S('void', fr='waist', crowd=0, light=0.08, yaw=0.4)],
 #  27   2.8s [nar] Not even the weight of his own body.
 [S('voidtop', fr='wide', crowd=0, light=0.15)],
 #  28   3.4s [nar] He was alone, inside his own head.
 [S('void', fr='bust', crowd=0, light=0.3, yaw=-0.3)],
 #  29   6.7s [nar] They put him in a white room behind a window of one-way glass, and they listened
 [S('obs', fr='wide'), S('obs', fr='waist', who=['vale', 'reed'], yaw=0.3)],
 #  30   6.8s [nar] All day, he talked to himself in slow, slurred words that he could not even hear
 [S('wroom', fr='waist', apose='idle', aexpr='calm', yaw=0.25), S('deck', fr='wide'), S('wroom', fr='bust', apose='idle', aexpr='calm', yaw=0.35, cm='crane')],
 #  31   3.8s [nar] On the fourth day, he said someone was whispering.
 [S('wroom', fr='bust', apose='look', aexpr='fear', yaw=-0.3)],
 #  32   5.1s [arthur]  'There are people talking. Lots of people. I can't make out the words.'
 [S('void', fr='wide', crowd=1, near=10), S('wroom', fr='close', apose='look', aexpr='fear', yaw=0.25)],
 #  33   4.1s [nar] The scientists wrote down one word in the logbook.
 [S('log', fr='waist'), S('log', fr='bust', yaw=0.3, cm='orbit')],
 #  34   1.2s [nar] Psychosis.
 [S('log', fr='detail')],
 #  35   2.9s [nar] A broken mind making noise.
 [S('obs', fr='waist', who=['kerr', 'reyes'], yaw=-0.3)],
 #  36   3.5s [nar] Two days later, Arthur started to cry.
 [S('wroom', fr='waist', apose='sit', tears=1, aexpr='sad')],
 #  37   5.8s [arthur]  'Margaret? Margaret, I can hear you. She says I forgot to water her roses.'
 [S('margaret', fr='waist', margaret=1.4, crowd=0, mexpr='calm'), S('margaret', fr='bust', margaret=1.4, crowd=0, yaw=0.3)],
 #  38   2.3s [nar] He was talking to his dead wife.
 [S('void', fr='wide', crowd=0, margaret=2, mx=0.6)],
 #  39   1.8s [nar] And she was talking back.
 [S('margaret', fr='close', margaret=1.2, crowd=0, mexpr='sad', yaw=-0.3)],
 #  40   2.8s [nar] The team still did not believe it.
 [S('obs', fr='wide', who=['kerr', 'vale', 'reed'], yaw=-0.2)],
 #  41   3.4s [nar] Then Arthur turned his face toward the glass.
 [S('glass', fr='waist', toGlass=1, tears=1)],
 #  42   5.9s [arthur]  'Doctor Vale, your father is here. He says he never meant what he said at the h
 [S('glass', fr='bust', tears=1, who=['vale'], texpr='shock', yaw=0.2), S('obs', fr='waist', who=['vale', 'reed'], texpr='shock', apose='idle', yaw=0.25)],
 #  43   2.8s [nar] Doctor Vale's clipboard hit the floor.
 [S('drop', fr='waist', who='vale')],
 #  44   4.6s [nar] Nobody alive had heard those last words, except her.
 [S('drop', fr='bust', who='vale', drop=5, yaw=0.2), S('obs', fr='bust', who=['vale'], texpr='sad', yaw=-0.3)],
 #  45   8.2s [nar] Then he gave Doctor Reyes a message from his mother, using a nickname that nobod
 [S('drop', fr='waist', who='reyes'), S('glass', fr='wide', who=['reyes', 'reed', 'kerr'], texpr='shock'), S('choir', fr='bust', crowd=1, near=3)],
 #  46   7.5s [nar] By the end of that week, a third of the team had packed their things and left th
 [S('leave', fr='wide', team=True), S('gate', fr='wide', team=True, yaw=0.3), S('leave', fr='waist', team=True, yaw=-0.3)],
 #  47   2.7s [nar] The ones who stayed kept listening.
 [S('obs', fr='wide', who=['kerr', 'reed', 'vale'], yaw=0.3)],
 #  48   2.2s [nar] But the voices did not stop.
 [S('void', fr='wide', crowd=2, near=3.5, yaw=-0.3)],
 #  49   1.6s [nar] Not for one minute.
 [S('deck', fr='close')],
 #  50   9.6s [nar] Hundreds of the dead crowded into Arthur's mind, all talking at once, and not on
 [S('voidtop', fr='wide', crowd=3, near=2.5, around=1), S('void', fr='waist', crowd=3, near=2.2, around=1, aexpr='scream'), S('choir', fr='wide', crowd=3, near=2.6), S('void', fr='bust', crowd=2, near=2, around=1, aexpr='pain', yaw=0.4)],
 #  51   6.6s [nar] He threw himself against the walls of the white room, trying to feel anything at
 [S('wroom', fr='waist', apose='cower', aexpr='pain', ax=-2.3, az=-3.4, tremble=1), S('wroom', fr='wide', apose='fall', aexpr='pain', ax=1.6, az=-4.0)],
 #  52   3.5s [arthur]  'Make me sleep. Please. Just let me sleep.'
 [S('wroom', fr='bust', apose='kneel', aexpr='pain', ax=0, az=-3)],
 #  53   6.5s [nar] So they gave him sedatives, and for three days, sleep was his only escape.
 [S('sleep', fr='wide'), S('sleep', fr='waist', yaw=0.3)],
 #  54   2.0s [nar] Then the nightmares started.
 [S('dream', fr='wide')],
 #  55   5.7s [arthur]  'They're in my dreams now. I can see them. They're standing all around my bed.'
 [S('dream', fr='waist', wake=1, yaw=0.3), S('dream', fr='wide', wake=1, yaw=-0.35)],
 #  56   3.6s [nar] The next morning, Arthur woke up screaming.
 [S('wroom', fr='wide', apose='scream', aexpr='scream')],
 #  57   7.6s [nar] He pressed his hands over his useless eyes, desperate to sense anything from the
 [S('wroom', fr='waist', apose='cover', aexpr='scream'), S('wroom', fr='bust', apose='cover', aexpr='scream', yaw=0.35), S('obs', fr='wide', texpr='fear', apose='idle', yaw=-0.25)],
 #  58   2.9s [nar] The voices were not gentle anymore.
 [S('void', fr='wide', red=1, crowd=2, near=4)],
 #  59   5.6s [nar] They were furious, and they spoke about hell, and about the end of the world.
 [S('voidtop', fr='wide', red=1, crowd=3, near=3), S('choir', fr='waist', red=1, crowd=2, near=3)],
 #  60   6.1s [nar] For five hours straight, he shouted the same four words, over and over.
 [S('deck', fr='wide', yaw=0.25), S('obs', fr='waist', apose='scream', aexpr='scream', texpr='fear', yaw=-0.3)],
 #  61   2.6s [arthur]  'No heaven. No forgiveness.'
 [S('wroom', fr='close', apose='scream', aexpr='scream', yaw=-0.2)],
 #  62   2.9s [nar] He begged the scientists to let him die.
 [S('glass', fr='waist', apose='kneel', aexpr='pain', who=['kerr', 'reed'], texpr='sad')],
 #  63   1.2s [nar] They said no.
 [S('kerrno', fr='waist')],
 #  64   2.6s [nar] Father Kerr was certain they were close.
 [S('kerrno', fr='bust', yaw=0.25)],
 #  65   2.9s [nar] Closer than anyone had ever been.
 [S('voidtop', fr='wide', crowd=2, near=6, light=1)],
 #  66   6.1s [nar] The next day, Arthur stopped making sense, and he started to hurt himself.
 [S('wroom', fr='wide', apose='cower', aexpr='pain', ax=1.5, az=-5, tremble=1), S('obs', fr='waist', texpr='fear', apose='cower', yaw=0.2)],
 #  67   7.1s [nar] The team rushed into the white room and strapped him to a table, so he could not
 [S('teamin', fr='wide'), S('straps', fr='wide', fight=1, rush=1), S('straps', fr='waist', fight=1, yaw=0.3)],
 #  68   3.1s [nar] For a few hours, he fought the straps.
 [S('straps', fr='bust', fight=1, yaw=-0.3)],
 #  69   2.9s [nar] Then, all at once, he went still.
 [S('straps', fr='wide', yaw=0.4, dim=0.85)],
 #  70   6.1s [nar] He lay there staring at the ceiling, and tears ran silently down his face.
 [S('turn', fr='close', tears=1), S('straps', fr='waist', tears=1, yaw=-0.25, hy=0.6)],
 #  71   2.9s [nar] He cried for two weeks without stopping.
 [S('obs', fr='wide', straps=1, tears=1, who=['reed', 'vale'])],
 #  72   6.3s [nar] The nurses had to give him water through a drip, just to keep up with the tears.
 [S('drip', fr='waist'), S('straps', fr='wide', tears=1, yaw=-0.4)],
 #  73   4.9s [nar] Then, on the thirty-second day, Arthur slowly turned his head.
 [S('turnb', fr='waist', tears=1, reed=1, turn=0.5, yaw=-0.2), S('turnb', fr='bust', tears=1, reed=1, turn=-0.6, yaw=0.1)],
 #  74   7.3s [nar] His blind eyes found Doctor Reed, and held him there, as if he could see him per
 [S('turn', fr='bust', tears=1, reed=1, turn=-2), S('turnb', fr='close', tears=1, reed=1, turn=-2, yaw=-0.25), S('turn', fr='close', tears=1, reed=1, turn=-2, yaw=-0.2)],
 #  75   3.8s [arthur]  'I have spoken with God. And He has abandoned us.'
 [S('turn', fr='detail', tears=1, reed=1, turn=-2, yaw=-0.1)],
 #  76   3.6s [nar] Then the line on his heart monitor went flat.
 [S('monitor', fr='detail', flatAt=1.2)],
 #  77   3.1s [nar] The doctors never found a cause of death.
 [S('straps', fr='wide', reed=1, flat=1, yaw=0.3, dim=0.8)],
 #  78   1.2s [nar] Not one.
 [S('kerrno', fr='close', yaw=-0.25)],
 #  79   2.9s [nar] The institute was closed that winter.
 [S('gate', fr='wide', snow=1, chained=1)],
 #  80   2.1s [nar] The tapes were never found.
 [S('void', fr='wide', crowd=1, near=6, lightOut=0.2, arthur='none')],
 #  81   3.0s [nar] Would you have stopped the experiment on day six?
 [S('end')],
]
