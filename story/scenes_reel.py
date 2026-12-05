# Scene table for REEL video (1080x1920): Eyeless Jack (16 beats, 0 re-shows, independent SetsR).
# Valid Pose: idle|walk|run|point|cover|recoil|kneel|sit|reach|crouch|lie|scream|raise|hold|cower|look|hug|pray|fall|sleep
# Valid Expr: calm|fear|scream|sad|angry|shock|smile|sleepy|pain|determined
# Valid CPose: stand|stalk|crawl|reach|loom|run|crouch|bend|lunge|hide|carry|sit
# Valid Move (cm): push|pull|orbit|arc|crane|drop|truck|tilt|pan|vertigo|follow|dolly|hold

SC = [
    # ---- 0 (4.47s, need=2): wake alone in the dark to quiet rustle beside bed
    [
        ('rbedroom', {'fr': 'wide', 'cm': 'orbit', 'view': 'bed', 'pose': 'sleep', 'expr': 'sleepy', 'lamp': 0, 'mood': 'dread', 'scare': 'door'}),
        ('rbedroom', {'fr': 'waist', 'cm': 'push', 'view': 'window', 'pose': 'look', 'expr': 'fear', 'winOpen': False, 'lurk': True, 'cpose': 'hide', 'mood': 'dread'}),
    ],
    # ---- 1 (11.55s, need=5): eyes adjust -> hollow empty eye sockets leaning inches above pillow
    [
        ('rbedroom', {'fr': 'bust', 'cm': 'hold', 'view': 'bed', 'pose': 'cower', 'expr': 'fear', 'tremble': 1.2, 'mood': 'terror'}),
        ('rbedroom', {'fr': 'wide', 'cm': 'vertigo', 'view': 'room', 'pose': 'sit', 'expr': 'shock', 'lurk': True, 'cpose': 'loom', 'mood': 'terror', 'scare': 'jumpscare', 'scareAt': 0.25}),
        ('rbedroom', {'fr': 'close', 'cm': 'push', 'view': 'room', 'pose': 'recoil', 'expr': 'shock', 'lurk': True, 'cpose': 'reach', 'tag': 'NO EYES', 'mood': 'terror'}),
        ('rbedroom', {'fr': 'detail', 'cm': 'drop', 'view': 'tar', 'hero': False, 'tar': True, 'lamp': 0, 'mood': 'terror'}),
        ('rbedroom', {'fr': 'waist', 'cm': 'pull', 'view': 'window', 'pose': 'cower', 'expr': 'shock', 'lurk': True, 'cpose': 'stand', 'winOpen': True, 'mood': 'terror'}),
    ],
    # ---- 2 (2.15s, need=1): Let us go back to the beginning.
    [
        ('rbedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'bed', 'pose': 'sit', 'expr': 'calm', 'lamp': 0.85, 'winOpen': False, 'mood': 'calm'}),
    ],
    # ---- 3 (12.80s, need=5): Mitch moved in with Edwin -> midnight scratching -> next night thump
    [
        ('rkitchen', {'fr': 'wide', 'cm': 'arc', 'view': 'table', 'pose': 'sit', 'expr': 'calm', 'spill': False, 'epose': 'idle', 'eexpr': 'smile', 'tag': 'EDWIN', 'mood': 'calm'}),
        ('rbedroom', {'fr': 'wide', 'cm': 'truck', 'view': 'room', 'pose': 'idle', 'expr': 'calm', 'lamp': 0.8, 'winOpen': False, 'mood': 'calm'}),
        ('rbedroom', {'fr': 'bust', 'cm': 'push', 'view': 'bed', 'pose': 'sleep', 'expr': 'fear', 'winOpen': False, 'tag': '01:00 AM', 'mood': 'dread', 'scare': 'knock'}),
        ('rbedroom', {'fr': 'wide', 'cm': 'pan', 'view': 'window', 'pose': 'sit', 'expr': 'shock', 'winOpen': True, 'lurk': True, 'cpose': 'crouch', 'mood': 'dread'}),
        ('rbedroom', {'fr': 'waist', 'cm': 'drop', 'view': 'tar', 'hero': False, 'tar': True, 'winOpen': True, 'mood': 'dread'}),
    ],
    # ---- 4 (8.34s, need=3): Edwin dropped coffee cup in terror at fresh slash across left cheek
    [
        ('rkitchen', {'fr': 'wide', 'cm': 'pull', 'view': 'spill', 'pose': 'sit', 'expr': 'shock', 'spill': True, 'epose': 'recoil', 'eexpr': 'shock', 'mood': 'dread'}),
        ('rkitchen', {'fr': 'detail', 'cm': 'drop', 'view': 'spill', 'hero': False, 'spill': True, 'epose': 'point', 'eexpr': 'shock', 'mood': 'dread'}),
        ('rkitchen', {'fr': 'close', 'cm': 'vertigo', 'view': 'mirror', 'pose': 'recoil', 'expr': 'shock', 'spill': True, 'tag': 'CHEEK GASH', 'mood': 'terror'}),
    ],
    # ---- 5 (12.01s, need=4): baffled doctor pulled back shirt, stitches & left kidney vanished
    [
        ('rhospital', {'fr': 'wide', 'cm': 'orbit', 'view': 'exam', 'pose': 'sit', 'expr': 'fear', 'dpose': 'look', 'dexpr': 'shock', 'mood': 'dread'}),
        ('rhospital', {'fr': 'bust', 'cm': 'push', 'view': 'doc', 'pose': 'cower', 'expr': 'shock', 'dpose': 'point', 'dexpr': 'sad', 'mood': 'dread'}),
        ('rhospital', {'fr': 'close', 'cm': 'push', 'view': 'scan', 'pose': 'sit', 'expr': 'shock', 'doc': False, 'tag': 'MISSING KIDNEY', 'mood': 'dread'}),
        ('rhospital', {'fr': 'waist', 'cm': 'pull', 'view': 'exam', 'pose': 'recoil', 'expr': 'fear', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'dread'}),
    ],
    # ---- 6 (11.10s, need=4): midnight back in room, woke face-to-face with tall prowler (dark -> wrong -> loom -> over)
    [
        ('rreveal', {'fr': 'wide', 'cm': 'push', 'beat': 'dark', 'mood': 'dread', 'scare': 'whisper'}),
        ('rreveal', {'fr': 'waist', 'cm': 'arc', 'beat': 'wrong', 'mood': 'dread'}),
        ('rreveal', {'fr': 'wide', 'cm': 'tilt', 'beat': 'loom', 'mood': 'terror'}),
        ('rreveal', {'fr': 'bust', 'cm': 'drop', 'beat': 'over', 'tag': 'EYELESS JACK', 'mood': 'terror'}),
    ],
    # ---- 7 (11.15s, need=4): hollow eye holes wept dark tar, grabbed camera, flashed white (sockets -> scale)
    [
        ('rreveal', {'fr': 'close', 'cm': 'push', 'beat': 'sockets', 'tag': 'BLACK TAR', 'mood': 'terror'}),
        ('rbedroom', {'fr': 'bust', 'cm': 'push', 'view': 'mantel', 'pose': 'look', 'expr': 'shock', 'lamp': 0, 'mood': 'terror'}),
        ('rbedroom', {'fr': 'close', 'cm': 'orbit', 'view': 'mantel', 'pose': 'recoil', 'expr': 'shock', 'flash': 1, 'mood': 'terror'}),
        ('rreveal', {'fr': 'wide', 'cm': 'vertigo', 'beat': 'scale', 'mood': 'terror'}),
    ],
    # ---- 8 (10.21s, need=4): creature lunged, Mitch kicked back, seized wallet, bolted into woods (lunge)
    [
        ('rreveal', {'fr': 'waist', 'cm': 'vertigo', 'beat': 'lunge', 'mood': 'terror'}),
        ('rbedroom', {'fr': 'waist', 'cm': 'drop', 'view': 'room', 'pose': 'fall', 'expr': 'scream', 'lurk': True, 'cpose': 'lunge', 'flash': 1, 'mood': 'terror', 'scare': 'drop'}),
        ('rhallway', {'fr': 'wide', 'cm': 'follow', 'angle': 'corridor', 'blood': False, 'pose': 'run', 'expr': 'fear', 'mood': 'terror'}),
        ('rwoods', {'fr': 'wide', 'cm': 'follow', 'view': 'run', 'pose': 'run', 'expr': 'fear', 'lurk': True, 'cpose': 'stalk', 'mood': 'terror'}),
    ],
    # ---- 9 (12.60s, need=5): tripping over rock -> woke in hospital -> Edwin killed back home
    [
        ('rwoods', {'fr': 'waist', 'cm': 'truck', 'view': 'trip', 'pose': 'fall', 'expr': 'pain', 'porch': 0.3, 'tag': 'WOODS FLIGHT', 'mood': 'terror'}),
        ('rwoods', {'fr': 'close', 'cm': 'drop', 'view': 'trip', 'pose': 'lie', 'expr': 'sleepy', 'lurk': True, 'cpose': 'stand', 'porch': 0.1, 'mood': 'dread'}),
        ('rhospital', {'fr': 'wide', 'cm': 'pull', 'view': 'exam', 'pose': 'lie', 'expr': 'pain', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'dread'}),
        ('rhospital', {'fr': 'waist', 'cm': 'orbit', 'view': 'doc', 'pose': 'cower', 'expr': 'shock', 'dpose': 'look', 'dexpr': 'sad', 'tag': 'EDWIN GONE', 'mood': 'terror'}),
        ('rhospital', {'fr': 'close', 'cm': 'hold', 'view': 'exam', 'pose': 'cover', 'expr': 'sad', 'dpose': 'idle', 'dexpr': 'calm', 'mood': 'terror'}),
    ],
    # ---- 10 (13.21s, need=5): returning with parents -> froze beside dark stains -> half-eaten kidney smeared in black tar (Shock #2!)
    [
        ('rwoods', {'fr': 'wide', 'cm': 'push', 'view': 'house', 'pose': 'walk', 'expr': 'sad', 'porch': 0, 'mood': 'dread'}),
        ('rhallway', {'fr': 'wide', 'cm': 'dolly', 'angle': 'corridor', 'blood': True, 'mom': True, 'pose': 'look', 'expr': 'shock', 'mood': 'terror', 'scare': 'stab'}),
        ('rhallway', {'fr': 'waist', 'cm': 'drop', 'angle': 'floor', 'blood': True, 'pose': 'cower', 'expr': 'fear', 'tag': 'EDWIN GONE', 'mood': 'terror'}),
        ('rhallway', {'fr': 'detail', 'cm': 'push', 'angle': 'floor', 'hero': False, 'blood': True, 'mood': 'terror'}),
        ('rhallway', {'fr': 'close', 'cm': 'orbit', 'angle': 'face', 'blood': True, 'pose': 'recoil', 'expr': 'scream', 'tag': 'BLACK TAR', 'mood': 'terror'}),
    ],
    # ---- 11 (16.02s, need=6): began not with fiction, blank-masked photo Nov 2009 DeviantArt
    [
        ('rarchive', {'fr': 'wide', 'cm': 'truck', 'mode': 'portrait', 'tag': 'NOV 19 2009', 'mood': 'unease'}),
        ('rarchive', {'fr': 'waist', 'cm': 'push', 'mode': 'portrait', 'hero': True, 'tag': 'DEVIANTART', 'mood': 'unease'}),
        ('rarchive', {'fr': 'bust', 'cm': 'arc', 'mode': 'portrait', 'hero': False, 'mood': 'dread'}),
        ('rbedroom', {'fr': 'wide', 'cm': 'orbit', 'view': 'room', 'hero': False, 'lurk': True, 'cpose': 'stand', 'winOpen': True, 'mood': 'dread'}),
        ('rarchive', {'fr': 'detail', 'cm': 'pull', 'mode': 'portrait', 'hero': True, 'mood': 'dread'}),
        ('rarchive', {'fr': 'close', 'cm': 'hold', 'mode': 'forum', 'hero': False, 'tag': 'ONE PHOTO', 'mood': 'dread'}),
    ],
    # ---- 12 (13.35s, need=5): posted to 4chan in 2010, Azelf5000 Feb 2012
    [
        ('rarchive', {'fr': 'wide', 'cm': 'push', 'mode': 'forum', 'tag': '4CHAN 2010', 'mood': 'unease'}),
        ('rarchive', {'fr': 'waist', 'cm': 'orbit', 'mode': 'forum', 'hero': True, 'tag': 'AZELF5000', 'mood': 'dread'}),
        ('rkitchen', {'fr': 'wide', 'cm': 'truck', 'view': 'table', 'pose': 'idle', 'expr': 'fear', 'spill': True, 'epose': 'idle', 'eexpr': 'sad', 'mood': 'dread'}),
        ('rbedroom', {'fr': 'bust', 'cm': 'tilt', 'view': 'room', 'pose': 'sit', 'expr': 'shock', 'lurk': True, 'cpose': 'crouch', 'mood': 'dread'}),
        ('rarchive', {'fr': 'bust', 'cm': 'pull', 'mode': 'forum', 'hero': False, 'mood': 'dread'}),
    ],
    # ---- 13 (14.24s, need=5): El Cucoy, organ-theft legends, Silence of the Lambs, X-Files
    [
        ('rarchive', {'fr': 'wide', 'cm': 'arc', 'mode': 'folklore', 'tag': 'EL CUCOY', 'mood': 'dread', 'scare': 'bell'}),
        ('rwoods', {'fr': 'wide', 'cm': 'orbit', 'view': 'run', 'hero': False, 'lurk': True, 'cpose': 'hide', 'porch': 0.2, 'mood': 'dread'}),
        ('rhospital', {'fr': 'waist', 'cm': 'push', 'view': 'scan', 'pose': 'lie', 'expr': 'pain', 'doc': False, 'tag': 'ORGAN THEFT', 'mood': 'dread'}),
        ('rarchive', {'fr': 'bust', 'cm': 'push', 'mode': 'folklore', 'hero': True, 'mood': 'dread'}),
        ('rarchive', {'fr': 'close', 'cm': 'pull', 'mode': 'folklore', 'hero': False, 'tag': 'TOOMS & LECTER', 'mood': 'dread'}),
    ],
    # ---- 14 (8.84s, need=3): Inspired by Eyeless Jack legend and Azelf5000's creepypasta
    [
        ('rarchive', {'fr': 'wide', 'cm': 'pull', 'mode': 'portrait', 'tag': 'STORY CREDIT', 'mood': 'unease'}),
        ('rkitchen', {'fr': 'waist', 'cm': 'arc', 'view': 'table', 'pose': 'idle', 'expr': 'sad', 'spill': False, 'epose': 'idle', 'eexpr': 'sad', 'mood': 'unease'}),
        ('rwoods', {'fr': 'wide', 'cm': 'crane', 'view': 'house', 'hero': False, 'porch': 0.8, 'mood': 'unease'}),
    ],
    # ---- 15 (3.89s, need=1): Would you open your eyes, or run?
    [
        ('rqcard', {'mood': 'dread'}),
    ],
]
