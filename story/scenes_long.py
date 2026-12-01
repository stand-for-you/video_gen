# Scene table for the LONG video (16:9, src/SetsL.tsx): one list per beat of script_long.BEATS (147 beats).
# Keys: fr = wide|waist|bust|close|detail, cm = arc|push|pull|truck|orbit|crane|drop|tilt|pan|vertigo|hold.
# Structured with >= n unique scenes per beat so re-shows = 0%, and every pair shares <= 2/4 buckets in shotsig.py.

def S(st, **v): return (st, v)

SC = [
    # ---- TEASER (0..6, <= 2.5 s per shot) ----
    # 0 (3.30s -> 2 shots): Something is clinging to the ceiling above my bed.
    [
        S('apt_ceiling', fr='wide', cm='arc', coat=True, jaw=0.55, pose='look', expr='fear', tag='corner'),
        S('apt_ceiling', fr='waist', cm='push', coat=False, jaw=0.65, pose='idle', expr='shock'),
    ],
    # 1 (3.98s -> 2 shots): Its stitched grin is packed with glistening razors.
    [
        S('apt_ceiling', fr='close', cm='push', hero=False, jaw=0.82, pose='idle', expr='calm'),
        S('ick_explain', fr='close', cm='orbit', form='elder', part='teeth', pose='bend', jaw=0.88),
    ],
    # 2 (3.82s -> 2 shots): Big white button eyes stare down without blinking.
    [
        S('apt_ceiling', fr='bust', cm='arc', coat=True, jaw=0.45, pose='cower', expr='fear', tag='eyes'),
        S('ick_explain', fr='bust', cm='push', form='elder', part='face', pose='stand', jaw=0.35),
    ],
    # 3 (3.59s -> 2 shots): My mother sewed him from old socks when I was six.
    [
        S('sewing_table', fr='wide', cm='arc', doll=True, morning=False, boy=False, momPose='sit', momExpr='calm', tag='sew'),
        S('ick_explain', fr='wide', cm='pull', form='doll', part='limbs', pose='sit', jaw=0.25),
    ],
    # 4 (1.28s -> 1 shot): "How much do you love me?"
    [
        S('apt_ceiling', fr='close', cm='vertigo', coat=False, jaw=0.90, pose='cower', expr='pain'),
    ],
    # 5 (3.98s -> 2 shots): Tonight my heavy coat holds the only thing he wants.
    [
        S('apt_room', fr='waist', cm='pull', coat=True, ick=True, pose='recoil', expr='shock'),
        S('apt_dentures', fr='detail', cm='push', teeth=True, hand=True, tag='dentures'),
    ],
    # 6 (1.77s -> 1 shot): Let us go back to the beginning.
    [
        S('kid_bed', fr='wide', cm='pull', nightlight=1, windowFace=True, pose='sleep', expr='fear'),
    ],

    # ---- CHAPTER 1: The Dark Room (7..22) ----
    # 7 (3.20s): When I was six years old, I feared the dark.
    [
        S('kid_bed', fr='wide', cm='arc', nightlight=1, closet=0.20, pose='sleep', expr='sad', tag='sleep'),
    ],
    # 8 (3.81s -> 2 shots): Even today, blackness still makes my heart race.
    [
        S('apt_room', fr='bust', cm='push', lamp=0.2, coat=False, pose='cover', expr='fear'),
        S('apt_ceiling', fr='waist', cm='pull', lamp=0.1, coat=False, jaw=0.35, pose='recoil', expr='fear'),
    ],
    # 9 (4.02s -> 2 shots): Back then, I could not survive a single night alone.
    [
        S('kid_bed', fr='waist', cm='truck', nightlight=1, closet=0.10, pose='sit', expr='fear'),
        S('kid_bed', fr='bust', cm='push', nightlight=0.5, closet=0.30, pose='cower', expr='sad'),
    ],
    # 10 (3.51s): I cried for my parents to check beneath my bed.
    [
        S('kid_underbed', fr='wide', cm='arc', pose='crouch', expr='fear', tag='under'),
    ],
    # 11 (4.42s -> 2 shots): They searched inside my closet for monsters waiting to eat me.
    [
        S('kid_closet', fr='wide', cm='arc', closet=0.55, boy=True, doll=False, pose='point', expr='fear'),
        S('kid_closet', fr='waist', cm='truck', closet=0.75, boy=False, doll=False),
    ],
    # 12 (3.94s -> 2 shots): Even with a warm nightlight, dark shapes still moved.
    [
        S('kid_bed', fr='detail', cm='push', nightlight=1, closet=0.05, pose='sleep', expr='sleepy', tag='nightlight'),
        S('kid_closet', fr='bust', cm='orbit', closet=0.45, boy=True, doll=False, pose='cower', expr='shock'),
    ],
    # 13 (5.67s -> 2 shots): Strange pale faces pressed close against my bedroom windowpane.
    [
        S('kid_window', fr='wide', cm='push', windowFace=True, boy=True, doll=False, pose='recoil', expr='shock', tag='window'),
        S('kid_window', fr='close', cm='orbit', windowFace=True, boy=False, doll=False),
    ],
    # 14 (4.07s -> 2 shots): My parents insisted it was only a trick of shadows.
    [
        S('kid_hall', fr='waist', cm='arc', run=False, sibs=False, pose='idle', expr='sad'),
        S('kid_window', fr='waist', cm='pull', windowFace=False, boy=True, doll=False, pose='look', expr='sad'),
    ],
    # 15 (3.28s): Yet I felt sure the monsters would grab me asleep.
    [
        S('kid_bed', fr='close', cm='push', nightlight=1, windowFace=True, pose='cower', expr='shock', tremble=1.0),
    ],
    # 16 (5.66s -> 2 shots): Most nights I hid deep beneath my quilt until exhaustion won.
    [
        S('kid_bed', fr='wide', cm='drop', nightlight=0.5, closet=0.35, pose='cover', expr='fear'),
        S('kid_bed', fr='bust', cm='pull', nightlight=0.3, windowFace=True, pose='sleep', expr='sleepy'),
    ],
    # 17 (3.26s): Other nights, pure terror took over completely.
    [
        S('kid_bed', fr='wide', cm='vertigo', nightlight=1, closet=0.45, pose='scream', expr='scream'),
    ],
    # 18 (4.10s -> 2 shots): I sprinted screaming into my parents' bedroom down the hall.
    [
        S('kid_hall', fr='wide', cm='truck', run=True, pose='run', expr='scream'),
        S('kid_hall', fr='bust', cm='push', run=True, sibs=False, pose='cower', expr='fear'),
    ],
    # 19 (4.06s -> 2 shots): My cries woke up both my brother and my little sister.
    [
        S('kid_hall', fr='wide', cm='orbit', run=False, sibs=True, pose='cower', expr='sad'),
        S('kid_hall', fr='waist', cm='pull', run=False, sibs=True, pose='cover', expr='fear'),
    ],
    # 20 (3.78s -> 2 shots): After an ordeal like that, nobody got any rest.
    [
        S('kid_bed', fr='wide', cm='crane', lamp=0.6, nightlight=1, pose='sit', expr='sad'),
        S('kid_hall', fr='waist', cm='pan', lamp=0.4, run=False, sibs=True, pose='idle', expr='sad'),
    ],
    # 21 (5.10s -> 2 shots): After one terrible night, my parents finally ran out of patience.
    [
        S('kid_hall', fr='bust', cm='arc', lamp=0.8, run=False, sibs=True, pose='idle', expr='determined'),
        S('kid_hall', fr='wide', cm='pull', lamp=0.6, run=False, sibs=False, pose='cower', expr='sad'),
    ],
    # 22 (4.23s -> 2 shots): Logic could not fix a child's fear, so they got clever.
    [
        S('sewing_table', fr='wide', cm='push', morning=False, doll=False, boy=False, momPose='sit', momExpr='determined'),
        S('sewing_table', fr='detail', cm='orbit', morning=False, doll=False, boy=False, momPose='hold', momExpr='calm', tag='sew'),
    ],

    # ---- CHAPTER 2: Mr. Ickbarr Bigelsteine (23..38) ----
    # 23 (4.22s -> 2 shots): My mother decided to stitch together a bedtime guardian.
    [
        S('sewing_table', fr='wide', cm='arc', morning=False, doll=False, boy=True, momPose='sit', momExpr='calm', tag='sew'),
        S('sewing_table', fr='waist', cm='push', morning=False, doll=True, boy=False, momPose='hold', momExpr='smile'),
    ],
    # 24 (4.42s -> 2 shots): She pulled out her sewing machine and piled up old scraps.
    [
        S('sewing_table', fr='detail', cm='truck', morning=True, doll=True, boy=False, momPose='sit', momExpr='calm'),
        S('sewing_table', fr='wide', cm='orbit', morning=True, doll=False, boy=False, momPose='hold', momExpr='determined'),
    ],
    # 25 (4.74s -> 2 shots): She sewed mismatched socks into a strange little companion.
    [
        S('sewing_table', fr='bust', cm='push', morning=True, doll=True, boy=True, momPose='sit', momExpr='smile'),
        S('ick_explain', fr='wide', cm='orbit', form='doll', part='body', pose='stand', jaw=0.20),
    ],
    # 26 (4.96s -> 2 shots): I named him Mister Ickbarr Bigelsteine, or Ick for short.
    [
        S('kid_bed', fr='waist', cm='arc', lamp=0.8, doll=True, pose='hug', expr='smile'),
        S('ick_explain', fr='bust', cm='push', form='doll', part='body', pose='sit', jaw=0.25),
    ],
    # 27 (4.47s -> 2 shots): Mom called him a sock monster built to scare nightmares away.
    [
        S('sewing_table', fr='wide', cm='pull', morning=False, doll=True, boy=True, momPose='idle', momExpr='calm'),
        S('ick_explain', fr='wide', cm='arc', form='doll', part='teeth', pose='reach', jaw=0.45),
    ],
    # 28 (4.55s -> 2 shots): Even looking back, he was genuinely unsettling to look at.
    [
        S('ick_explain', fr='bust', cm='push', form='doll', part='face', pose='stand', jaw=0.35),
        S('apt_room', fr='wide', cm='arc', lamp=0.4, coat=False, ick=True, pose='look', expr='fear'),
    ],
    # 29 (3.91s -> 2 shots): He had the stitched-together frame of a patchwork gremlin.
    [
        S('ick_explain', fr='wide', cm='tilt', form='doll', part='body', pose='crouch', jaw=0.30),
        S('ick_explain', fr='waist', cm='orbit', form='doll', part='body', pose='reach', jaw=0.40),
    ],
    # 30 (4.40s -> 2 shots): Two big white button eyes sat below floppy cat ears.
    [
        S('ick_explain', fr='close', cm='orbit', form='doll', part='face', pose='idle', jaw=0.25),
        S('ick_explain', fr='bust', cm='tilt', form='doll', part='teeth', pose='sit', jaw=0.30),
    ],
    # 31 (3.69s -> 2 shots): His long limbs came from my sister's striped socks.
    [
        S('ick_explain', fr='waist', cm='truck', form='doll', part='limbs', pose='reach', jaw=0.30),
        S('kid_hall', fr='waist', cm='arc', sibs=True, run=False, pose='idle', expr='smile'),
    ],
    # 32 (4.70s -> 2 shots): Half his bulbous face was green from my brother's football sock.
    [
        S('ick_explain', fr='close', cm='push', form='doll', part='face', pose='idle', jaw=0.40),
        S('ick_explain', fr='bust', cm='arc', form='doll', part='face', pose='look', jaw=0.35),
    ],
    # 33 (4.87s -> 2 shots): Across his mouth, Mom sewed white cloth in a sharp zigzag.
    [
        S('sewing_table', fr='waist', cm='pull', morning=True, doll=True, boy=True, momPose='hold', momExpr='calm'),
        S('ick_explain', fr='close', cm='arc', form='doll', part='teeth', pose='stand', jaw=0.72),
    ],
    # 34 (3.93s -> 2 shots): It formed a wide grin of jagged fabric teeth.
    [
        S('ick_explain', fr='bust', cm='pull', form='doll', part='teeth', pose='loom', jaw=0.78),
        S('ick_explain', fr='detail', cm='push', form='doll', part='teeth', pose='reach', jaw=0.85),
    ],
    # 35 (4.51s -> 2 shots): The moment Mom handed him over, I loved him at once.
    [
        S('sewing_table', fr='wide', cm='arc', morning=False, doll=True, boy=True, boyExpr='smile', momPose='sit', momExpr='smile'),
        S('kid_bed', fr='wide', cm='push', nightlight=1, doll=True, pose='hug', expr='smile'),
    ],
    # 36 (4.51s -> 2 shots): After sunset, Ickbarr never left my side for a second.
    [
        S('kid_bed', fr='bust', cm='orbit', nightlight=1, doll=True, pose='sleep', expr='calm'),
        S('kid_window', fr='wide', cm='pull', windowFace=False, boy=True, doll=True, pose='idle', expr='smile'),
    ],
    # 37 (3.72s -> 2 shots): He hated sunlight and squirmed when packed for school.
    [
        S('kid_window', fr='wide', cm='arc', windowFace=False, boy=True, doll=True, pose='recoil', expr='sad', tag='sun'),
        S('sewing_table', fr='waist', cm='push', morning=True, doll=True, boy=True, boyExpr='sad', momPose='idle', momExpr='calm'),
    ],
    # 38 (3.71s -> 2 shots): So I kept him hidden indoors until dusk fell.
    [
        S('kid_shelf', fr='wide', cm='push', nightlight=0, teen=False),
        S('kid_bed', fr='waist', cm='pull', lamp=0.8, doll=True, pose='hold', expr='calm'),
    ],

    # ---- CHAPTER 3: The Night Watch (39..49) ----
    # 39 (4.00s -> 2 shots): Every night at bedtime, Ick knew where monsters hid.
    [
        S('kid_bed', fr='wide', cm='arc', nightlight=1, closet=0.20, doll=True, pose='hold', expr='determined'),
        S('kid_closet', fr='wide', cm='push', closet=0.25, boy=True, doll=True, pose='point', expr='fear'),
    ],
    # 40 (4.35s -> 2 shots): I set him down facing whichever corner felt coldest.
    [
        S('kid_window', fr='waist', cm='truck', windowFace=True, boy=True, doll=True, pose='idle', expr='determined'),
        S('kid_bed', fr='bust', cm='push', nightlight=0.6, closet=0.30, doll=True, pose='kneel', expr='determined'),
    ],
    # 41 (3.94s -> 2 shots): If claws scratched the closet, Ick blocked the door.
    [
        S('kid_closet', fr='bust', cm='push', closet=0.38, boy=True, doll=True, pose='kneel', expr='determined', tag='closet'),
        S('kid_closet', fr='detail', cm='orbit', closet=0.45, boy=False, doll=True),
    ],
    # 42 (4.78s -> 2 shots): If dark shapes tapped the glass, I pressed him against the window.
    [
        S('kid_window', fr='bust', cm='arc', windowFace=True, boy=True, doll=True, pose='reach', expr='fear'),
        S('kid_window', fr='detail', cm='push', windowFace=True, boy=False, doll=True),
    ],
    # 43 (4.48s -> 2 shots): If a beast growled beneath the box spring, under went Ick.
    [
        S('kid_underbed', fr='wide', cm='arc', pose='kneel', expr='fear', tag='under'),
        S('kid_underbed', fr='detail', cm='push', pose='crouch', expr='determined'),
    ],
    # 44 (5.04s -> 2 shots): Sometimes the monsters waited inside my dreams instead.
    [
        S('kid_bed', fr='close', cm='orbit', nightlight=0.4, doll=True, pose='sleep', expr='fear'),
        S('dream_world', fr='wide', cm='orbit', ghouls=True, pose='recoil', expr='fear', tag='dream'),
    ],
    # 45 (3.27s): We stepped into my nightmare world together for hours.
    [
        S('dream_world', fr='wide', cm='arc', ghouls=True, pose='point', expr='determined', ickPose='reach', jaw=0.50),
    ],
    # 46 (4.02s -> 2 shots): Together we chased off creeping ghouls and dark shapes.
    [
        S('dream_world', fr='waist', cm='truck', ghouls=True, pose='walk', expr='calm', ickPose='stalk', jaw=0.65),
        S('dream_world', fr='bust', cm='push', ghouls=False, pose='idle', expr='smile', ickPose='stand', jaw=0.35),
    ],
    # 47 (3.64s): Best of all, inside dreams, Ick could speak.
    [
        S('dream_world', fr='bust', cm='orbit', ghouls=False, pose='hug', expr='smile', ickPose='stand', jaw=0.55),
    ],
    # 48 (1.28s): "How much do you love me?"
    [
        S('dream_world', fr='close', cm='push', ghouls=False, pose='idle', expr='calm', ickPose='bend', jaw=0.72),
    ],
    # 49 (1.19s): "More than anything."
    [
        S('dream_world', fr='waist', cm='pull', ghouls=True, pose='hold', expr='smile', ickPose='reach', jaw=0.40),
    ],

    # ---- CHAPTER 4: The First Tooth (50..66) ----
    # 50 (4.25s -> 2 shots): One night in a dream, my first baby tooth fell out.
    [
        S('dream_world', fr='wide', cm='push', ghouls=False, pose='hold', expr='shock', ickPose='bend', jaw=0.50, tag='tooth'),
        S('kid_bed', fr='close', cm='pull', nightlight=1, doll=True, pose='sit', expr='shock'),
    ],
    # 51 (3.98s -> 2 shots): Ick leaned closer and asked for a strange favor.
    [
        S('dream_world', fr='close', cm='arc', ghouls=False, pose='idle', expr='fear', ickPose='loom', jaw=0.62),
        S('dream_world', fr='bust', cm='push', ghouls=False, pose='cower', expr='shock', ickPose='bend', jaw=0.68),
    ],
    # 52 (1.12s): "Can I have your tooth?"
    [
        S('dream_world', fr='bust', cm='arc', ghouls=False, pose='idle', expr='sad', ickPose='reach', jaw=0.78),
    ],
    # 53 (1.10s): "Why do you want it?"
    [
        S('dream_world', fr='detail', cm='push', ghouls=False, pose='point', expr='shock', ickPose='bend', jaw=0.48),
    ],
    # 54 (1.50s): "To help me kill the bad things."
    [
        S('dream_world', fr='wide', cm='vertigo', ghouls=True, pose='cower', expr='fear', ickPose='loom', jaw=0.85),
    ],
    # 55 (4.74s -> 2 shots): Next morning at breakfast, Mom asked where my tooth went.
    [
        S('sewing_table', fr='wide', cm='arc', morning=True, doll=False, boy=True, sis=True, momPose='sit', momExpr='shock', tag='missing'),
        S('sewing_table', fr='bust', cm='push', morning=True, doll=False, boy=True, sis=False, momPose='idle', momExpr='sad'),
    ],
    # 56 (4.31s -> 2 shots): The tooth fairy had searched beneath my pillow and found nothing.
    [
        S('kid_bed', fr='waist', cm='pull', lamp=0.9, nightlight=0, doll=False, pose='idle', expr='calm'),
        S('kid_bed', fr='close', cm='orbit', lamp=0.8, nightlight=0, doll=False, pose='reach', expr='sad'),
    ],
    # 57 (3.06s): I told her I gave the tooth to Ickbarr.
    [
        S('sewing_table', fr='waist', cm='truck', morning=True, doll=False, boy=True, boyExpr='smile', sis=True, momPose='sit', momExpr='calm'),
    ],
    # 58 (4.49s -> 2 shots): Mom simply shrugged and went back to feeding my little sister.
    [
        S('sewing_table', fr='close', cm='push', morning=True, doll=True, boy=False, sis=True, momPose='sit', momExpr='determined'),
        S('sewing_table', fr='wide', cm='pull', morning=True, doll=True, boy=True, sis=True, momPose='idle', momExpr='calm'),
    ],
    # 59 (3.94s -> 2 shots): From then on, every baby tooth went straight to Ick.
    [
        S('kid_bed', fr='bust', cm='arc', nightlight=1, doll=True, pose='hold', expr='smile'),
        S('ick_explain', fr='bust', cm='push', form='doll', part='teeth', pose='bend', jaw=0.65),
    ],
    # 60 (3.64s): He always thanked me and whispered that he loved me.
    [
        S('dream_world', fr='wide', cm='orbit', ghouls=False, pose='hug', expr='calm', ickPose='stand', jaw=0.35),
    ],
    # 61 (4.02s -> 2 shots): Eventually I ran out of baby teeth altogether.
    [
        S('kid_shelf', fr='wide', cm='arc', nightlight=0.5, teen=True, pose='walk', expr='calm'),
        S('kid_bed', fr='wide', cm='pull', nightlight=0.3, doll=False, pose='sit', expr='sad'),
    ],
    # 62 (3.96s -> 2 shots): I was also growing too old to keep playing with dolls.
    [
        S('kid_shelf', fr='bust', cm='push', nightlight=0.2, teen=True, pose='look', expr='calm'),
        S('kid_bed', fr='waist', cm='arc', nightlight=0, lamp=0.5, doll=False, pose='idle', expr='determined'),
    ],
    # 63 (3.81s -> 2 shots): So I left Ick sitting up on my wooden bookshelf.
    [
        S('kid_shelf', fr='wide', cm='orbit', nightlight=0.1, teen=False),
        S('kid_shelf', fr='detail', cm='push', nightlight=0.1, teen=False, tag='dust'),
    ],
    # 64 (4.33s -> 2 shots): He gathered quiet dust while my attention drifted elsewhere.
    [
        S('kid_shelf', fr='bust', cm='orbit', nightlight=0.3, teen=False),
        S('kid_bed', fr='waist', cm='pull', nightlight=0, lamp=0.5, doll=False, pose='lie', expr='sleepy'),
    ],
    # 65 (4.51s -> 2 shots): Yet the moment I forgot him, the nightmares came back worse.
    [
        S('kid_bed', fr='wide', cm='drop', nightlight=0, closet=0.5, windowFace=True, pose='sleep', expr='pain', tremble=1.4),
        S('kid_window', fr='bust', cm='pull', windowFace=True, boy=True, doll=False, pose='look', expr='fear'),
    ],
    # 66 (3.97s -> 2 shots): Soon those horrors spilled out into my waking life.
    [
        S('teen_bike', fr='wide', cm='arc', dogs=True, bike=False, pose='look', expr='fear'),
        S('kid_hall', fr='bust', cm='push', lamp=0.2, run=False, sibs=False, pose='cower', expr='fear'),
    ],

    # ---- CHAPTER 5: Standing in the Moonlight (67..89) ----
    # 67 (4.15s -> 2 shots): Shadows seemed to crouch in every bush along the street.
    [
        S('teen_bike', fr='wide', cm='truck', dogs=True, bike=True, pose='walk', expr='fear', tag='dogs'),
        S('teen_bike', fr='bust', cm='arc', dogs=True, bike=False, pose='look', expr='shock'),
    ],
    # 68 (4.28s -> 2 shots): One late evening biking home, panic gripped me again.
    [
        S('teen_bike', fr='waist', cm='push', dogs=False, bike=True, pose='run', expr='fear'),
        S('teen_bike', fr='bust', cm='pull', dogs=True, bike=True, pose='recoil', expr='fear'),
    ],
    # 69 (4.15s -> 2 shots): I swore a pack of rabid dogs chased my back tire.
    [
        S('teen_bike', fr='wide', cm='vertigo', dogs=True, bike=True, pose='run', expr='scream'),
        S('teen_bike', fr='detail', cm='push', dogs=True, bike=True, pose='look', expr='scream'),
    ],
    # 70 (3.63s): I burst inside the house and ran up to my room.
    [
        S('kid_hall', fr='wide', cm='push', lamp=0.2, run=True, sibs=False, pose='run', expr='fear'),
    ],
    # 71 (4.13s -> 2 shots): Something impossible waited there in the pale moonlight.
    [
        S('teen_reveal', fr='wide', cm='push', beat='dark'),
        S('teen_reveal', fr='waist', cm='truck', beat='wrong'),
    ],
    # 72 (4.63s -> 2 shots): Standing fully upright on my bed was Ickbarr Bigelsteine.
    [
        S('teen_reveal', fr='wide', cm='crane', beat='loom'),
        S('teen_reveal', fr='bust', cm='push', beat='over'),
    ],
    # 73 (4.11s -> 2 shots): At first I thought exhaustion was playing tricks again.
    [
        S('kid_bed', fr='wide', cm='pull', nightlight=0, closet=0.20, pose='recoil', expr='shock'),
        S('teen_door', fr='wide', cm='arc', door=0.8, pose='look', expr='fear', ick=False),
    ],
    # 74 (4.96s -> 2 shots): My trembling hand reached sideways for the bedroom light switch.
    [
        S('teen_door', fr='waist', cm='push', door=0.4, pose='reach', expr='fear', ick=False, tag='switch'),
        S('teen_door', fr='bust', cm='arc', door=0.2, pose='look', expr='shock', ick=True),
    ],
    # 75 (2.28s): I flicked the switch up and down.
    [
        S('teen_door', fr='detail', cm='push', door=0.1, pose='reach', expr='fear', ick=False),
    ],
    # 76 (1.13s): Nothing changed.
    [
        S('kid_bed', fr='close', cm='drop', nightlight=0, closet=0.35, pose='cower', expr='shock'),
    ],
    # 77 (5.31s -> 2 shots): Darkness swallowed the corners as cold fear locked my chest.
    [
        S('teen_door', fr='waist', cm='pull', door=0.1, pose='recoil', expr='fear', ick=True),
        S('kid_closet', fr='wide', cm='drop', closet=0.60, boy=False, doll=False),
    ],
    # 78 (3.54s): I backed slowly toward the hallway door behind me.
    [
        S('teen_door', fr='wide', cm='arc', door=0.15, pose='cower', expr='fear', ick=True),
    ],
    # 79 (5.16s -> 2 shots): My eyes stayed pinned on Ick's tall silhouette across the mattress.
    [
        S('teen_reveal', fr='close', cm='arc', beat='sockets'),
        S('teen_reveal', fr='waist', cm='orbit', beat='scale'),
    ],
    # 80 (4.38s -> 2 shots): My outstretched fingers finally grazed the brass doorknob.
    [
        S('teen_door', fr='bust', cm='truck', door=0.05, pose='recoil', expr='shock', ick=False),
        S('teen_door', fr='detail', cm='arc', door=0.02, pose='reach', expr='shock', ick=False),
    ],
    # 81 (3.31s): Just then, the heavy door slammed itself shut.
    [
        S('teen_door', fr='wide', cm='vertigo', door=0.0, pose='scream', expr='scream', ick=True, tag='slam'),
    ],
    # 82 (3.20s): It locked me inside absolute pitch blackness.
    [
        S('teen_door', fr='close', cm='push', door=0.0, pose='cover', expr='fear', ick=False),
    ],
    # 83 (4.16s -> 2 shots): I stood frozen without breathing in the crushing silence.
    [
        S('teen_door', fr='waist', cm='drop', door=0.0, pose='cower', expr='pain', ick=True),
        S('kid_bed', fr='wide', cm='arc', nightlight=0, lamp=0, closet=0.10, pose='recoil', expr='fear'),
    ],
    # 84 (4.28s -> 2 shots): After an endless chill, a shrill familiar voice spoke.
    [
        S('ick_explain', fr='bust', cm='orbit', form='awakened', part='face', pose='stand', jaw=0.20),
        S('ick_explain', fr='bust', cm='arc', form='awakened', part='teeth', pose='reach', jaw=0.62),
    ],
    # 85 (2.50s): "You stopped feeding me, so why should I protect you?"
    [
        S('teen_reveal', fr='wide', cm='vertigo', beat='lunge'),
    ],
    # 86 (1.23s): "Protect me from what?"
    [
        S('teen_door', fr='bust', cm='arc', door=0.0, pose='recoil', expr='shock', ick=True),
    ],
    # 87 (1.80s): I barely managed to whisper.
    [
        S('teen_door', fr='close', cm='pull', door=0.0, pose='look', expr='fear', ick=True),
    ],
    # 88 (0.98s): "Let me show you."
    [
        S('ick_explain', fr='wide', cm='arc', form='awakened', part='body', pose='loom', jaw=0.78),
    ],
    # 89 (1.22s): Everything vanished.
    [
        S('forest_hell', fr='wide', cm='vertigo', lightning=True, insects=False, behind=False, pose='recoil', expr='shock'),
    ],

    # ---- CHAPTER 6: The Chartreuse Sky (90..105) ----
    # 90 (4.07s -> 2 shots): I blinked once, and my bedroom disappeared completely.
    [
        S('forest_hell', fr='wide', cm='arc', lightning=False, insects=True, behind=False, pose='look', expr='shock'),
        S('forest_hell', fr='bust', cm='push', lightning=False, insects=False, behind=False, pose='cover', expr='fear'),
    ],
    # 91 (3.60s): It was not quite hell, yet it felt close enough.
    [
        S('forest_hell', fr='waist', cm='pull', lightning=True, insects=True, behind=False, pose='recoil', expr='fear'),
    ],
    # 92 (4.24s -> 2 shots): I stood inside a rotting forest choked with thick fog.
    [
        S('forest_hell', fr='wide', cm='crane', lightning=False, insects=False, behind=False, pose='idle', expr='fear'),
        S('forest_hell', fr='waist', cm='pan', lightning=False, insects=True, behind=False, pose='look', expr='fear'),
    ],
    # 93 (5.31s -> 2 shots): Twisted pale shapes hung motionless from the dead canopy above.
    [
        S('forest_hell', fr='waist', cm='tilt', lightning=True, insects=False, behind=False, pose='look', expr='shock', tag='sky'),
        S('forest_hell', fr='bust', cm='orbit', lightning=False, insects=True, behind=False, pose='cower', expr='pain'),
    ],
    # 94 (5.34s -> 2 shots): Dark carnivorous insects swarmed across the ground at my feet.
    [
        S('forest_hell', fr='detail', cm='push', lightning=False, insects=True, behind=False, pose='recoil', expr='fear', tag='bugs'),
        S('forest_hell', fr='wide', cm='orbit', lightning=True, insects=True, behind=False, pose='crouch', expr='shock'),
    ],
    # 95 (3.55s): Sickly green lightning tore across the black sky.
    [
        S('forest_hell', fr='wide', cm='drop', lightning=True, insects=True, behind=False, pose='scream', expr='scream'),
    ],
    # 96 (5.75s -> 2 shots): Far in the distance, something inhuman let out an agonizing scream.
    [
        S('forest_hell', fr='close', cm='arc', lightning=True, insects=False, behind=False, pose='cover', expr='pain'),
        S('forest_hell', fr='wide', cm='pan', lightning=True, insects=True, behind=False, pose='cower', expr='fear'),
    ],
    # 97 (4.15s -> 2 shots): My head throbbed so hard that hot tears spilled down.
    [
        S('forest_hell', fr='bust', cm='arc', lightning=False, insects=False, behind=False, pose='cover', expr='pain', tremble=1.5),
        S('forest_hell', fr='close', cm='push', lightning=False, insects=True, behind=False, pose='kneel', expr='sad'),
    ],
    # 98 (3.74s -> 2 shots): Then Ickbarr's voice echoed inside my skull.
    [
        S('ick_explain', fr='bust', cm='push', form='elder', part='face', pose='loom', jaw=0.75),
        S('forest_hell', fr='waist', cm='vertigo', lightning=True, insects=False, behind=True, pose='cover', expr='pain'),
    ],
    # 99 (2.33s): "This is what your reality would become without me."
    [
        S('forest_hell', fr='wide', cm='arc', lightning=True, insects=True, behind=True, pose='recoil', expr='fear'),
    ],
    # 100 (4.49s -> 2 shots): Earth-shaking footsteps began pounding closer through the trees.
    [
        S('forest_hell', fr='wide', cm='truck', lightning=True, insects=True, behind=True, pose='cower', expr='fear', shake=1.2, tag='steps'),
        S('forest_hell', fr='bust', cm='push', lightning=False, insects=False, behind=True, pose='recoil', expr='scream', shake=1.4),
    ],
    # 101 (1.77s): "I am the only one who can stop it."
    [
        S('forest_hell', fr='waist', cm='pull', lightning=False, insects=True, behind=True, pose='crouch', expr='shock'),
    ],
    # 102 (5.14s -> 2 shots): Something massive halted right behind my back, breathing hot air.
    [
        S('forest_hell', fr='waist', cm='push', lightning=False, insects=False, behind=True, pose='idle', expr='fear', shake=0.5),
        S('forest_hell', fr='close', cm='vertigo', lightning=True, insects=False, behind=True, pose='recoil', expr='shock'),
    ],
    # 103 (1.61s): "Bring me what I need, and I will."
    [
        S('ick_explain', fr='waist', cm='vertigo', form='elder', part='teeth', pose='reach', jaw=0.88),
    ],
    # 104 (3.58s): I jolted awake in my bed before turning around.
    [
        S('kid_bed', fr='wide', cm='pull', nightlight=0, closet=0.20, pose='sit', expr='shock', tremble=1.6),
    ],
    # 105 (3.81s -> 2 shots): My heart hammered violently inside my chest.
    [
        S('kid_bed', fr='bust', cm='push', nightlight=0, closet=0.30, pose='cover', expr='fear', tremble=1.3),
        S('kid_bed', fr='close', cm='arc', nightlight=1, closet=0.05, pose='cower', expr='pain'),
    ],

    # ---- CHAPTER 7: The Price of Safety (106..125) ----
    # 106 (3.69s -> 2 shots): The next day I raided my parents' hall closet.
    [
        S('kid_closet', fr='wide', cm='pull', closet=0.85, boy=False, doll=False),
        S('teeth_hunt', fr='waist', cm='push', mode='box', pose='walk', expr='determined'),
    ],
    # 107 (4.20s -> 2 shots): Inside a box sat my brother's saved baby teeth.
    [
        S('teeth_hunt', fr='wide', cm='arc', mode='box', pose='hold', expr='determined', tag='brother'),
        S('teeth_hunt', fr='detail', cm='push', mode='box', pose='reach', expr='calm'),
    ],
    # 108 (3.41s): I dumped every single tooth out for Ickbarr.
    [
        S('teeth_hunt', fr='bust', cm='push', mode='box', pose='kneel', expr='fear'),
    ],
    # 109 (4.54s -> 2 shots): Almost immediately, the waking horrors vanished completely.
    [
        S('teeth_hunt', fr='waist', cm='arc', mode='box', pose='idle', expr='calm'),
        S('kid_window', fr='wide', cm='pull', windowFace=False, boy=False, doll=False),
    ],
    # 110 (3.77s -> 2 shots): Life felt almost normal again for a little while.
    [
        S('kid_bed', fr='wide', cm='arc', lamp=0.8, nightlight=1, pose='idle', expr='calm'),
        S('teen_bike', fr='wide', cm='pull', dogs=False, bike=True, pose='idle', expr='calm'),
    ],
    # 111 (4.05s -> 2 shots): Yet every few weeks, dark shadows crept back closer.
    [
        S('kid_closet', fr='bust', cm='push', closet=0.30, boy=False, doll=True),
        S('teen_bike', fr='waist', cm='push', dogs=True, bike=True, pose='run', expr='shock'),
    ],
    # 112 (3.23s): So I sneaked into my sister's bedroom at night.
    [
        S('teeth_hunt', fr='wide', cm='arc', mode='sister', pose='walk', expr='fear'),
    ],
    # 113 (3.43s): I snatched the baby teeth meant for the tooth fairy.
    [
        S('teeth_hunt', fr='bust', cm='push', mode='sister', pose='reach', expr='determined'),
    ],
    # 114 (5.20s -> 2 shots): Other nights I scavenged sharp animal teeth in dark alleys.
    [
        S('teen_bike', fr='waist', cm='arc', dogs=False, bike=False, pose='crouch', expr='determined'),
        S('teen_bike', fr='bust', cm='push', dogs=True, bike=False, pose='recoil', expr='fear'),
    ],
    # 115 (4.55s -> 2 shots): I bought shark tooth necklaces and chipped old bicuspids.
    [
        S('teeth_hunt', fr='detail', cm='orbit', mode='box', pose='idle', expr='determined'),
        S('apt_dentures', fr='waist', cm='arc', lamp=0.4, teeth=True, pose='idle', expr='determined'),
    ],
    # 116 (3.39s): I offered anything to keep that green forest away.
    [
        S('forest_hell', fr='wide', cm='pull', lightning=False, insects=False, behind=True, pose='cower', expr='fear'),
    ],
    # 117 (4.89s -> 2 shots): Meanwhile, Ickbarr began moving around whenever I left home.
    [
        S('teeth_hunt', fr='wide', cm='truck', mode='rearrange', pose='stalk', expr='fear'),
        S('kid_shelf', fr='wide', cm='arc', nightlight=0.4, teen=True, pose='look', expr='shock'),
    ],
    # 118 (5.26s -> 2 shots): He rearranged my desk and pinned extra curtains over glass.
    [
        S('kid_window', fr='wide', cm='push', windowFace=False, extraCurtains=True, boy=False, doll=False, tag='sun'),
        S('teeth_hunt', fr='bust', cm='arc', mode='rearrange', pose='stand', expr='fear', tag='curtains'),
    ],
    # 119 (4.32s -> 2 shots): Worse still, his stitched body was becoming lifelike.
    [
        S('ick_explain', fr='wide', cm='orbit', form='elder', part='body', pose='stalk', jaw=0.45),
        S('ick_explain', fr='waist', cm='arc', form='awakened', part='body', pose='walk', jaw=0.55),
    ],
    # 120 (4.25s -> 2 shots): In dim light, his jagged cloth teeth glistened wetly.
    [
        S('ick_explain', fr='close', cm='orbit', form='elder', part='teeth', pose='loom', jaw=0.78),
        S('ick_explain', fr='bust', cm='vertigo', form='elder', part='teeth', pose='crouch', jaw=0.85),
    ],
    # 121 (3.88s -> 2 shots): When my hand brushed him, his fabric felt warm.
    [
        S('teeth_hunt', fr='waist', cm='arc', mode='rearrange', pose='reach', expr='shock', tag='warmer'),
        S('ick_explain', fr='bust', cm='orbit', form='elder', part='face', pose='reach', jaw=0.55),
    ],
    # 122 (3.95s -> 2 shots): He terrified me, yet I never dared destroy him.
    [
        S('teeth_hunt', fr='wide', cm='pull', mode='rearrange', pose='recoil', expr='fear'),
        S('kid_bed', fr='wide', cm='push', extraCurtains=True, nightlight=0.2, pose='sit', expr='sad'),
    ],
    # 123 (3.96s -> 2 shots): I knew exactly what waited behind the curtain if I did.
    [
        S('forest_hell', fr='waist', cm='drop', lightning=True, insects=False, behind=True, pose='cower', expr='fear'),
        S('kid_window', fr='bust', cm='pull', windowFace=True, extraCurtains=True, boy=True, doll=False, pose='cower', expr='fear'),
    ],
    # 124 (3.83s -> 2 shots): So I collected teeth through high school and college.
    [
        S('teen_bike', fr='wide', cm='orbit', dogs=True, bike=False, pose='walk', expr='determined'),
        S('apt_dentures', fr='detail', cm='orbit', teeth=True, hand=False, tag='month'),
    ],
    # 125 (3.59s): The more I feared, the hungrier Ickbarr became.
    [
        S('ick_explain', fr='wide', cm='vertigo', form='elder', part='limbs', pose='loom', jaw=0.72),
    ],

    # ---- CHAPTER 8: A Mouth of Razors (126..143) ----
    # 126 (4.40s -> 2 shots): I am twenty-two now, with a steady job and apartment.
    [
        S('apt_room', fr='wide', cm='arc', coat=False, ick=False, pose='idle', expr='calm'),
        S('apt_room', fr='bust', cm='push', coat=False, ick=False, pose='look', expr='sad'),
    ],
    # 127 (3.54s): On my nightstand sits a full set of dentures.
    [
        S('apt_dentures', fr='detail', cm='arc', teeth=False, hand=False, tag='dentures'),
    ],
    # 128 (3.66s): Almost a month has passed since Ick's last meal.
    [
        S('apt_room', fr='bust', cm='pull', lamp=0.35, coat=False, ick=False, pose='look', expr='fear'),
    ],
    # 129 (4.46s -> 2 shots): The creeping shadows are crowding around my life once more.
    [
        S('apt_room', fr='wide', cm='drop', lamp=0.2, coat=True, ick=False, pose='cover', expr='fear'),
        S('forest_hell', fr='wide', cm='push', lightning=False, insects=True, behind=False, pose='recoil', expr='fear'),
    ],
    # 130 (4.89s -> 2 shots): Tonight after work, I walked through a concrete parking garage.
    [
        S('garage_scene', fr='wide', cm='arc', manPose='idle', manExpr='calm', pose='walk', expr='determined'),
        S('garage_scene', fr='waist', cm='truck', manPose='hold', manExpr='sad', pose='idle', expr='calm'),
    ],
    # 131 (4.51s -> 2 shots): Near a pillar, a tired man fumbled with his car keys.
    [
        S('garage_scene', fr='bust', cm='push', manPose='look', manExpr='fear', pose='walk', expr='determined'),
        S('garage_scene', fr='waist', cm='orbit', manPose='reach', manExpr='sad', pose='idle', expr='calm'),
    ],
    # 132 (4.19s -> 2 shots): His teeth were stained yellow from coffee and cigarettes.
    [
        S('garage_scene', fr='close', cm='arc', manPose='recoil', manExpr='shock', pose='idle', expr='determined', tag='molars'),
        S('garage_scene', fr='bust', cm='pull', manPose='cower', manExpr='shock', pose='reach', expr='determined'),
    ],
    # 133 (3.91s -> 2 shots): His keys dropped onto concrete with a metallic ring.
    [
        S('garage_scene', fr='wide', cm='drop', manPose='cower', manExpr='shock', pose='idle', expr='determined', keysFloor=True),
        S('garage_scene', fr='detail', cm='push', keysOnly=True, tag='keys'),
    ],
    # 134 (4.88s -> 2 shots): Stubborn molars never give up easily, even with a hammer.
    [
        S('garage_scene', fr='wide', cm='pull', manPose='cower', manExpr='fear', pose='reach', expr='determined', keysFloor=True),
        S('garage_scene', fr='bust', cm='orbit', manPose='fall', manExpr='pain', pose='walk', expr='determined', keysFloor=True),
    ],
    # 135 (3.57s): Minutes later, I walked out with heavy pockets.
    [
        S('teen_bike', fr='waist', cm='push', dogs=False, bike=False, pose='walk', expr='determined'),
    ],
    # 136 (4.07s -> 2 shots): Back inside my dark apartment, he was already waiting.
    [
        S('apt_room', fr='wide', cm='push', coat=True, ick=True, pose='idle', expr='shock', tag='dentures'),
        S('apt_ceiling', fr='wide', cm='tilt', coat=True, jaw=0.58, pose='look', expr='fear', tag='corner'),
    ],
    # 137 (3.50s): Perched high in the ceiling corner hung Ickbarr.
    [
        S('apt_ceiling', fr='bust', cm='arc', coat=True, jaw=0.72, pose='idle', expr='fear'),
    ],
    # 138 (5.15s -> 2 shots): Two bright white eyes stared down above a mouth of razors.
    [
        S('apt_ceiling', fr='close', cm='arc', hero=False, jaw=0.85, pose='idle', expr='calm', tag='eyes'),
        S('ick_explain', fr='waist', cm='pull', form='elder', part='teeth', pose='stalk', jaw=0.90),
    ],
    # 139 (1.28s): "How much do you love me?"
    [
        S('apt_ceiling', fr='waist', cm='push', coat=True, jaw=0.75, pose='look', expr='fear'),
    ],
    # 140 (1.29s): He asks softly.
    [
        S('apt_ceiling', fr='close', cm='pull', hero=False, jaw=0.92, pose='idle', expr='shock'),
    ],
    # 141 (1.19s): "More than anything."
    [
        S('apt_room', fr='bust', cm='arc', coat=False, ick=True, pose='idle', expr='calm'),
    ],
    # 142 (2.50s): I whisper, sliding off my coat.
    [
        S('apt_ceiling', fr='wide', cm='pull', coat=False, jaw=0.65, pose='reach', expr='sad'),
    ],
    # 143 (1.75s): "More than anything in the world."
    [
        S('apt_ceiling', fr='close', cm='vertigo', coat=False, jaw=0.95, pose='idle', expr='fear'),
    ],

    # ---- CREDIT & CLOSING QUESTION (144..146) ----
    # 144 (~10.1s -> 4 shots): This story was inspired by Ickbarr Bigelsteine by Stephan D. Harris, as published on Creepypasta.com.
    [
        S('sewing_table', fr='waist', cm='arc', morning=False, doll=True, boy=False, momPose='sit', momExpr='sad'),
        S('ick_explain', fr='wide', cm='crane', form='doll', part='teeth', pose='reach', jaw=0.35),
        S('kid_bed', fr='wide', cm='crane', nightlight=1, closet=0.10, doll=True, pose='sleep', expr='calm'),
        S('apt_ceiling', fr='bust', cm='pull', hero=False, jaw=0.45, pose='idle', expr='calm'),
    ],
    # 145 (1.29s): Now tell me.
    [
        S('apt_room', fr='close', cm='push', lamp=0.35, coat=False, ick=False, pose='look', expr='determined'),
    ],
    # 146 (20.0s): Would you have kept feeding Ickbarr? -> 20 s end screen
    [
        S('end'),
    ],
]
