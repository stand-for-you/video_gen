# Scene table for LONG video (1920x1080): Eyeless Jack (50 beats, 0 re-shows, all 7 MonsterIntro beats in Ch3).
# Valid Pose: idle|walk|run|point|cover|recoil|kneel|sit|reach|crouch|lie|scream|raise|hold|cower|look|hug|pray|fall|sleep
# Valid Expr: calm|fear|scream|sad|angry|shock|smile|sleepy|pain|determined
# Valid CPose: stand|stalk|crawl|reach|loom|run|crouch|bend|lunge|hide|carry|sit
# Valid Move (cm): push|pull|orbit|arc|crane|drop|truck|tilt|pan|vertigo|follow|dolly|hold

SC = [
    # ---- 0 (6.73s, need=3): wake alone in the dark, faint noise beside bed
    [
        ('bedroom', {'fr': 'wide', 'cm': 'orbit', 'view': 'bed', 'pose': 'sleep', 'expr': 'sleepy', 'lamp': 0, 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'push', 'view': 'window', 'pose': 'sleep', 'expr': 'fear', 'winOpen': True, 'mood': 'dread', 'scare': 'door', 'scareAt': 0.4}),
        ('bedroom', {'fr': 'bust', 'cm': 'pull', 'view': 'room', 'pose': 'sit', 'expr': 'fear', 'lurk': False, 'tag': 'BEDSIDE SOUND', 'mood': 'dread'}),
    ],
    # ---- 1 (9.68s, need=4): strain ears through dead silence, something hunting
    [
        ('bedroom', {'fr': 'close', 'cm': 'hold', 'view': 'bed', 'pose': 'cower', 'expr': 'fear', 'tremble': 1.1, 'mood': 'dread', 'scare': 'silence'}),
        ('bedroom', {'fr': 'wide', 'cm': 'truck', 'view': 'room', 'pose': 'look', 'expr': 'fear', 'lurk': True, 'cpose': 'hide', 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'tilt', 'view': 'window', 'pose': 'look', 'expr': 'shock', 'lurk': True, 'cpose': 'crouch', 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'arc', 'view': 'tar', 'pose': 'cower', 'expr': 'fear', 'tar': True, 'tag': 'DEAD SILENCE', 'mood': 'terror'}),
    ],
    # ---- 2 (7.96s, need=4): staring upward into empty blackness of ceiling
    [
        ('bedroom', {'fr': 'wide', 'cm': 'crane', 'view': 'room', 'pose': 'sleep', 'expr': 'calm', 'lamp': 0, 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'tilt', 'view': 'bed', 'pose': 'sleep', 'expr': 'calm', 'lamp': 0, 'winOpen': False, 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'pan', 'view': 'room', 'pose': 'sleep', 'expr': 'sleepy', 'lurk': True, 'cpose': 'hide', 'mood': 'dread'}),
        ('bedroom', {'fr': 'detail', 'cm': 'push', 'view': 'tar', 'hero': False, 'tar': True, 'lamp': 0, 'mood': 'dread'}),
    ],
    # ---- 3 (13.23s, need=6): eyes adjust -> empty void inside two hollow eye sockets leaning over bed
    [
        ('bedroom', {'fr': 'wide', 'cm': 'dolly', 'view': 'room', 'pose': 'sit', 'expr': 'fear', 'lurk': True, 'cpose': 'stand', 'tar': True, 'mood': 'terror'}),
        ('bedroom', {'fr': 'waist', 'cm': 'vertigo', 'view': 'window', 'pose': 'look', 'expr': 'shock', 'lurk': True, 'cpose': 'loom', 'mood': 'terror', 'scare': 'jumpscare', 'scareAt': 0.3}),
        ('bedroom', {'fr': 'close', 'cm': 'push', 'view': 'room', 'pose': 'recoil', 'expr': 'shock', 'lurk': True, 'cpose': 'reach', 'tag': 'NO EYES', 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'orbit', 'view': 'bed', 'pose': 'cower', 'expr': 'shock', 'winOpen': True, 'tar': True, 'tremble': 1.6, 'mood': 'terror'}),
        ('bedroom', {'fr': 'detail', 'cm': 'drop', 'view': 'room', 'pose': 'recoil', 'expr': 'fear', 'lurk': True, 'cpose': 'bend', 'lamp': 0, 'mood': 'terror'}),
        ('bedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'tar', 'pose': 'sit', 'expr': 'shock', 'tar': True, 'flash': 1, 'mood': 'terror'}),
    ],
    # ---- 4 (6.72s, need=3): thick dark substance drips down featureless blue mask beneath black hoodie
    [
        ('bedroom', {'fr': 'close', 'cm': 'push', 'view': 'tar', 'hero': False, 'tar': True, 'tag': 'BLACK TAR', 'mood': 'terror'}),
        ('bedroom', {'fr': 'waist', 'cm': 'arc', 'view': 'room', 'pose': 'cower', 'expr': 'shock', 'lurk': True, 'cpose': 'stalk', 'tar': True, 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'pull', 'view': 'window', 'pose': 'look', 'expr': 'shock', 'lurk': True, 'cpose': 'stand', 'tar': True, 'mood': 'terror'}),
    ],
    # ---- 5 (2.15s, need=1): Let us go back to the beginning.
    [
        ('bedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'bed', 'pose': 'sit', 'expr': 'calm', 'lamp': 0.85, 'winOpen': False, 'mood': 'calm'}),
    ],
    # ---- 6 (8.90s, need=3): Ch1 My name is Mitch, never believed in paranormal
    [
        ('kitchen', {'fr': 'wide', 'cm': 'arc', 'view': 'table', 'pose': 'sit', 'expr': 'calm', 'spill': False, 'epose': 'idle', 'eexpr': 'calm', 'mood': 'calm'}),
        ('kitchen', {'fr': 'bust', 'cm': 'push', 'view': 'table', 'pose': 'look', 'expr': 'calm', 'spill': False, 'epose': 'sit', 'eexpr': 'calm', 'tag': 'MITCH', 'mood': 'calm'}),
        ('archive', {'fr': 'waist', 'cm': 'truck', 'mode': 'folklore', 'angle': 'front', 'hero': True, 'expr': 'calm', 'mood': 'unease'}),
    ],
    # ---- 7 (8.08s, need=3): foreclosed house, unpacked boxes at Edwin's home
    [
        ('hallway', {'fr': 'wide', 'cm': 'dolly', 'angle': 'corridor', 'blood': False, 'pose': 'idle', 'expr': 'sad', 'mood': 'calm'}),
        ('bedroom', {'fr': 'waist', 'cm': 'truck', 'view': 'room', 'pose': 'idle', 'expr': 'calm', 'lamp': 0.9, 'winOpen': False, 'tag': "EDWIN'S HOUSE", 'mood': 'calm'}),
        ('bedroom', {'fr': 'wide', 'cm': 'push', 'view': 'mantel', 'pose': 'look', 'expr': 'calm', 'lamp': 0.9, 'winOpen': False, 'mood': 'calm'}),
    ],
    # ---- 8 (9.02s, need=3): hadn't lived together for 10 years, Edwin welcomed Mitch
    [
        ('kitchen', {'fr': 'wide', 'cm': 'orbit', 'view': 'table', 'pose': 'sit', 'expr': 'calm', 'spill': False, 'epose': 'sit', 'eexpr': 'smile', 'tag': 'EDWIN', 'mood': 'calm'}),
        ('kitchen', {'fr': 'waist', 'cm': 'truck', 'view': 'table', 'pose': 'look', 'expr': 'smile', 'spill': False, 'epose': 'look', 'eexpr': 'calm', 'mood': 'calm'}),
        ('bedroom', {'fr': 'wide', 'cm': 'hold', 'view': 'bed', 'pose': 'sleep', 'expr': 'sleepy', 'lamp': 0.35, 'winOpen': False, 'mood': 'calm'}),
    ],
    # ---- 9 (9.32s, need=3): 1 AM sharp rustling noises outside wall and window
    [
        ('bedroom', {'fr': 'waist', 'cm': 'push', 'view': 'bed', 'pose': 'sleep', 'expr': 'fear', 'winOpen': False, 'tag': '01:00 AM', 'mood': 'unease', 'scare': 'knock', 'scareAt': 0.8}),
        ('bedroom', {'fr': 'wide', 'cm': 'pan', 'view': 'window', 'pose': 'look', 'expr': 'fear', 'winOpen': False, 'lurk': True, 'cpose': 'hide', 'mood': 'unease'}),
        ('woods', {'fr': 'wide', 'cm': 'pull', 'view': 'house', 'hero': False, 'porch': 1, 'lurk': True, 'cpose': 'stalk', 'mood': 'dread'}),
    ],
    # ---- 10 (8.85s, need=3): thought it was a raccoon, mentioned lightly at breakfast
    [
        ('bedroom', {'fr': 'bust', 'cm': 'pull', 'view': 'bed', 'pose': 'sleep', 'expr': 'sleepy', 'lamp': 0.1, 'winOpen': False, 'mood': 'calm'}),
        ('kitchen', {'fr': 'waist', 'cm': 'arc', 'view': 'table', 'pose': 'sit', 'expr': 'calm', 'spill': False, 'epose': 'idle', 'eexpr': 'sad', 'mood': 'calm'}),
        ('kitchen', {'fr': 'close', 'cm': 'push', 'view': 'table', 'pose': 'look', 'expr': 'calm', 'spill': False, 'epose': 'idle', 'eexpr': 'calm', 'mood': 'unease'}),
    ],
    # ---- 11 (9.24s, need=3): Ch2 window slid open + heavy thump on wooden floor
    [
        ('bedroom', {'fr': 'wide', 'cm': 'push', 'view': 'window', 'pose': 'sleep', 'expr': 'fear', 'winOpen': True, 'lamp': 0, 'mood': 'dread', 'scare': 'door'}),
        ('bedroom', {'fr': 'bust', 'cm': 'tilt', 'view': 'window', 'pose': 'look', 'expr': 'shock', 'winOpen': True, 'lamp': 0, 'lurk': False, 'mood': 'dread'}),
        ('bedroom', {'fr': 'detail', 'cm': 'drop', 'view': 'tar', 'hero': False, 'winOpen': True, 'tar': True, 'mood': 'dread'}),
    ],
    # ---- 12 (7.55s, need=3): bolted upright, scanned darkened room, nobody inside
    [
        ('bedroom', {'fr': 'waist', 'cm': 'orbit', 'view': 'bed', 'pose': 'sit', 'expr': 'shock', 'lamp': 0, 'winOpen': True, 'mood': 'dread'}),
        ('bedroom', {'fr': 'wide', 'cm': 'pan', 'view': 'room', 'pose': 'look', 'expr': 'fear', 'lamp': 0.4, 'winOpen': True, 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'truck', 'view': 'mantel', 'pose': 'look', 'expr': 'fear', 'lamp': 0.6, 'winOpen': True, 'mood': 'dread'}),
    ],
    # ---- 13 (9.01s, need=3): breakfast morning, Edwin dropped his coffee mug
    [
        ('kitchen', {'fr': 'wide', 'cm': 'pull', 'view': 'table', 'pose': 'sit', 'expr': 'shock', 'spill': True, 'epose': 'recoil', 'eexpr': 'shock', 'mood': 'dread'}),
        ('kitchen', {'fr': 'detail', 'cm': 'drop', 'view': 'spill', 'hero': False, 'spill': True, 'epose': 'recoil', 'eexpr': 'shock', 'mood': 'dread'}),
        ('kitchen', {'fr': 'close', 'cm': 'push', 'view': 'spill', 'pose': 'look', 'expr': 'shock', 'spill': True, 'epose': 'point', 'eexpr': 'shock', 'mood': 'dread'}),
    ],
    # ---- 14 (7.16s, need=3): hallway mirror showed long crimson cut across left cheek
    [
        ('kitchen', {'fr': 'wide', 'cm': 'push', 'view': 'mirror', 'pose': 'recoil', 'expr': 'shock', 'spill': True, 'mood': 'dread'}),
        ('kitchen', {'fr': 'close', 'cm': 'vertigo', 'view': 'mirror', 'pose': 'recoil', 'expr': 'shock', 'spill': True, 'tag': 'CHEEK GASH', 'mood': 'terror', 'scare': 'stab'}),
        ('kitchen', {'fr': 'waist', 'cm': 'pull', 'view': 'mirror', 'pose': 'look', 'expr': 'fear', 'spill': False, 'mood': 'dread'}),
    ],
    # ---- 15 (12.68s, need=5): hospital doctor lifted shirt, surgical stitches
    [
        ('hospital', {'fr': 'wide', 'cm': 'orbit', 'view': 'exam', 'pose': 'sit', 'expr': 'sad', 'dpose': 'idle', 'dexpr': 'calm', 'mood': 'unease'}),
        ('hospital', {'fr': 'waist', 'cm': 'push', 'view': 'doc', 'pose': 'sit', 'expr': 'fear', 'dpose': 'look', 'dexpr': 'shock', 'mood': 'dread'}),
        ('hospital', {'fr': 'bust', 'cm': 'arc', 'view': 'exam', 'pose': 'cower', 'expr': 'shock', 'dpose': 'point', 'dexpr': 'shock', 'mood': 'dread'}),
        ('hospital', {'fr': 'detail', 'cm': 'pull', 'view': 'monitor', 'pose': 'sit', 'expr': 'fear', 'doc': True, 'dpose': 'look', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'close', 'cm': 'push', 'view': 'scan', 'pose': 'sit', 'expr': 'shock', 'doc': False, 'mood': 'dread'}),
    ],
    # ---- 16 (5.18s, need=2): [oldman] "You somehow lost your left kidney last night, Mitch..."
    [
        ('hospital', {'fr': 'bust', 'cm': 'push', 'view': 'doc', 'who': 'oldman', 'pose': 'sit', 'expr': 'shock', 'dpose': 'look', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'waist', 'cm': 'pull', 'view': 'scan', 'who': 'oldman', 'pose': 'cower', 'expr': 'shock', 'dpose': 'idle', 'dexpr': 'sad', 'tag': 'MISSING KIDNEY', 'mood': 'dread'}),
    ],
    # ---- 17 (4.82s, need=2): [man] "How could anyone open a window..."
    [
        ('hospital', {'fr': 'bust', 'cm': 'orbit', 'view': 'exam', 'who': 'man', 'pose': 'recoil', 'expr': 'fear', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'waist', 'cm': 'truck', 'view': 'monitor', 'who': 'man', 'pose': 'look', 'expr': 'shock', 'dpose': 'look', 'dexpr': 'calm', 'mood': 'dread'}),
    ],
    # ---- 18 (8.25s, need=3): nothing felt safe back at Edwin's that evening
    [
        ('hallway', {'fr': 'wide', 'cm': 'dolly', 'angle': 'corridor', 'blood': False, 'pose': 'idle', 'expr': 'fear', 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'arc', 'view': 'room', 'pose': 'idle', 'expr': 'fear', 'lamp': 0.25, 'winOpen': True, 'mood': 'dread', 'scare': 'whisper'}),
        ('bedroom', {'fr': 'bust', 'cm': 'pull', 'view': 'mantel', 'pose': 'look', 'expr': 'fear', 'lamp': 0.25, 'winOpen': False, 'mood': 'dread'}),
    ],
    # ---- 19 (6.21s, need=2): Ch3 wet chill pulled me out of sleep (MonsterIntro beat 1: dark)
    [
        ('bedroom', {'fr': 'wide', 'cm': 'hold', 'view': 'bed', 'pose': 'sleep', 'expr': 'fear', 'lamp': 0, 'winOpen': True, 'tar': True, 'mood': 'dread'}),
        ('reveal', {'fr': 'wide', 'cm': 'push', 'beat': 'dark', 'mood': 'dread'}),
    ],
    # ---- 20 (9.84s, need=4): Something in black hoodie beside window, tilts head (beat 2: wrong)
    [
        ('bedroom', {'fr': 'wide', 'cm': 'pan', 'view': 'window', 'pose': 'sit', 'expr': 'fear', 'lurk': True, 'cpose': 'hide', 'winOpen': True, 'mood': 'dread'}),
        ('reveal', {'fr': 'waist', 'cm': 'push', 'beat': 'wrong', 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'orbit', 'view': 'room', 'pose': 'cower', 'expr': 'shock', 'lurk': True, 'cpose': 'bend', 'winOpen': True, 'mood': 'terror'}),
        ('bedroom', {'fr': 'close', 'cm': 'push', 'view': 'window', 'pose': 'look', 'expr': 'shock', 'lurk': True, 'cpose': 'stand', 'winOpen': True, 'mood': 'terror'}),
    ],
    # ---- 21 (8.12s, need=3): rose smoothly above foot of bed, silhouette blocks moonlight (beat 3: loom)
    [
        ('reveal', {'fr': 'wide', 'cm': 'tilt', 'beat': 'loom', 'mood': 'terror'}),
        ('bedroom', {'fr': 'wide', 'cm': 'crane', 'view': 'room', 'pose': 'cower', 'expr': 'shock', 'lurk': True, 'cpose': 'loom', 'lamp': 0, 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'push', 'view': 'bed', 'pose': 'cower', 'expr': 'shock', 'tar': True, 'tremble': 1.5, 'mood': 'terror'}),
    ],
    # ---- 22 (11.26s, need=4): masked face bent down inches from mine, no nose/mouth (beat 4: over)
    [
        ('reveal', {'fr': 'bust', 'cm': 'drop', 'beat': 'over', 'tag': 'EYELESS JACK', 'mood': 'terror'}),
        ('bedroom', {'fr': 'close', 'cm': 'hold', 'view': 'bed', 'pose': 'cower', 'expr': 'scream', 'tremble': 1.8, 'winOpen': True, 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'tilt', 'view': 'window', 'hero': False, 'lurk': True, 'cpose': 'bend', 'tar': True, 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'pull', 'view': 'room', 'pose': 'recoil', 'expr': 'shock', 'lurk': True, 'cpose': 'reach', 'tar': True, 'mood': 'terror'}),
    ],
    # ---- 23 (8.31s, need=3): thick black fluid welled inside hollow eye holes (beat 5: sockets)
    [
        ('reveal', {'fr': 'close', 'cm': 'push', 'beat': 'sockets', 'tag': 'BLACK TAR', 'mood': 'terror'}),
        ('bedroom', {'fr': 'close', 'cm': 'drop', 'view': 'tar', 'pose': 'cower', 'expr': 'shock', 'tar': True, 'tag': 'BLACK TAR', 'mood': 'terror'}),
        ('bedroom', {'fr': 'waist', 'cm': 'pull', 'view': 'tar', 'pose': 'recoil', 'expr': 'shock', 'tar': True, 'lamp': 0, 'mood': 'terror'}),
    ],
    # ---- 24 (10.84s, need=4): fingers brushed camera on mantel, white glare flash (beat 6: scale)
    [
        ('bedroom', {'fr': 'detail', 'cm': 'push', 'view': 'mantel', 'pose': 'look', 'expr': 'fear', 'lamp': 0, 'mood': 'dread'}),
        ('bedroom', {'fr': 'close', 'cm': 'orbit', 'view': 'mantel', 'pose': 'recoil', 'expr': 'shock', 'flash': 1, 'mood': 'terror'}),
        ('reveal', {'fr': 'wide', 'cm': 'vertigo', 'beat': 'scale', 'mood': 'terror'}),
        ('bedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'room', 'pose': 'recoil', 'expr': 'shock', 'lurk': True, 'cpose': 'stand', 'flash': 1, 'mood': 'terror'}),
    ],
    # ---- 25 (10.81s, need=4): creature lunged forward with claws, kicked its mask (beat 7: lunge + Shock #3!)
    [
        ('reveal', {'fr': 'waist', 'cm': 'vertigo', 'beat': 'lunge', 'tag': 'CLAWS', 'mood': 'terror'}),
        ('bedroom', {'fr': 'waist', 'cm': 'drop', 'view': 'room', 'pose': 'fall', 'expr': 'scream', 'lurk': True, 'cpose': 'lunge', 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'arc', 'view': 'room', 'pose': 'recoil', 'expr': 'angry', 'lurk': True, 'cpose': 'lunge', 'flash': 1, 'mood': 'terror', 'scare': 'scream', 'scareAt': 0.2}),
        ('bedroom', {'fr': 'wide', 'cm': 'truck', 'view': 'room', 'pose': 'run', 'expr': 'fear', 'winOpen': True, 'tar': True, 'mood': 'terror'}),
    ],
    # ---- 26 (8.19s, need=3): snatched wallet off dresser and sprinted into freezing woods
    [
        ('bedroom', {'fr': 'waist', 'cm': 'pan', 'view': 'mantel', 'pose': 'reach', 'expr': 'fear', 'lamp': 0.3, 'mood': 'terror'}),
        ('hallway', {'fr': 'wide', 'cm': 'follow', 'angle': 'corridor', 'blood': False, 'pose': 'run', 'expr': 'fear', 'mood': 'terror'}),
        ('woods', {'fr': 'wide', 'cm': 'follow', 'view': 'run', 'pose': 'run', 'expr': 'fear', 'lurk': True, 'cpose': 'stalk', 'mood': 'terror'}),
    ],
    # ---- 27 (10.49s, need=4): running between pine trunks, foot caught root, blacked out
    [
        ('woods', {'fr': 'waist', 'cm': 'follow', 'view': 'run', 'pose': 'run', 'expr': 'shock', 'lurk': False, 'porch': 1, 'mood': 'terror'}),
        ('woods', {'fr': 'wide', 'cm': 'truck', 'view': 'trip', 'pose': 'fall', 'expr': 'pain', 'porch': 0.4, 'tag': 'WOODS FLIGHT', 'mood': 'terror'}),
        ('woods', {'fr': 'bust', 'cm': 'drop', 'view': 'trip', 'pose': 'crouch', 'expr': 'pain', 'porch': 0.2, 'mood': 'dread'}),
        ('woods', {'fr': 'close', 'cm': 'tilt', 'view': 'trip', 'pose': 'lie', 'expr': 'sleepy', 'lurk': True, 'cpose': 'stand', 'porch': 0.2, 'mood': 'dread'}),
    ],
    # ---- 28 (10.15s, need=4): woke again in hospital bed, doctor warned parents coming
    [
        ('hospital', {'fr': 'wide', 'cm': 'pull', 'view': 'exam', 'pose': 'lie', 'expr': 'pain', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'waist', 'cm': 'orbit', 'view': 'exam', 'pose': 'sit', 'expr': 'sad', 'dpose': 'look', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'close', 'cm': 'push', 'view': 'doc', 'pose': 'sit', 'expr': 'fear', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'dread'}),
        ('hospital', {'fr': 'waist', 'cm': 'pull', 'view': 'monitor', 'pose': 'sit', 'expr': 'sad', 'dpose': 'idle', 'dexpr': 'calm', 'mood': 'dread'}),
    ],
    # ---- 29 (5.49s, need=2): [oldman] "Your brother Edwin was attacked... did not survive."
    [
        ('hospital', {'fr': 'waist', 'cm': 'push', 'view': 'doc', 'who': 'oldman', 'pose': 'cower', 'expr': 'shock', 'dpose': 'look', 'dexpr': 'sad', 'tag': 'EDWIN GONE', 'mood': 'terror'}),
        ('hospital', {'fr': 'close', 'cm': 'hold', 'view': 'exam', 'who': 'oldman', 'pose': 'cover', 'expr': 'sad', 'dpose': 'idle', 'dexpr': 'sad', 'mood': 'terror'}),
    ],
    # ---- 30 (8.75s, need=3): Ch4 parents drove back to Edwin's silent house for bags/camera
    [
        ('woods', {'fr': 'wide', 'cm': 'push', 'view': 'house', 'hero': True, 'pose': 'walk', 'expr': 'sad', 'porch': 0, 'mood': 'dread'}),
        ('hallway', {'fr': 'wide', 'cm': 'dolly', 'angle': 'corridor', 'blood': False, 'mom': True, 'pose': 'walk', 'expr': 'sad', 'mood': 'dread'}),
        ('bedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'mantel', 'pose': 'idle', 'expr': 'sad', 'lamp': 0.5, 'winOpen': True, 'mood': 'dread'}),
    ],
    # ---- 31 (10.25s, need=4): upstairs hallway, dark glistening trails on floorboards
    [
        ('hallway', {'fr': 'wide', 'cm': 'push', 'angle': 'corridor', 'blood': True, 'pose': 'look', 'expr': 'shock', 'mood': 'terror', 'scare': 'footstep'}),
        ('hallway', {'fr': 'waist', 'cm': 'drop', 'angle': 'floor', 'blood': True, 'pose': 'cower', 'expr': 'fear', 'tag': 'EDWIN GONE', 'mood': 'terror'}),
        ('hallway', {'fr': 'detail', 'cm': 'push', 'angle': 'floor', 'hero': False, 'blood': True, 'mood': 'terror'}),
        ('hallway', {'fr': 'bust', 'cm': 'orbit', 'angle': 'corridor', 'blood': True, 'mom': True, 'pose': 'recoil', 'expr': 'sad', 'mood': 'terror'}),
    ],
    # ---- 32 (13.68s, need=5): picked up small dark-stained wrapper beside bedroom door
    [
        ('hallway', {'fr': 'waist', 'cm': 'drop', 'angle': 'corridor', 'blood': True, 'pose': 'crouch', 'expr': 'shock', 'mood': 'terror'}),
        ('hallway', {'fr': 'close', 'cm': 'push', 'angle': 'face', 'blood': True, 'pose': 'hold', 'expr': 'fear', 'mood': 'terror'}),
        ('hallway', {'fr': 'detail', 'cm': 'pull', 'angle': 'floor', 'blood': True, 'pose': 'kneel', 'expr': 'shock', 'tag': 'STAINED WRAPPER', 'mood': 'terror'}),
        ('hallway', {'fr': 'bust', 'cm': 'truck', 'angle': 'corridor', 'blood': True, 'pose': 'walk', 'expr': 'fear', 'mood': 'terror'}),
        ('woods', {'fr': 'waist', 'cm': 'follow', 'view': 'house', 'pose': 'run', 'expr': 'fear', 'porch': 0.2, 'mood': 'terror'}),
    ],
    # ---- 33 (10.65s, need=4): behind locked car door realized half-eaten kidney in black tar
    [
        ('woods', {'fr': 'bust', 'cm': 'orbit', 'view': 'house', 'pose': 'cower', 'expr': 'scream', 'porch': 0, 'mood': 'terror'}),
        ('hallway', {'fr': 'close', 'cm': 'drop', 'angle': 'floor', 'hero': False, 'blood': True, 'tag': 'BLACK TAR', 'mood': 'terror'}),
        ('bedroom', {'fr': 'bust', 'cm': 'push', 'view': 'tar', 'hero': False, 'tar': True, 'winOpen': True, 'mood': 'terror'}),
        ('woods', {'fr': 'close', 'cm': 'pull', 'view': 'house', 'pose': 'cover', 'expr': 'shock', 'porch': 0.1, 'mood': 'terror'}),
    ],
    # ---- 34 (10.40s, need=4): Ch5 long before story circulated, began with chilling photograph
    [
        ('archive', {'fr': 'wide', 'cm': 'orbit', 'mode': 'portrait', 'angle': 'front', 'hero': True, 'expr': 'determined', 'tag': 'DARK ORIGIN', 'mood': 'unease'}),
        ('archive', {'fr': 'waist', 'cm': 'push', 'mode': 'portrait', 'angle': 'over', 'hero': True, 'expr': 'calm', 'mood': 'unease'}),
        ('archive', {'fr': 'bust', 'cm': 'pull', 'mode': 'portrait', 'angle': 'front', 'hero': True, 'expr': 'fear', 'tag': 'ONE PHOTO', 'mood': 'unease'}),
        ('archive', {'fr': 'close', 'cm': 'vertigo', 'mode': 'portrait', 'angle': 'screen', 'hero': True, 'expr': 'shock', 'mood': 'dread'}),
    ],
    # ---- 35 (14.55s, need=5): organ-hunting entity in dark blue mask, ekphrastic story (Shock #4!)
    [
        ('archive', {'fr': 'wide', 'cm': 'crane', 'mode': 'portrait', 'angle': 'front', 'hero': True, 'expr': 'fear', 'tag': 'CREEPYPASTA', 'mood': 'dread'}),
        ('bedroom', {'fr': 'wide', 'cm': 'vertigo', 'view': 'room', 'pose': 'sleep', 'expr': 'fear', 'lurk': True, 'cpose': 'stalk', 'winOpen': True, 'mood': 'terror', 'scare': 'hit', 'scareAt': 0.3}),
        ('archive', {'fr': 'detail', 'cm': 'orbit', 'mode': 'portrait', 'angle': 'screen', 'hero': True, 'expr': 'shock', 'tag': 'BLUE MASK', 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'orbit', 'view': 'window', 'hero': False, 'lurk': True, 'cpose': 'stand', 'winOpen': True, 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'truck', 'mode': 'forum', 'angle': 'front', 'mood': 'dread'}),
    ],
    # ---- 36 (14.54s, need=5): DeviantArt creators Pirate-Cashoo & nickteezy408 Nov 19 2009
    [
        ('archive', {'fr': 'wide', 'cm': 'pan', 'mode': 'portrait', 'angle': 'over', 'hero': True, 'expr': 'determined', 'tag': 'NOV 19 2009', 'mood': 'unease'}),
        ('archive', {'fr': 'waist', 'cm': 'truck', 'mode': 'portrait', 'angle': 'front', 'hero': False, 'mood': 'unease'}),
        ('archive', {'fr': 'detail', 'cm': 'push', 'mode': 'portrait', 'angle': 'screen', 'hero': True, 'expr': 'calm', 'mood': 'unease'}),
        ('archive', {'fr': 'bust', 'cm': 'orbit', 'mode': 'portrait', 'angle': 'over', 'hero': False, 'tag': 'DEVIANTART', 'mood': 'unease'}),
        ('archive', {'fr': 'close', 'cm': 'pull', 'mode': 'portrait', 'angle': 'screen', 'hero': False, 'mood': 'dread'}),
    ],
    # ---- 37 (13.33s, need=5): June 7 2010 Arnon posted on 4chan /v/ nightmare fuel
    [
        ('archive', {'fr': 'wide', 'cm': 'truck', 'mode': 'forum', 'angle': 'front', 'tag': 'JUNE 7 2010', 'mood': 'unease'}),
        ('archive', {'fr': 'waist', 'cm': 'tilt', 'mode': 'forum', 'angle': 'over', 'hero': True, 'expr': 'determined', 'mood': 'unease'}),
        ('archive', {'fr': 'close', 'cm': 'push', 'mode': 'forum', 'angle': 'screen', 'tag': '4CHAN /V/', 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'pull', 'mode': 'forum', 'angle': 'front', 'hero': False, 'mood': 'dread'}),
        ('archive', {'fr': 'detail', 'cm': 'arc', 'mode': 'forum', 'angle': 'screen', 'mood': 'dread'}),
    ],
    # ---- 38 (14.27s, need=5): Feb 25 2012 Azelf5000 attached first-person Mitch & Edwin story
    [
        ('archive', {'fr': 'waist', 'cm': 'crane', 'mode': 'forum', 'angle': 'over', 'hero': True, 'expr': 'shock', 'tag': 'FEB 25 2012', 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'arc', 'mode': 'forum', 'angle': 'front', 'hero': True, 'expr': 'fear', 'tag': 'AZELF5000', 'mood': 'dread'}),
        ('kitchen', {'fr': 'waist', 'cm': 'push', 'view': 'table', 'pose': 'idle', 'expr': 'fear', 'spill': True, 'epose': 'idle', 'eexpr': 'fear', 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'orbit', 'view': 'room', 'pose': 'sit', 'expr': 'shock', 'lurk': True, 'cpose': 'crouch', 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'pull', 'mode': 'forum', 'angle': 'screen', 'hero': True, 'expr': 'calm', 'mood': 'dread'}),
    ],
    # ---- 39 (11.98s, need=4): March 2012 Mrcreepypasta brought tale to YouTube
    [
        ('archive', {'fr': 'wide', 'cm': 'orbit', 'mode': 'folklore', 'angle': 'front', 'tag': 'MARCH 2012', 'mood': 'dread', 'scare': 'drop'}),
        ('archive', {'fr': 'waist', 'cm': 'drop', 'mode': 'folklore', 'angle': 'over', 'hero': True, 'expr': 'fear', 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'pull', 'mode': 'forum', 'angle': 'over', 'tag': 'MRCREEPYPASTA', 'mood': 'dread'}),
        ('bedroom', {'fr': 'wide', 'cm': 'tilt', 'view': 'window', 'hero': False, 'lurk': True, 'cpose': 'reach', 'winOpen': True, 'mood': 'dread'}),
    ],
    # ---- 40 (13.79s, need=5): years later Azelf5000 voluntarily deleted post after Jeff the Killer
    [
        ('archive', {'fr': 'wide', 'cm': 'orbit', 'mode': 'forum', 'angle': 'front', 'hero': True, 'expr': 'sad', 'tag': 'DELETED POST', 'mood': 'unease'}),
        ('archive', {'fr': 'detail', 'cm': 'drop', 'mode': 'forum', 'angle': 'over', 'hero': False, 'mood': 'unease'}),
        ('archive', {'fr': 'bust', 'cm': 'truck', 'mode': 'portrait', 'angle': 'front', 'hero': True, 'expr': 'sad', 'mood': 'dread'}),
        ('woods', {'fr': 'wide', 'cm': 'pull', 'view': 'run', 'hero': False, 'lurk': True, 'cpose': 'stand', 'porch': 0, 'mood': 'dread'}),
        ('archive', {'fr': 'close', 'cm': 'hold', 'mode': 'portrait', 'angle': 'over', 'tag': 'STILL REMEMBERED', 'mood': 'dread'}),
    ],
    # ---- 41 (10.97s, need=4): Ch6 Hooded prowlers echo European folklore & El Cucoy
    [
        ('archive', {'fr': 'wide', 'cm': 'push', 'mode': 'folklore', 'angle': 'over', 'tag': 'EL CUCOY', 'mood': 'dread'}),
        ('woods', {'fr': 'wide', 'cm': 'orbit', 'view': 'run', 'hero': False, 'lurk': True, 'cpose': 'hide', 'porch': 0.3, 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'arc', 'mode': 'folklore', 'angle': 'front', 'hero': False, 'tag': 'FOLKLORE', 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'push', 'view': 'window', 'hero': False, 'lurk': True, 'cpose': 'hide', 'winOpen': False, 'mood': 'dread'}),
    ],
    # ---- 42 (9.82s, need=4): Francisco Goya painted El Coco peering over sleepers
    [
        ('archive', {'fr': 'bust', 'cm': 'push', 'mode': 'folklore', 'angle': 'screen', 'tag': 'GOYA EL COCO', 'mood': 'dread'}),
        ('bedroom', {'fr': 'wide', 'cm': 'crane', 'view': 'bed', 'pose': 'sleep', 'expr': 'sleepy', 'lurk': True, 'cpose': 'loom', 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'truck', 'mode': 'folklore', 'angle': 'screen', 'hero': False, 'mood': 'dread'}),
        ('bedroom', {'fr': 'waist', 'cm': 'tilt', 'view': 'bed', 'pose': 'sleep', 'expr': 'fear', 'lurk': True, 'cpose': 'bend', 'mood': 'dread'}),
    ],
    # ---- 43 (13.27s, need=5): stitched incisions & black-market organ theft urban legends
    [
        ('hospital', {'fr': 'wide', 'cm': 'truck', 'view': 'scan', 'pose': 'lie', 'expr': 'pain', 'doc': False, 'tag': 'ORGAN THEFT', 'mood': 'dread', 'scare': 'bell'}),
        ('hospital', {'fr': 'waist', 'cm': 'push', 'view': 'exam', 'pose': 'lie', 'expr': 'shock', 'dpose': 'point', 'dexpr': 'calm', 'mood': 'dread'}),
        ('hospital', {'fr': 'close', 'cm': 'drop', 'view': 'monitor', 'hero': False, 'doc': False, 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'arc', 'mode': 'folklore', 'angle': 'front', 'hero': True, 'expr': 'shock', 'mood': 'dread'}),
        ('hospital', {'fr': 'bust', 'cm': 'pull', 'view': 'scan', 'hero': False, 'doc': True, 'dpose': 'look', 'dexpr': 'sad', 'mood': 'dread'}),
    ],
    # ---- 44 (13.94s, need=5): cannibalistic appetite recalls Hannibal Lecter & X-Files Tooms
    [
        ('archive', {'fr': 'wide', 'cm': 'arc', 'mode': 'folklore', 'angle': 'over', 'hero': False, 'tag': 'TOOMS & LECTER', 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'push', 'mode': 'folklore', 'angle': 'screen', 'hero': True, 'expr': 'fear', 'mood': 'dread'}),
        ('kitchen', {'fr': 'wide', 'cm': 'truck', 'view': 'table', 'hero': False, 'spill': True, 'epose': 'idle', 'eexpr': 'calm', 'mood': 'dread'}),
        ('hallway', {'fr': 'waist', 'cm': 'push', 'angle': 'floor', 'pose': 'cower', 'expr': 'shock', 'blood': True, 'mood': 'dread'}),
        ('archive', {'fr': 'detail', 'cm': 'pull', 'mode': 'folklore', 'angle': 'front', 'hero': False, 'mood': 'dread'}),
    ],
    # ---- 45 (11.55s, need=4): Jack & surgical skill linked to Jack the Ripper
    [
        ('hospital', {'fr': 'wide', 'cm': 'pull', 'view': 'doc', 'hero': False, 'doc': True, 'dpose': 'hold', 'dexpr': 'angry', 'tag': 'WHITECHAPEL 1888', 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'push', 'mode': 'folklore', 'angle': 'over', 'hero': True, 'expr': 'sad', 'tag': 'JACK THE RIPPER', 'mood': 'dread'}),
        ('hallway', {'fr': 'wide', 'cm': 'orbit', 'angle': 'corridor', 'hero': False, 'blood': True, 'mood': 'dread'}),
        ('hospital', {'fr': 'bust', 'cm': 'orbit', 'view': 'doc', 'hero': False, 'doc': True, 'dpose': 'look', 'dexpr': 'calm', 'mood': 'dread'}),
    ],
    # ---- 46 (12.38s, need=5): Court of Owls debuted after 2009, shaped only later fan art
    [
        ('archive', {'fr': 'wide', 'cm': 'push', 'mode': 'portrait', 'angle': 'front', 'hero': True, 'expr': 'determined', 'mood': 'unease'}),
        ('archive', {'fr': 'bust', 'cm': 'arc', 'mode': 'portrait', 'angle': 'screen', 'tag': 'NOT COURT OF OWLS', 'mood': 'unease'}),
        ('archive', {'fr': 'waist', 'cm': 'pull', 'mode': 'forum', 'angle': 'over', 'hero': False, 'tag': 'AFTER 2009', 'mood': 'unease'}),
        ('bedroom', {'fr': 'waist', 'cm': 'push', 'view': 'mantel', 'hero': False, 'lamp': 0.5, 'tar': True, 'mood': 'dread'}),
        ('archive', {'fr': 'detail', 'cm': 'orbit', 'mode': 'folklore', 'angle': 'over', 'hero': False, 'mood': 'unease'}),
    ],
    # ---- 47 (12.58s, need=5): sloping shoulders & hollow sockets trace to Jack Skellington & grey aliens
    [
        ('woods', {'fr': 'wide', 'cm': 'crane', 'view': 'house', 'hero': False, 'lurk': True, 'cpose': 'stand', 'porch': 0.5, 'mood': 'dread'}),
        ('archive', {'fr': 'bust', 'cm': 'orbit', 'mode': 'portrait', 'angle': 'front', 'hero': False, 'tag': 'SHAPING THE MASK', 'mood': 'dread'}),
        ('bedroom', {'fr': 'bust', 'cm': 'tilt', 'view': 'room', 'hero': False, 'lurk': True, 'cpose': 'loom', 'lamp': 0, 'mood': 'dread'}),
        ('woods', {'fr': 'waist', 'cm': 'pull', 'view': 'run', 'hero': False, 'lurk': True, 'cpose': 'stalk', 'porch': 0.1, 'mood': 'dread'}),
        ('archive', {'fr': 'waist', 'cm': 'drop', 'mode': 'portrait', 'angle': 'screen', 'hero': True, 'expr': 'calm', 'mood': 'dread'}),
    ],
    # ---- 48 (18.90s, need=7): Ch7 credit line (Azelf5000 & Pirate-Cashoo/nickteezy408)
    [
        ('archive', {'fr': 'wide', 'cm': 'orbit', 'mode': 'portrait', 'angle': 'front', 'tag': 'STORY CREDIT', 'mood': 'unease'}),
        ('bedroom', {'fr': 'wide', 'cm': 'pull', 'view': 'bed', 'pose': 'idle', 'expr': 'calm', 'lamp': 0.7, 'winOpen': False, 'mood': 'unease'}),
        ('kitchen', {'fr': 'wide', 'cm': 'arc', 'view': 'table', 'pose': 'idle', 'expr': 'sad', 'spill': False, 'epose': 'idle', 'eexpr': 'sad', 'mood': 'unease'}),
        ('hospital', {'fr': 'wide', 'cm': 'push', 'view': 'exam', 'pose': 'idle', 'expr': 'sad', 'doc': False, 'mood': 'unease'}),
        ('hallway', {'fr': 'waist', 'cm': 'dolly', 'angle': 'corridor', 'blood': False, 'mom': True, 'pose': 'idle', 'expr': 'sad', 'mood': 'unease'}),
        ('woods', {'fr': 'wide', 'cm': 'crane', 'view': 'house', 'hero': False, 'lurk': False, 'porch': 0.8, 'mood': 'unease'}),
        ('bedroom', {'fr': 'bust', 'cm': 'push', 'view': 'window', 'hero': False, 'winOpen': True, 'lamp': 0.15, 'mood': 'dread'}),
    ],
    # ---- 49 (end screen 20s): Would you open your eyes, or run?
    [
        ('end', {'mood': 'dread'}),
    ],
]
