# Scene table for the REEL (9:16 vertical, src/SetsR.tsx): one list per beat of script_reel.BEATS (39 beats).
# Every beat has >= as many unique scenes as shots so re-shows = 0%, and every pair of shots agrees on <= 2/4 buckets.

def S(st, **v): return (st, v)

SC = [
    # ---- TEASER (0..3, <= 2.5 s per shot) ----
    # 0 (3.69s -> 2 shots): Something is clinging to my ceiling corner right now.
    [
        S('rapt_ceiling', fr='wide', cm='arc', coat=True, pose='look', expr='fear', tag='eyes'),
        S('rapt_ceiling', fr='bust', cm='push', coat=False, pose='idle', expr='shock'),
    ],
    # 1 (4.18s -> 2 shots): Big white button eyes stare down without blinking.
    [
        S('rapt_ceiling', fr='close', cm='push', hero=False, pose='idle', expr='calm'),
        S('rick_explain', fr='bust', cm='orbit', form='elder', part='face', pose='reach', jaw=0.72),
    ],
    # 2 (4.34s -> 2 shots): Its stitched grin is packed with glistening razors.
    [
        S('rapt_ceiling', fr='close', cm='arc', hero=False, pose='cower', expr='fear', tag='teeth'),
        S('rick_explain', fr='close', cm='push', form='elder', part='face', pose='loom', jaw=0.88),
    ],
    # 3 (2.13s -> 1 shot): Let us go back to the beginning.
    [
        S('rkid_bed', fr='wide', cm='pull', windowFace=True, doll=False, pose='sleep', expr='fear'),
    ],

    # ---- STORY BODY (4..36) ----
    # 4 (10.29s -> 4 shots): At six, the dark terrified me, so my mother sewed a strange sock monster at her machine: Mister Ickbarr Bigelsteine.
    [
        S('rkid_bed', fr='bust', cm='push', windowFace=True, doll=False, pose='cover', expr='fear', tag='sleep'),
        S('rkid_bed', fr='wide', cm='drop', windowFace=False, doll=False, pose='scream', expr='scream'),
        S('rsewing', fr='wide', cm='arc', morning=False, boy=False, tag='sew'),
        S('rick_explain', fr='wide', cm='orbit', form='doll', part='body', pose='sit', jaw=0.25),
    ],
    # 5 (4.84s -> 2 shots): He had floppy cat ears and black-and-white striped sock limbs.
    [
        S('rick_explain', fr='bust', cm='truck', form='doll', part='limbs', pose='stand', jaw=0.2),
        S('rick_explain', fr='waist', cm='pull', form='doll', part='limbs', pose='reach', jaw=0.35),
    ],
    # 6 (4.14s -> 2 shots): Half his bulbous face was green football sock.
    [
        S('rick_explain', fr='close', cm='push', form='doll', part='face', pose='bend', jaw=0.45),
        S('rsewing', fr='bust', cm='arc', morning=False, boy=True, tag='sew'),
    ],
    # 7 (5.66s -> 2 shots): Across his mouth sat zigzag white cloth shaped like sharp teeth.
    [
        S('rick_explain', fr='waist', cm='arc', form='doll', part='teeth', pose='reach', jaw=0.65),
        S('rick_explain', fr='close', cm='vertigo', form='doll', part='face', pose='loom', jaw=0.82),
    ],
    # 8 (4.32s -> 2 shots): I loved him instantly, though he hated sunlight.
    [
        S('rkid_bed', fr='waist', cm='arc', windowFace=False, doll=True, pose='hug', expr='smile'),
        S('rsewing', fr='wide', cm='pull', morning=True, boy=True),
    ],
    # 9 (5.20s -> 2 shots): Every night I propped Ick near the closet, window, or bed.
    [
        S('rkid_guard', fr='wide', cm='push', spot='closet', tag='guard'),
        S('rkid_guard', fr='waist', cm='truck', spot='window', tag='guard'),
    ],
    # 10 (2.33s -> 1 shot): Inside dreams, he spoke.
    [
        S('rdream', fr='wide', cm='orbit', pose='idle', expr='calm', jaw=0.35),
    ],
    # 11 (1.76s -> 1 shot): How much do you love me?
    [
        S('rdream', fr='close', cm='push', pose='look', expr='calm', jaw=0.72),
    ],
    # 12 (1.55s -> 1 shot): More than anything.
    [
        S('rkid_bed', fr='close', cm='pull', windowFace=False, doll=True, pose='hold', expr='smile'),
    ],
    # 13 (6.33s -> 2 shots): When I lost my first baby tooth, Ick asked for it to kill bad things.
    [
        S('rdream', fr='bust', cm='push', pose='reach', expr='shock', jaw=0.58, tag='tooth'),
        S('rdream', fr='wide', cm='vertigo', pose='cower', expr='fear', jaw=0.85),
    ],
    # 14 (3.91s -> 1 shot): Every baby tooth I lost went straight to Ick.
    [
        S('rsewing', fr='waist', cm='push', morning=True, boy=False),
    ],
    # 15 (5.20s -> 2 shots): Soon I ran out of teeth and left him dusty on my shelf.
    [
        S('rkid_guard', fr='wide', cm='arc', spot='shelf', teen=True, pose='walk', expr='calm'),
        S('rkid_guard', fr='detail', cm='push', spot='shelf', teen=False, pose='idle', tag='dust'),
    ],
    # 16 (3.76s -> 1 shot): That was when the nightmares spilled into real life.
    [
        S('rkid_bed', fr='wide', cm='push', windowFace=True, doll=False, pose='cower', expr='pain'),
    ],
    # 17 (6.35s -> 2 shots): One night after running from shadows in the street, I stepped inside my room.
    [
        S('rteen_street', fr='wide', cm='truck', dogs=True, bike=True, pose='run', expr='fear', tag='dogs'),
        S('rteen_reveal', fr='wide', cm='push', beat='dark'),
    ],
    # 18 (4.84s -> 2 shots): Standing upright on my bed in the moonlight was Ickbarr.
    [
        S('rteen_reveal', fr='waist', cm='truck', beat='wrong'),
        S('rteen_reveal', fr='wide', cm='crane', beat='loom'),
    ],
    # 19 (2.46s -> 1 shot): The light switch would not work.
    [
        S('rteen_door', fr='detail', cm='push', pose='reach', expr='fear'),
    ],
    # 20 (4.47s -> 2 shots): My bedroom door slammed itself shut in the pitch dark.
    [
        S('rteen_door', fr='wide', cm='vertigo', tag='slam'),
        S('rteen_reveal', fr='bust', cm='push', beat='over'),
    ],
    # 21 (6.56s -> 2 shots): Then his shrill voice whispered: you stopped feeding me, why should I protect you?
    [
        S('rteen_reveal', fr='close', cm='arc', beat='sockets'),
        S('rteen_reveal', fr='wide', cm='crane', beat='scale'),
    ],
    # 22 (1.31s -> 1 shot): Let me show you.
    [
        S('rteen_reveal', fr='wide', cm='vertigo', beat='lunge'),
    ],
    # 23 (5.77s -> 2 shots): My room vanished into a nightmare forest under sickly green lightning.
    [
        S('rforest_hell', fr='wide', cm='arc', lightning=True, behind=False, tag='sky'),
        S('rforest_hell', fr='bust', cm='push', lightning=True, behind=False, shake=0.5),
    ],
    # 24 (3.73s -> 1 shot): Twisted pale shapes hung from dead branches.
    [
        S('rforest_hell', fr='waist', cm='crane', lightning=False, behind=False),
    ],
    # 25 (6.09s -> 2 shots): Insects swarmed the earth, while heavy footsteps rushed behind my back.
    [
        S('rforest_hell', fr='detail', cm='push', lightning=False, behind=False, tag='bugs'),
        S('rforest_hell', fr='wide', cm='truck', lightning=False, behind=True, shake=1.1, tag='steps'),
    ],
    # 26 (4.45s -> 2 shots): Bring me what I need, he hissed, and I woke up shaking.
    [
        S('rforest_hell', fr='close', cm='vertigo', lightning=True, behind=True, shake=1.3),
        S('rkid_bed', fr='waist', cm='pull', windowFace=False, doll=False, pose='sit', expr='shock'),
    ],
    # 27 (4.29s -> 2 shots): That day I fed him my brother's saved baby teeth.
    [
        S('rteeth_hunt', fr='wide', cm='arc', mode='box', pose='hold', expr='determined', tag='brother'),
        S('rteeth_hunt', fr='detail', cm='push', mode='box', pose='reach', expr='calm'),
    ],
    # 28 (4.33s -> 2 shots): Later I raided my sister's pillow and dark alleys.
    [
        S('rteeth_hunt', fr='bust', cm='pull', mode='box', pose='kneel', expr='fear'),
        S('rteen_street', fr='waist', cm='push', dogs=False, bike=False, pose='crouch', expr='determined'),
    ],
    # 29 (4.27s -> 2 shots): Each month Ick grew warmer while his teeth glistened.
    [
        S('rteeth_hunt', fr='wide', cm='truck', mode='rearrange', pose='stalk', expr='fear', tag='warmer'),
        S('rick_explain', fr='close', cm='arc', form='elder', part='face', pose='bend', jaw=0.88),
    ],
    # 30 (4.67s -> 2 shots): I fed him through high school and college as my fears grew.
    [
        S('rteeth_hunt', fr='bust', cm='push', mode='rearrange', pose='cower', expr='shock'),
        S('rick_explain', fr='wide', cm='orbit', form='elder', part='limbs', pose='stalk', jaw=0.65),
    ],
    # 31 (4.67s -> 2 shots): At twenty-two, I own an apartment and wear dentures.
    [
        S('rapt_room', fr='wide', cm='arc', coat=False, tag='dentures'),
        S('rapt_room', fr='detail', cm='push', coat=False),
    ],
    # 32 (7.44s -> 3 shots): Tonight in a dim garage, a man dropped his car keys, and my coat pocket grew heavy.
    [
        S('rgarage', fr='wide', cm='arc'),
        S('rgarage', fr='detail', cm='push', keysOnly=True, tag='keys'),
        S('rapt_room', fr='bust', cm='push', coat=True, pose='look', expr='shock'),
    ],
    # 33 (6.56s -> 2 shots): Waiting in my ceiling corner were two white eyes and a mouth of razors.
    [
        S('rapt_ceiling', fr='wide', cm='tilt', coat=True, pose='look', expr='fear', tag='corner'),
        S('rapt_ceiling', fr='close', cm='arc', hero=False, pose='idle', expr='calm', tag='teeth'),
    ],
    # 34 (1.76s -> 1 shot): How much do you love me?
    [
        S('rapt_ceiling', fr='bust', cm='pull', hero=False, jaw=0.92, pose='cower', expr='pain'),
    ],
    # 35 (1.73s -> 1 shot): I slipped off my coat.
    [
        S('rapt_ceiling', fr='waist', cm='pull', coat=False, pose='idle', expr='sad'),
    ],
    # 36 (2.66s -> 1 shot): More than anything in the world.
    [
        S('rapt_ceiling', fr='close', cm='vertigo', coat=False, pose='reach', expr='fear'),
    ],

    # ---- CREDIT & CLOSING QUESTION (37..38) ----
    # 37 (7.09s -> 3 shots): Inspired by Ickbarr Bigelsteine by Stephan D. Harris, on Creepypasta.com.
    [
        S('rsewing', fr='wide', cm='pull', morning=False, boy=False),
        S('rick_explain', fr='wide', cm='pull', form='doll', part='teeth', pose='reach', jaw=0.5),
        S('rapt_ceiling', fr='wide', cm='push', hero=True, coat=False, pose='cower', expr='sad', tag='corner'),
    ],
    # 38 (3.39s -> 1 card): Would you have kept feeding Ickbarr?
    [
        S('rqcard'),
    ],
]
