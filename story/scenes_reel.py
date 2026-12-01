# Scene table for the REEL video - "Gateway of the Mind" (kit t, engine v0.5, 3D). Made by story/expand.py from story/plan_reel.py.
# ONE LIST PER SPOKEN SENTENCE (the sync law).
def S(st, **v): return (st, v)
SC = [
 #   0   8.2s [nar] On the thirty-second day, a blind man turned his head, and looked a scientist st
 [S('rturnb', fr='waist', tears=1, reed=1, turn=0.4, yaw=0.2), S('rturn', fr='bust', tears=1, reed=1, turn=-0.5), S('rstraps', fr='wide', tears=1, reed=1, yaw=0.3), S('rwroom', fr='bust', apose='idle', aexpr='scream')],
 #   1   5.6s [nar] For a whole month, the only voices he could hear belonged to the dead.
 [S('rvoid', fr='wide', crowd=2, near=4), S('rchoir', fr='waist', crowd=2, near=3.5), S('rvoid', fr='waist', crowd=2, near=4, yaw=0.35, cm='orbit')],
 #   2   2.4s [nar] Let us go back to the beginning.
 [S('rgate', fr='wide', cm='pull')],
 #   3   6.7s [nar] In nineteen eighty-three, a team of deeply religious scientists had a theory.
 [S('rgate', fr='waist', yaw=0.3), S('rkerr', fr='wide'), S('rbrief', fr='wide')],
 #   4   3.3s [nar] Our five senses are a wall, they said.
 [S('rboard', fr='waist', marks=5)],
 #   5   5.7s [nar] Take them away, and a human mind might reach God by thought alone.
 [S('rbrief', fr='bust', kpose='point', yaw=0.3), S('rvoidtop', fr='wide', crowd=0, arthur='none')],
 #   6   2.6s [nar] One old widower volunteered.
 [S('roffice', fr='wide')],
 #   7   1.4s [nar] Arthur Lowell.
 [S('roffice', fr='bust', photo=1, yaw=-0.3)],
 #   8   3.1s [nar] He said he had nothing left to live for.
 [S('rphoto', fr='wide')],
 #   9   7.9s [nar] In one long night, surgeons disconnected every nerve that carried the world into
 [S('rdoors', fr='wide'), S('rtheatre', fr='wide', inside=1), S('rmonitor', fr='close', room='theatre')],
 #  10   1.5s [nar] He could still move.
 [S('rwroom', fr='waist', apose='raise', aexpr='fear')],
 #  11   6.0s [nar] But he could not see, hear, taste, smell, or feel anything at all.
 [S('rwroom', fr='wide', apose='sit'), S('rvoid', fr='wide', crowd=0, light=0.1)],
 #  12   4.9s [nar] They locked him in a white room and listened through the glass.
 [S('robs', fr='wide'), S('rdeck', fr='wide')],
 #  13   3.7s [nar] On the fourth day, he said he could hear whispering.
 [S('rwroom', fr='bust', apose='look', aexpr='fear')],
 #  14   3.8s [nar] The scientists wrote it down as madness.
 [S('rlog', fr='waist')],
 #  15   2.7s [nar] Two days later, he was crying.
 [S('rwroom', fr='waist', apose='sit', tears=1, aexpr='sad')],
 #  16   3.3s [nar] He was talking to his dead wife, Margaret.
 [S('rmargaret', fr='waist', margaret=1.4, crowd=0)],
 #  17   1.6s [nar] And she was answering.
 [S('rmargaret', fr='close', margaret=1.2, crowd=0, yaw=-0.3)],
 #  18   4.1s [nar] She told him he had forgotten to water her roses.
 [S('rphoto', fr='detail'), S('rmargaret', fr='bust', margaret=1.4, crowd=0, yaw=0.3)],
 #  19   6.8s [nar] Then he turned toward the glass, and gave Doctor Vale a message from her dead fa
 [S('rglass', fr='waist', toGlass=1, tears=1), S('rglass', fr='bust', tears=1, who=['vale'], texpr='shock', yaw=0.2), S('rglass', fr='bust', toGlass=1, tears=1, yaw=0.3, cm='truck')],
 #  20   4.3s [nar] Words that only she and her father had ever heard.
 [S('rdrop', fr='waist', who='vale'), S('rdrop', fr='bust', who='vale', yaw=0.25, cm='pan')],
 #  21   4.3s [nar] By the end of the week, a third of the team had quit.
 [S('rleave', fr='wide', team=True), S('rleave', fr='waist', team=True, yaw=0.35, cm='pull')],
 #  22   2.4s [nar] But the voices never stopped.
 [S('rvoid', fr='wide', crowd=2, near=3.5, yaw=-0.3)],
 #  23   3.8s [nar] Hundreds of the dead, all talking at once.
 [S('rvoidtop', fr='wide', crowd=3, near=2.5, around=1)],
 #  24   4.6s [nar] He threw himself against the walls, trying to feel anything.
 [S('rwroom', fr='waist', apose='cower', aexpr='pain', ax=-2.3, az=-3.4, tremble=1), S('rwroom', fr='wide', apose='fall', aexpr='pain', ax=1.6, az=-4.0)],
 #  25   2.6s [nar] He begged them to make him sleep.
 [S('rwroom', fr='bust', apose='kneel', aexpr='pain', ax=0, az=-3)],
 #  26   3.3s [nar] Then the dead followed him into his dreams.
 [S('rdream', fr='wide')],
 #  27   2.7s [nar] They stood all around his bed.
 [S('rdream', fr='waist', wake=1, yaw=0.3)],
 #  28   2.1s [nar] The voices turned furious.
 [S('rvoid', fr='wide', red=1, crowd=2, near=4)],
 #  29   3.5s [nar] They spoke of hell, and the end of the world.
 [S('rvoidtop', fr='wide', red=1, crowd=3, near=3)],
 #  30   4.2s [nar] For five hours, he screamed the same four words.
 [S('rwroom', fr='waist', apose='cover', aexpr='scream'), S('rdeck', fr='wide', yaw=0.25)],
 #  31   1.1s [nar] No heaven.
 [S('rwroom', fr='close', apose='scream', aexpr='scream')],
 #  32   1.5s [nar] No forgiveness.
 [S('rchoir', fr='waist', red=1, crowd=2, near=3)],
 #  33   2.2s [nar] He begged them to let him die.
 [S('rglass', fr='waist', apose='kneel', aexpr='pain', who=['kerr', 'reed'], texpr='sad')],
 #  34   1.8s [nar] Father Kerr said no.
 [S('rkerrno', fr='waist')],
 #  35   2.0s [nar] They were too close now.
 [S('rkerrno', fr='bust', yaw=0.25)],
 #  36   4.8s [nar] When he started to hurt himself, they strapped him to a table.
 [S('rteamin', fr='wide'), S('rstraps', fr='wide', fight=1, rush=1)],
 #  37   7.1s [nar] He fought, and then he went still, and he cried without a sound for two whole we
 [S('rstraps', fr='bust', fight=1), S('rturn', fr='close', tears=1), S('rdrip', fr='waist')],
 #  38   7.6s [nar] Then, on the thirty-second day, he turned his head, and his blind eyes found Doc
 [S('rturnb', fr='waist', tears=1, reed=1, turn=0.5, yaw=-0.2), S('rturn', fr='bust', tears=1, reed=1, turn=-2), S('rturnb', fr='close', tears=1, reed=1, turn=-2, yaw=-0.25)],
 #  39   3.0s [nar] I have spoken with God, he whispered.
 [S('rturn', fr='close', tears=1, reed=1, turn=-2, yaw=0.25)],
 #  40   1.8s [nar] And He has abandoned us.
 [S('rturn', fr='detail', tears=1, reed=1, turn=-2, yaw=-0.2)],
 #  41   2.6s [nar] Then his heart monitor went flat.
 [S('rmonitor', fr='detail', flatAt=1.0)],
 #  42   3.0s [nar] No cause of death was ever found.
 [S('rvoid', fr='wide', crowd=1, near=6, lightOut=0.3, arthur='none')],
 #  43   3.1s [nar] Would you have stopped the experiment on day six?
 [S('rgate', fr='wide', snow=1, chained=1), S('rmargaret', fr='waist', margaret=1.4, crowd=0, yaw=-0.4)],
]
