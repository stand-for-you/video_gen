# Scene table for the REEL video - "The Lion Cage" (kit s, engine v0.5, 3D). Made by story/expand.py from story/plan_long.py.
# ONE LIST PER SPOKEN SENTENCE (the sync law).
def S(st, **v): return (st, v)
SC = [
 #   0   7.2s [nar] If a zookeeper ever shuts himself inside the lion cage and holds the gate open f
 [S('rthingout', fr='wide', walt=True, gate=0.4, open=0.5, lions='stand'), S('rgate', fr='waist', gate=0.4), S('rwalt', fr='bust', wpose='reach')],
 #   1   0.9s [nar] Fast.
 [S('rgate', fr='detail', gate=0.4)],
 #   2   5.2s [nar] The thing that walks this zoo after closing time scares the lions too.
 [S('rchase', fr='wide'), S('rlions', fr='waist', lions='stand'), S('rchase', fr='waist', yaw=0.35)],
 #   3   5.3s [nar] At the back of your class, a long grey hand is holding a little girl's hand.
 [S('rpellend', fr='wide', tod='night', walk=False), S('rhandwrap', fr='detail', tod='night'), S('rlily', fr='waist', tod='night', yaw=0.5)],
 #   4   2.5s [nar] Its fingers wrap around hers twice.
 [S('rhandwrap', fr='close', tod='night', wrap0=0.3, wrap1=1)],
 #   5   1.5s [nar] Eight minutes to five.
 [S('rcage', fr='wide', cls=1, gate=0.2)],
 #   6   7.8s [nar] Ranger Walt steps backwards into the lion cage, pulls the gate almost shut, and 
 [S('rcagein', fr='wide', cls=1, gate=0.6), S('rgate', fr='waist', gate=0.25), S('rwalt', fr='waist'), S('ryoucage', fr='bust', cls=1)],
 #   7   1.9s [nar] Let us go back to the beginning.
 [S('rzoosign', fr='wide', tod='dusk', cm='pull')],
 #   8   4.2s [nar] That morning, your bus pulled up at the gates of Ashbury Zoo.
 [S('rbusmorning', fr='wide', tod='day'), S('rentrance', fr='wide')],
 #   9   2.2s [nar] Ranger Walt was waiting there.
 [S('rwaltgate', fr='wide', bus=False)],
 #  10   2.4s [nar] He has worked here for thirty years.
 [S('rwaltgate', fr='waist')],
 #  11   4.1s [nar] He had a box of animal crackers, one for every kid.
 [S('rwaltgate', fr='bust', kid='you'), S('rwaltgate', fr='waist', more=1, yaw=0.12)],
 #  12   3.2s [nar] And to every one of you, he said the same thing.
 [S('rentrance', fr='waist', yaw=-0.3)],
 #  13   1.8s [nar]  'Stay with your group, buddy.'
 [S('rwaltgate', fr='bust', say=1, yaw=-0.12)],
 #  14   3.9s [nar] Every animal you walked past moved away from your class.
 [S('rgiraffes', fr='wide')],
 #  15   1.6s [nar] The giraffes backed away.
 [S('rgiraffes', fr='waist', line=False, yaw=0.3)],
 #  16   1.1s [nar] The goats hid.
 [S('rgoats', fr='wide')],
 #  17   2.0s [nar] Even the parrots stopped talking.
 [S('rparrots', fr='wide')],
 #  18   2.6s [nar] And there was the new chaperone, Ms. Pell.
 [S('rpell', fr='wide', tod='day')],
 #  19   8.5s [nar] Grey coat, a neat grey bun, a kind smile, and a visitor badge with a blank space
 [S('rpell', fr='waist', yaw=0.3), S('rbadge', fr='bust'), S('rbadge', fr='detail')],
 #  20   5.8s [nar] She walked at the back of the line, holding the hand of whichever kid was last.
 [S('rlineback', fr='wide', tod='day', zombie=False), S('rhandwrap', fr='detail', tod='day')],
 #  21   2.7s [nar] Every year, the fourth grade comes here.
 [S('rentrance', fr='wide', tod='day', cm='crane', yaw=0.5)],
 #  22   3.8s [nar] And every year, the bus home has one empty seat.
 [S('rseat', fr='wide', empty=1)],
 #  23   2.2s [nar] Nobody remembers who sat there.
 [S('rbusin', fr='wide', empty=1)],
 #  24   1.6s [nar] Not even the parents.
 [S('rbusback', fr='wide', empty=1)],
 #  25   1.9s [nar] Last year, it was Danny.
 [S('rbusin', fr='waist', danny=1)],
 #  26   4.3s [nar] On the way here, he drew you a lion on the back of his map.
 [S('rbusin', fr='bust', danny=1, yaw=0.15), S('rdrawing', fr='wide')],
 #  27   6.5s [nar] On the way home his seat was empty, and when you said his name, everyone just st
 [S('rseat', fr='waist', empty=1, yaw=0.25), S('rbusin', fr='wide', empty=1, yexpr='sad', yaw=-0.15)],
 #  28   2.5s [nar] You still have the drawing in your pocket.
 [S('rdrawing', fr='waist')],
 #  29   8.8s [nar] This story is inspired by the video If the Zookeeper Locks Himself in the Lion C
 [S('rzoosign', fr='wide'), S('rlamps', fr='wide', tod='dusk', horn=0), S('rlinewalk', fr='wide', tod='dusk', zombie=False, pell=False)],
 #  30   6.8s [nar] So this year, you are watching, and you saw Ranger Walt lock himself in with the
 [S('ryou', fr='waist', tod='dusk', yexpr='determined'), S('rcage', fr='wide', gate=0.3, yaw=0.3), S('rgate', fr='waist', gate=0.15, yaw=-0.3)],
 #  31   1.8s [nar] He holds up four fingers.
 [S('rwalt', fr='waist', wpose='raise')],
 #  32   3.0s [nar] Then he points at you, and he taps the gate.
 [S('rwalt', fr='bust', wpose='point', yaw=0.3)],
 #  33   1.4s [nar] There are seven rules.
 [S('ryoucage', fr='bust', cls=1, yaw=0.3)],
 #  34   3.2s [nar] Follow every one until that gate opens.
 [S('rgate', fr='close', gate=0, yaw=0.2)],
 #  35   4.7s [nar] When the last light goes out at Ashbury Zoo, there is one more exhibit.
 [S('rlamps', fr='wide', tod='night', off=7), S('rfence', fr='wide')],
 #  36   1.7s [nar] It is not on the map.
 [S('rclaws', fr='wide', row=False, pell=False)],
 #  37   1.0s [nar] Rule one.
 [S('rhorn', fr='wide', tod='dusk', horn=0)],
 #  38   3.5s [nar] When the closing horn sounds, do not let it finish.
 [S('rhorn', fr='waist', horn=1, yaw=0.3)],
 #  39   4.1s [nar] At five o'clock, the closing horn blows across the zoo.
 [S('rlamps', fr='wide', horn=1, yaw=0.3), S('rhorn', fr='bust', horn=1)],
 #  40   4.4s [nar] One long, low note, from a speaker on every lamp post.
 [S('rlamps', fr='waist', horn=1, yaw=-0.3), S('rhorn', fr='wide', horn=1, yaw=-0.4)],
 #  41   6.1s [nar] Anyone who hears that note to the end stops being afraid, and starts to follow h
 [S('rlinewalk', fr='wide', tod='dusk', horn=1, zombie=True), S('rpellend', fr='wide', tod='dusk')],
 #  42   2.5s [nar] Covering your ears is not enough.
 [S('ryou', fr='waist', ypose='cover', yexpr='fear', yaw=0.3)],
 #  43   2.2s [nar] The note comes up through your shoes.
 [S('rfeet', fr='wide', horn=1)],
 #  44   4.9s [nar] So you hum as loud as you dare, tongue pressed to the roof of your mouth.
 [S('ryou', fr='bust', yexpr='determined', hum=1, tremble=0.4), S('rgorilla', fr='wide')],
 #  45   2.2s [nar] Keep humming until it stops.
 [S('ryou', fr='close', yexpr='determined', tremble=0.5, yaw=-0.3)],
 #  46   3.3s [nar] Your best friend Jonah is standing next to you.
 [S('rgorilla', fr='waist', yaw=0.3)],
 #  47   3.6s [nar] He is laughing at the gorilla, and he does not hum.
 [S('rgorillapov', fr='wide')],
 #  48   1.1s [nar] The horn ends.
 [S('rhorn', fr='wide', horn=0, yaw=0.6)],
 #  49   1.6s [nar] Jonah stops laughing.
 [S('rgorilla', fr='bust', jexpr='calm', jpose='idle')],
 #  50   5.6s [nar] His face goes smooth and empty, like somebody asleep with their eyes open.
 [S('rgorillapov', fr='waist', jexpr='calm', jpose='idle'), S('ryou', fr='wide', jonah=1, jexpr='calm', jpose='idle', yaw=0.4)],
 #  51   1.8s [nar] He walks to the back of the line.
 [S('rturnback', fr='wide', turn=0)],
 #  52   1.8s [nar] So does everyone else.
 [S('rlineback', fr='wide', tod='dusk')],
 #  53   3.6s [nar] Twenty-one kids, silent, in a perfect line.
 [S('rlinewalk', fr='wide', tod='dusk', walk=False, yaw=0.35)],
 #  54   4.5s [nar] At the very end, holding the last hand, Ms. Pell smiles.
 [S('rpellend', fr='wide'), S('rpellend', fr='bust', walk=False, yaw=0.3)],
 #  55   1.0s [nar] Rule two.
 [S('rlineback', fr='wide', tod='dusk', yaw=0.4)],
 #  56   3.6s [nar] Stay near the back of the line, but never be last.
 [S('rlineback', fr='waist')],
 #  57   1.7s [nar] The line starts to walk.
 [S('rlinewalk', fr='wide', tod='dusk', yaw=-0.3)],
 #  58   1.3s [nar] Not to the exit.
 [S('rzoosign', fr='waist', tod='dusk')],
 #  59   1.5s [nar] Deeper into the zoo.
 [S('rlinewalk', fr='waist', tod='dusk', yaw=0.5)],
 #  60   5.1s [nar] You step in near the back, arms loose, eyes on the shoes in front of you.
 [S('rlineback', fr='bust'), S('rfeet', fr='wide', tod='dusk', yaw=0.4)],
 #  61   1.8s [nar] But count the kids behind you.
 [S('rlineback', fr='waist', yaw=-0.35)],
 #  62   1.7s [nar] There must always be one.
 [S('rpellend', fr='waist', yaw=-0.3)],
 #  63   3.2s [nar] Because the last kid in the line belongs to her.
 [S('rpellend', fr='bust')],
 #  64   1.3s [nar] Lily is last.
 [S('rlily', fr='waist')],
 #  65   4.3s [nar] Lily, who sits in front of you and always has strawberry gum.
 [S('rlily', fr='bust'), S('rlily', fr='wide', yaw=0.4)],
 #  66   3.2s [nar] Ms. Pell's fingers close around Lily's hand.
 [S('rhandwrap', fr='wide', wrap0=0, wrap1=0.6)],
 #  67   1.4s [nar] They are far too long.
 [S('rhandwrap', fr='detail', yaw=0.4)],
 #  68   2.2s [nar] They wrap around her hand twice.
 [S('rhandwrap', fr='close', wrap0=0.5, wrap1=1, yaw=-0.4)],
 #  69   1.7s [nar] Lily does not pull away.
 [S('rlily', fr='waist', lexpr='calm', yaw=-0.4)],
 #  70   1.2s [nar] She smiles.
 [S('rlily', fr='bust', lexpr='smile', yaw=0.3)],
 #  71   1.8s [nar] Part two is next.
 [S('rlily', fr='bust', lexpr='smile', yaw=-0.3)],
 #  72   1.0s [nar] Part two.
 [S('rhandwrap', fr='close', tod='dusk', wrap0=0.4, wrap1=1, yaw=0.2)],
 #  73   6.4s [nar] Your class is walking in a silent line, and the grey hand at the back is holding
 [S('rlinewalk', fr='wide', tod='dusk', yaw=0.2), S('rpellend', fr='waist', tod='dusk', yaw=0.25)],
 #  74   4.9s [nar] Behind them, the lamp posts switch off, one after another.
 [S('rlampsoff', fr='wide', offAt=0.2), S('rlampsoff', fr='waist', offAt=-1.5, yaw=0.4)],
 #  75   1.5s [nar] Then the line stops.
 [S('rlinewalk', fr='wide', tod='night', walk=False)],
 #  76   5.7s [nar] Ms. Pell lets go and walks slowly up the line, looking into every face.
 [S('rpellwalk', fr='wide'), S('rpellwalk', fr='waist', pz=1.6, yaw=0.3)],
 #  77   1.6s [nar] She stops in front of you.
 [S('rpellwalk', fr='bust', lean=1, pz=1.4)],
 #  78   2.9s [nar] Keep your face smooth and your eyes down.
 [S('rpellclose', fr='waist', still=1)],
 #  79   3.5s [nar] She leans in so close you can smell her coat.
 [S('rpellclose', fr='bust')],
 #  80   4.4s [nar] It smells like a cage nobody has cleaned in years.
 [S('rpellclose', fr='close', still=1, yaw=0.3), S('rlions', fr='wide', tod='night', lions='lie')],
 #  81   3.2s [nar] Then she walks back and takes Lily's hand again.
 [S('rpellend', fr='wide', tod='night', yaw=0.4)],
 #  82   1.0s [nar] Rule three.
 [S('rlizhouse', fr='wide', walk=False)],
 #  83   3.3s [nar] In the reptile house, do not look at the glass.
 [S('rtank', fr='wide')],
 #  84   2.4s [nar] The line walks into the reptile house.
 [S('rlizhouse', fr='wide', yaw=0.3)],
 #  85   3.8s [nar] It is warm and dark, and every wall is glass.
 [S('rlizhouse', fr='waist', cm='pan')],
 #  86   4.0s [nar] Snakes, lizards, and a crocodile as long as a car.
 [S('rcroc', fr='wide')],
 #  87   4.5s [nar] Every one of them is pressed into the far corner of its tank.
 [S('rtank', fr='waist'), S('rcroc', fr='waist', yaw=0.3)],
 #  88   1.7s [nar] The glass shows everything.
 [S('rglassghost', fr='wide')],
 #  89   0.9s [nar] The kids.
 [S('rglassghost', fr='waist', cm='truck')],
 #  90   1.0s [nar] You.
 [S('rglassghost', fr='bust', yaw=0.3)],
 #  91   0.9s [nar] And her.
 [S('rglassghost', fr='close', yaw=-0.2)],
 #  92   2.1s [nar] Do not look at her reflection.
 [S('rtiles', fr='wide')],
 #  93   3.6s [nar] In the glass, Ms. Pell is not wearing a grey coat.
 [S('rglassghost', fr='wide', look=1, yaw=0.25)],
 #  94   2.4s [nar] She does not look like a person at all.
 [S('rglassghost', fr='waist', look=1, yaw=-0.3)],
 #  95   3.0s [nar] If you look at the reflection, it looks back.
 [S('rglassghost', fr='bust', look=1, cm='push', yaw=-0.1)],
 #  96   1.7s [nar] So you count the floor tiles.
 [S('rtiles', fr='waist')],
 #  97   1.7s [nar] Blue, white, blue, white.
 [S('rtiles', fr='bust')],
 #  98   5.9s [nar] From the corner of your eye, you see the crocodile's eye roll towards the end of
 [S('rcroc', fr='waist', roll=1, line=True, yaw=-0.2), S('rcroc', fr='close', roll=1)],
 #  99   1.4s [nar] Then it shuts tight.
 [S('rcroc', fr='bust', eye=1, shutAt=0.3)],
 # 100   1.0s [nar] Rule four.
 [S('rcafe', fr='wide')],
 # 101   2.8s [nar] After the horn, never feed anything.
 [S('rgoat', fr='wide', gpose='shake')],
 # 102   2.1s [nar] The line walks past the cafe.
 [S('rcafe', fr='wide', yaw=0.3)],
 # 103   9.0s [nar] Behind its big window, your teacher Mrs. Hale and the other grown-ups sit with t
 [S('rcafe', fr='waist'), S('rhale', fr='wide'), S('rhale', fr='waist', yaw=0.3)],
 # 104   2.1s [nar] Mrs. Hale looks straight at you.
 [S('rhale', fr='bust')],
 # 105   3.1s [nar] You are the only kid whose eyes are moving.
 [S('rcafe', fr='bust', yaw=-0.3)],
 # 106   1.0s [nar] She sees you.
 [S('rhale', fr='close', hexpr='shock')],
 # 107   1.6s [nar] She puts down her cup.
 [S('rhale', fr='waist', hexpr='sad', yaw=-0.3)],
 # 108   2.8s [nar] She stands up and pulls down the blind.
 [S('rcafe', fr='waist', drop=1, hstand=1, yaw=0.2)],
 # 109   1.1s [nar] Then the next.
 [S('rcafe', fr='waist', pre=1, drop=1, yaw=-0.2)],
 # 110   1.1s [nar] And the next.
 [S('rcafe', fr='bust', pre=2, drop=1)],
 # 111   0.9s [nar] They know.
 [S('rcafe', fr='wide', pre=3, line=False, yaw=-0.4)],
 # 112   1.4s [nar] Of course they know.
 [S('rhale', fr='bust', hexpr='sad', yaw=0.2)],
 # 113   4.5s [nar] Every grown-up in this town went on this trip in fourth grade.
 [S('rbusin', fr='wide', tod='day', yaw=0.15), S('rentrance', fr='wide', tod='day', yaw=-0.5)],
 # 114   1.6s [nar] Mrs. Hale did too.
 [S('rhale', fr='bust', pre=3, yaw=0.3)],
 # 115   5.5s [nar] Ask her on Monday, and she will smile and say it was the best day of her life.
 [S('rhale', fr='close', hexpr='smile', pre=3), S('rbusmorning', fr='wide', tod='day', yaw=0.3)],
 # 116   3.4s [nar] She will never tell you who sat in the empty seat.
 [S('rseat', fr='bust', empty=1)],
 # 117   2.2s [nar] The line passes the petting barn.
 [S('rbarn', fr='wide')],
 # 118   3.4s [nar] A little brown goat pushes its face through the fence.
 [S('rgoat', fr='wide', gpose='reach', yaw=0.3)],
 # 119   1.2s [nar] It is shaking.
 [S('rgoat', fr='waist', gpose='shake')],
 # 120   1.9s [nar] You have never felt so alone.
 [S('rgoat', fr='wide', gpose='shake', cm='pull', yaw=-0.3)],
 # 121   4.3s [nar] In your pocket, you still have Ranger Walt's animal cracker.
 [S('rgoat', fr='bust', cracker=1, gpose='shake'), S('rwaltgate', fr='bust', tod='day', yaw=0.12)],
 # 122   2.7s [nar] You hold it out, and the goat takes it.
 [S('rgoat', fr='close', cracker=1, gpose='reach')],
 # 123   1.3s [nar] You should not have.
 [S('rpellend', fr='bust', tod='night', yaw=-0.4)],
 # 124   3.3s [nar] Anything you feed after the horn belongs to her.
 [S('rpellend', fr='waist', tod='night', walk=False, yaw=0.5)],
 # 125   1.2s [nar] The goat chews.
 [S('rgoat', fr='close', gpose='chew', yaw=0.3)],
 # 126   1.4s [nar] It stops shaking.
 [S('rgoat', fr='waist', gpose='stand', yaw=0.3)],
 # 127   2.7s [nar] Then it opens its mouth and screams.
 [S('rgoat', fr='bust', gpose='scream', yaw=-0.3)],
 # 128   3.1s [nar] And every animal in the zoo screams with it.
 [S('rscream', fr='wide')],
 # 129   2.8s [nar] Monkeys, birds, wolves, all at once.
 [S('rscream', fr='waist', wolves=1, gorilla=1)],
 # 130   1.2s [nar] The line stops.
 [S('rbarn', fr='waist', walk=False, yaw=0.3)],
 # 131   3.8s [nar] Twenty-one heads turn to you at once, eyes glassy.
 [S('rheads', fr='wide')],
 # 132   1.2s [nar] Even Jonah.
 [S('rheads', fr='bust', turn=1)],
 # 133   4.5s [nar] And at the end of the line, Ms. Pell lets go of Lily's hand.
 [S('rpellend', fr='wide', tod='night', walk=False, yaw=-0.5), S('rhandwrap', fr='detail', tod='night', wrap0=1, wrap1=0.1)],
 # 134   1.1s [nar] Rule five.
 [S('rnh', fr='wide')],
 # 135   3.5s [nar] In the night house, if something touches you, freeze.
 [S('rnh', fr='waist')],
 # 136   2.3s [nar] The line goes into the night house.
 [S('rnh', fr='wide', yaw=0.1, z0=-3.5)],
 # 137   5.6s [nar] It is pitch black, except for a row of small red lights along the floor.
 [S('rnh', fr='waist', alone=1), S('rnh', fr='wide', alone=1, yaw=-0.1)],
 # 138   2.2s [nar] Bats live here, and owls.
 [S('rbats', fr='wide')],
 # 139   2.1s [nar] In the dark, you lose the line.
 [S('rnh', fr='bust', alone=1)],
 # 140   1.7s [nar] Ahead, shoes are shuffling.
 [S('rnh', fr='wide', z0=-6, you=-1, yaw=-0.1)],
 # 141   3.3s [nar] Behind you is something that is not shoes.
 [S('rnh', fr='waist', alone=1, thing=1, tz=2.2, yaw=0.1)],
 # 142   4.0s [nar] Something soft and slow, dragging across the floor.
 [S('rnh', fr='wide', alone=1, thing=1, tz=1.2, hy=0.6)],
 # 143   1.1s [nar] Do not run.
 [S('rnh', fr='bust', alone=1, still=1, yaw=0.1)],
 # 144   1.9s [nar] Running is how prey moves.
 [S('rnh', fr='waist', alone=1, thing=1, tz=0.8, tpose='stalk', yaw=-0.1)],
 # 145   3.2s [nar] Stand still, arms down, chin tucked in.
 [S('rnh', fr='waist', alone=1, still=1, tremble=0.3, yaw=0.1)],
 # 146   1.6s [nar] Something brushes your cheek.
 [S('rfeather', fr='bust', touch='cheek')],
 # 147   2.5s [nar] Soft and dry, like a feather.
 [S('rnh', fr='wide', alone=1, still=1, thing=1, tx=-0.5, tz=-1.9, trot=0.3, tpose='loom', yaw=0.05)],
 # 148   1.5s [nar] Then it touches your neck.
 [S('rfeather', fr='bust', touch='neck', yaw=-0.25)],
 # 149   1.2s [nar] Then your ear.
 [S('rfeather', fr='close', touch='ear', yaw=-0.1)],
 # 150   2.5s [nar] You feel cold breath on your face.
 [S('rfeather', fr='waist', breath=1)],
 # 151   1.8s [nar] It smells like that cage.
 [S('rcage', fr='waist', tod='night', walt=False, lions='lie', yaw=0.3)],
 # 152   2.8s [nar] It waits beside your ear for you to move.
 [S('rnh', fr='waist', alone=1, still=1, thing=1, tx=-0.42, tz=-1.75, trot=0.2, tpose='loom', yaw=-0.05)],
 # 153   4.6s [nar] High above, every bat folds its wings over its face.
 [S('rbats', fr='wide', wrap=1, yaw=0.2), S('rbats', fr='waist', wrap=1, yaw=-0.2)],
 # 154   1.7s [nar] Then the red lights flicker.
 [S('rnh', fr='wide', alone=1, flicker=1, yaw=0.1)],
 # 155   1.9s [nar] The soft thing pulls away.
 [S('rfeather', fr='waist', away=1, yaw=0.2)],
 # 156   3.5s [nar] And the far door bangs open onto the dark zoo.
 [S('rnh', fr='wide', alone=1, dooropen=1, yaw=-0.1)],
 # 157   1.8s [nar] Part three is next.
 [S('rnh', fr='waist', alone=1, thing=1, tz=1.5, yaw=0.1)],
 # 158   1.0s [nar] Part three.
 [S('rkidrow', fr='wide', shadow=1.3, yaw=0.2)],
 # 159   2.1s [nar] You made it out of the night house.
 [S('rnh', fr='wide', alone=1, dooropen=1, yaw=0.1)],
 # 160   3.8s [nar] But the line is still walking, and she is still counting.
 [S('rlinewalk', fr='wide', tod='night', yaw=-0.2), S('rcount', fr='waist', ppose='point', yaw=0.2)],
 # 161   1.0s [nar] Rule six.
 [S('rfence', fr='wide', yaw=0.17)],
 # 162   2.7s [nar] When she counts heads, do not answer.
 [S('rkidrow', fr='wide')],
 # 163   4.5s [nar] Behind the night house is a fence nobody ever goes past.
 [S('rfence', fr='wide', line=True, yaw=0.3), S('rfence', fr='waist')],
 # 164   4.8s [nar] A rusty sign hangs on it: African Plains, opening soon.
 [S('rfence', fr='bust'), S('rfence', fr='close', yaw=-0.2)],
 # 165   2.7s [nar] It was painted in nineteen eighty-eight.
 [S('rfence', fr='detail')],
 # 166   9.3s [nar] Behind it is an old empty enclosure, with dead grass, a dry moat, and deep claw 
 [S('rkidrow', fr='wide', row=False, pell=False, yaw=0.3), S('rclaws', fr='wide', row=False, pell=False, yaw=0.17), S('rclaws', fr='waist', row=False, pell=False, yaw=-0.3)],
 # 167   5.4s [nar] The line stands in a row along the moat, and Ms. Pell stands in front of them.
 [S('rkidrow', fr='wide', yaw=-0.3), S('rcount', fr='wide')],
 # 168   2.7s [nar] For the first time all day, she speaks.
 [S('rcount', fr='waist')],
 # 169   1.1s [nar]  'Head count.'
 [S('rcount', fr='bust')],
 # 170   1.6s [nar] She points at each kid.
 [S('rcount', fr='wide', ppose='point', yaw=0.3)],
 # 171   1.3s [nar] One, two, three.
 [S('rcount', fr='waist', ppose='point', answered=3, yaw=-0.25)],
 # 172   1.8s [nar] And each kid answers, here.
 [S('rkidrow', fr='waist', answered=5)],
 # 173   1.2s [nar] Jonah says here.
 [S('rkidrow', fr='bust', answered=6, yaw=-0.2)],
 # 174   1.3s [nar] Lily says here.
 [S('rkidrow', fr='waist', answered=9, yaw=0.4)],
 # 175   2.8s [nar] Her voice is soft, like a teacher's.
 [S('rcount', fr='bust', ppose='idle', yaw=0.3)],
 # 176   4.9s [nar] But every time a kid answers, her shadow on the wall grows taller.
 [S('rkidrow', fr='wide', grow=[0.6, 1.0], yaw=0.15), S('rclaws', fr='waist', grow=[1.0, 1.4], yaw=0.3)],
 # 177   1.3s [nar] She points at you.
 [S('rcount', fr='waist', ppose='point', prot=-0.3, yaw=0.45)],
 # 178   1.1s [nar] Twenty-two.
 [S('ryoucount', fr='bust')],
 # 179   1.2s [nar] Do not answer.
 [S('ryoucount', fr='close')],
 # 180   2.1s [nar] Do not even breathe loudly.
 [S('ryoucount', fr='waist', yaw=0.3)],
 # 181   1.1s [nar] She waits.
 [S('rcount', fr='wide', ppose='idle', yaw=-0.45)],
 # 182   4.3s [nar] Then she smiles, walks to you, and holds out her hand.
 [S('rcount', fr='waist', ppose='reach', px=0.7, pz=-1.3), S('ryoucount', fr='waist', ppose='reach', px=0.7, pz=-1.4, yaw=-0.3)],
 # 183   1.4s [nar] The glove slides off.
 [S('rpellhand', fr='wide', glove0=0, glove1=1, open0=0, open1=0)],
 # 184   2.1s [nar] There is no skin underneath.
 [S('rpellhand', fr='waist', glove0=1, glove1=1, yaw=0.3)],
 # 185   6.9s [nar] Only long grey fingers, folded up tight like an umbrella, and they are starting 
 [S('rpellhand', fr='bust', glove0=1, open0=0, open1=0.3), S('rpellhand', fr='close', glove0=1, open0=0.3, open1=0.7, yaw=-0.3), S('rpellhand', fr='detail', glove0=1, open0=0.7, open1=1, yaw=0.3)],
 # 186   1.1s [nar] Now look up.
 [S('rbeam', fr='wide', you=1)],
 # 187   4.1s [nar] Over the fence, a flashlight beam is swinging across the zoo.
 [S('rbeam', fr='wide', yaw=0.3), S('rbeam', fr='waist')],
 # 188   1.9s [nar] It comes from the big cat house.
 [S('rcatout', fr='wide')],
 # 189   1.1s [nar] Rule seven.
 [S('rcatout', fr='waist', yaw=0.3)],
 # 190   0.8s [nar] Get in.
 [S('rgate', fr='waist', gate=0.4, tod='night', yaw=0.35)],
 # 191   0.9s [nar] Fast.
 [S('rgate', fr='bust', gate=0.4, tod='night')],
 # 192   1.6s [nar] The second horn blows.
 [S('rhorn', fr='wide', tod='night', horn=1, off=7, yaw=0.2)],
 # 193   1.1s [nar] The last one.
 [S('rhorn', fr='bust', tod='night', horn=1, off=7, yaw=-0.3)],
 # 194   3.8s [nar] When it ends, every gate in the zoo locks for the night.
 [S('rzoosign', fr='wide', tod='night', yaw=0.3)],
 # 195   1.0s [nar] So you run.
 [S('rdash', fr='wide')],
 # 196   1.3s [nar] Not to the exit.
 [S('rdash', fr='waist')],
 # 197   1.3s [nar] Towards the light.
 [S('rcatout', fr='wide', you=1)],
 # 198   1.4s [nar] Past the night house.
 [S('rnh', fr='waist', alone=1, dooropen=1, yaw=0.1, hy=0.25)],
 # 199   2.8s [nar] Past the cafe with its blinds down.
 [S('rcafe', fr='wide', pre=3, line=False, run=1, yaw=0.4)],
 # 200   4.3s [nar] Past the petting barn, where the little goat lies very still.
 [S('rbarn', fr='wide', line=False, gpose='still', run=1, yaw=-0.3), S('rgoat', fr='waist', gpose='still', yaw=0.3)],
 # 201   2.8s [nar] Behind you, she is not walking any more.
 [S('rchase', fr='wide', open=0.6)],
 # 202   1.4s [nar] She is coming fast.
 [S('rchase', fr='waist')],
 # 203   1.5s [nar] On too many feet.
 [S('rchase', fr='wide', cm='drop', yaw=0.5)],
 # 204   2.1s [nar] And there is the big cat house.
 [S('rcatout', fr='waist', you=1, yaw=-0.3)],
 # 205   4.7s [nar] Ranger Walt holds the keeper's gate open, just wide enough.
 [S('rgate', fr='wide', gate=0.35, tod='night'), S('rwalt', fr='waist', wpose='reach', tod='night', yaw=-0.3)],
 # 206   3.4s [nar] Behind him, four lions are on their feet.
 [S('rlions', fr='wide', lions='stand', tod='night', yaw=0.3)],
 # 207   1.2s [nar] You squeeze through.
 [S('rgate', fr='waist', gate=0.35, you=1, tod='night', yaw=-0.2)],
 # 208   3.1s [nar] Walt slams the gate and throws the bolt.
 [S('rgate', fr='bust', slam=1, you=1, tod='night')],
 # 209   3.0s [nar] As she reaches the bars, the lions roar.
 [S('rthing', fr='wide', lions='roar', open=0.8, tpose='loom')],
 # 210   2.6s [nar] All four, so loud the windows shake.
 [S('rlions', fr='waist', lions='roar', shake=1, tod='night', yaw=-0.3)],
 # 211   1.0s [nar] She stops.
 [S('rthingout', fr='wide', open=0.6, tpose='stand')],
 # 212   2.0s [nar] She backs away from the bars.
 [S('rthingout', fr='waist', back=1, yaw=0.4)],
 # 213   3.4s [nar] For the first time all day, she looks afraid.
 [S('rthing', fr='bust', tpose='crouch', open=0.3, lions='roar', yaw=0.3)],
 # 214   3.6s [nar] Remember how every animal moved away from your class?
 [S('rgiraffes', fr='wide', tod='day', yaw=-0.4)],
 # 215   1.5s [nar] They were never scared of you.
 [S('rgoats', fr='wide', tod='day', yaw=0.4)],
 # 216   1.3s [nar] They were scared of her.
 [S('rpell', fr='waist', tod='day', yaw=-0.3)],
 # 217   2.9s [nar] She has been copying things for a long time.
 [S('rglassghost', fr='wide', yaw=-0.4)],
 # 218   2.9s [nar] A coat, a smile, a teacher's voice.
 [S('rbadge', fr='bust', tod='day', yaw=0.4)],
 # 219   3.8s [nar] In nineteen eighty-eight, Ashbury built a cage for her.
 [S('rclaws', fr='wide', row=False, pell=False, yaw=0.4)],
 # 220   1.4s [nar] She never went in.
 [S('rkidrow', fr='wide', row=False, pell=False, fence=1, yaw=-0.4)],
 # 221   3.2s [nar] There is one animal she never learned to copy.
 [S('rlions', fr='waist', lions='lie', tod='night', yaw=-0.15, hy=0.35)],
 # 222   1.9s [nar] The one with the loudest roar.
 [S('rlions', fr='wide', lions='roar', tod='night', yaw=0.12, hy=0.6)],
 # 223   1.7s [nar] She was never the chaperone.
 [S('rpellend', fr='wide', tod='night', walk=False, yaw=0.6)],
 # 224   1.5s [nar] She is the exhibit.
 [S('rthingout', fr='wide', open=0.8, yaw=-0.4)],
 # 225   1.6s [nar] Stay behind the lions.
 [S('rshoulder', fr='wide', thing=1)],
 # 226   1.3s [nar] Do not move.
 [S('rshoulder', fr='waist')],
 # 227   2.9s [nar] Ranger Walt puts a hand on your shoulder.
 [S('rshoulder', fr='bust', yaw=0.3)],
 # 228   1.4s [nar] It is shaking too.
 [S('rshoulder', fr='close', yaw=-0.2)],
 # 229   3.4s [nar]  'Every year, I get one. This year, it's you.'
 [S('rwalt', fr='bust', tod='night', wexpr='sad', yaw=-0.3)],
 # 230   3.6s [nar] Outside, the sky turns grey, and then gold.
 [S('rdawn', fr='wide')],
 # 231   6.7s [nar] When the sun comes up, the thing at the bars is only an empty grey coat on the g
 [S('rdawn', fr='waist', you=1), S('rcoat', fr='wide')],
 # 232   3.3s [nar] On the bus that morning, everybody is yawning.
 [S('rbusin', fr='wide', yawn=1, full=1, tod='dawn')],
 # 233   1.9s [nar] Nobody remembers a thing.
 [S('rbusin', fr='waist', yawn=1, full=1, tod='dawn', yaw=0.15)],
 # 234   1.4s [nar] Jonah is fine.
 [S('rbusin', fr='bust', full=1, tod='dawn', yaw=-0.15)],
 # 235   1.4s [nar] Lily is fine.
 [S('rbusback', fr='waist', full=1, tod='dawn')],
 # 236   2.1s [nar] Mrs. Hale counts the class.
 [S('rbusback', fr='wide', full=1, hale=1, tod='dawn')],
 # 237   1.0s [nar] Twenty-two.
 [S('rbusback', fr='bust', full=1, hale=1, tod='dawn', yaw=0.1)],
 # 238   4.3s [nar] Every seat is full, for the first time in thirty-eight years.
 [S('rbusin', fr='wide', full=1, tod='dawn', yaw=0.1), S('rbusmorning', fr='wide', tod='dawn')],
 # 239   4.9s [nar] Ranger Walt waves from the gate with his box of animal crackers.
 [S('rbusmorning', fr='waist', wave=1, yaw=0.3), S('rwaltgate', fr='waist', tod='dawn', bus=True)],
 # 240   1.8s [nar]  'Stay with your group, buddy.'
 [S('rwaltgate', fr='bust', tod='dawn', say=1, yaw=0.12)],
 # 241   3.4s [nar] At home, your little sister Bea runs out to meet you.
 [S('rhome', fr='wide')],
 # 242   2.7s [nar] Her class goes to Ashbury Zoo next Friday.
 [S('rhome', fr='waist', yaw=0.3)],
 # 243   2.6s [nar] Her permission slip is on the fridge.
 [S('rfridge', fr='wide')],
 # 244   6.6s [nar] And on the line for the chaperone, in neat, cold handwriting, someone has alread
 [S('rfridge', fr='waist'), S('rslip', fr='wide')],
 # 245   1.0s [nar] Ms. Pell.
 [S('rslip', fr='close')],
 # 246   2.1s [nar] Would you let your sister go on that trip?
 [S('rslip', fr='waist', yaw=0.2)],
]
