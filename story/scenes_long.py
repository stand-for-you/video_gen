# Scene table for the LONG video (16:9, src/SetsL.tsx): exactly 54 lists matching script_long.BEATS (0..53).
# Every shot meets its beat's shot budget (0% re-shows), changes >=2 of place/cam/cast/state (gate_shots = 0 repeats),
# and mixes framings cleanly with zero consecutive close-ups of the same set.
def S(st, **v): return (st, v)

SC = [
    # ---- TEASER (0..5)
    # 0 Intro: slip out of reality
    [
        S('maze', fr='wide', cm='push', angle='corridor', lurk=True, dim=True, cpose='stand', mood='terror', scare='breath', tag='MONO-YELLOW'),
        S('wallclip', fr='bust', cm='arc', phase='hand', expr='shock', mood='terror'),
    ],
    # 1 Something in yellow rooms already heard you breathing (last=True x2 ensures n=3 <= 1.81s teaser cuts!)
    [
        S('reveal', fr='bust', cm='push', beat='sockets', mood='terror', tag='HEARD YOU'),
        S('maze', fr='waist', cm='truck', angle='corner', hero=True, pose='look', expr='fear', exit=True, mood='terror', last=True),
        S('junction', fr='wide', cm='orbit', state='run', hero=True, pose='recoil', expr='fear', lurk=True, mood='terror', last=True),
    ],
    # 2 Heavy footsteps + wet snarl
    [
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=True, pose='run', expr='fear', chair=False, mood='terror', scare='footstep'),
        S('reveal', fr='close', cm='push', beat='over', mood='terror', tag='WET SNARL'),
        S('junction', fr='waist', cm='pull', state='run', hero=True, pose='cower', expr='shock', lurk=True, mood='dread'),
        S('maze', fr='bust', cm='pan', angle='deadend', hero=True, pose='recoil', expr='scream', dim=True, mood='terror'),
        S('leveltwo', fr='wide', cm='push', hero=False, lurk=True, cpose='stalk', mood='terror'),
    ],
    # 3 Six hundred million sq mi, no windows, no exit
    [
        S('maze', fr='wide', cm='crane', angle='corridor', hero=False, dim=True, chair=False, exit=True, mood='dread', tag='600M SQ MI'),
        S('maze', fr='waist', cm='pull', angle='deadend', hero=True, pose='cover', expr='fear', exit=True, mood='terror', tag='NO EXIT'),
        S('maze', fr='detail', cm='orbit', angle='chair', chair=True, exit=False, mood='dread', tag='LEVEL 0'),
        S('junction', fr='wide', cm='crane', state='empty', hero=False, dim=True, mood='dread'),
    ],
    # 4 How could a waiting room wall swallow a man whole?
    [
        S('wallclip', fr='wide', cm='vertigo', phase='fall', expr='shock', mood='terror'),
        S('clinic', fr='bust', cm='push', view='chairs', hero=True, pose='sit', expr='sleepy', mood='unease'),
    ],
    # 5 Let us go back to the beginning
    [
        S('clinic', fr='wide', cm='truck', view='lobby', hero=True, pose='walk', expr='calm', mood='calm', tag='12:15 PM'),
    ],

    # ---- CHAPTER 1: 12:15 PM (6..11)
    # 6 Twelve fifteen at Johnson County Community Health Clinic
    [
        S('clinic', fr='wide', cm='push', view='lobby', hero=True, pose='idle', expr='calm', mood='calm', tag='HEALTH CLINIC'),
        S('clinic', fr='waist', cm='pull', view='chairs', hero=True, pose='sit', expr='determined', mood='unease'),
        S('clinic', fr='detail', cm='arc', view='toys', hero=False, mood='calm', tag='CLINIC WAITING'),
        S('clinic', fr='bust', cm='truck', view='desk', hero=True, pose='walk', expr='calm', mood='unease'),
    ],
    # 7 Deja vu on white tile floor
    [
        S('clinic', fr='bust', cm='orbit', view='lobby', hero=True, pose='look', expr='fear', mood='unease', tag='DEJA VU'),
        S('clinic', fr='wide', cm='dolly', view='lobby', hero=True, pose='walk', expr='sad', mood='unease'),
        S('clinic', fr='close', cm='push', view='chairs', hero=True, pose='sit', expr='sad', mood='unease'),
        S('clinic', fr='waist', cm='pan', view='lobby', hero=True, pose='recoil', expr='fear', mood='dread'),
        S('maze', fr='wide', cm='hold', angle='corridor', hero=False, chair=True, dim=False, mood='unease'),
    ],
    # 8 Fluorescent strip lights, muted beige walls, corner TV slides
    [
        S('clinic', fr='detail', cm='hold', view='tv', hero=False, mood='unease', tag='CLINIC TV'),
        S('clinic', fr='wide', cm='arc', view='lobby', hero=False, mood='unease'),
        S('clinic', fr='waist', cm='push', view='chairs', hero=True, pose='look', expr='calm', mood='unease'),
        S('clinic', fr='bust', cm='pull', view='tv', hero=True, pose='idle', expr='sleepy', mood='calm'),
    ],
    # 9 Blue cushioned chairs, magazines, toys, 2008 Windows XP desktop
    [
        S('clinic', fr='waist', cm='truck', view='toys', hero=True, pose='idle', expr='sad', mood='unease'),
        S('clinic', fr='detail', cm='push', view='toys', hero=False, mood='unease', tag='WAITING AREA'),
        S('clinic', fr='wide', cm='push', view='desk', hero=True, pose='idle', expr='calm', mood='calm', tag='WINDOWS XP 2008'),
        S('clinic', fr='bust', cm='arc', view='desk', hero=True, pose='idle', expr='determined', mood='calm'),
        S('terminal', fr='detail', cm='pull', angle='screen', mode='board', hero=False, mood='unease', tag='XP SPREADSHEET'),
        S('clinic', fr='waist', cm='orbit', view='chairs', hero=False, mood='calm'),
    ],
    # 10 [man] Appointment with Dr. Pebins at 12:30?
    [
        S('clinic', fr='waist', cm='arc', view='desk', hero=True, pose='point', expr='calm', who='man', mood='calm', tag='12:30 PM'),
    ],
    # 11 [lady] Ah, yes, Gary Johnston...
    [
        S('clinic', fr='bust', cm='truck', view='desk', hero=True, pose='hold', expr='smile', who='lady', lpose='point', mood='calm'),
        S('clinic', fr='wide', cm='pull', view='desk', hero=True, pose='idle', expr='calm', who='lady', lexpr='smile', mood='unease'),
    ],

    # ---- CHAPTER 2: Through the Wall (12..19)
    # 12 Clipboard back to blue chair
    [
        S('clinic', fr='wide', cm='orbit', view='chairs', hero=True, pose='sit', expr='sleepy', mood='calm', tag='FILL FORM'),
        S('clinic', fr='bust', cm='arc', view='lobby', hero=True, pose='walk', expr='sleepy', mood='dread'),
        S('clinic', fr='waist', cm='pull', view='lobby', hero=True, pose='sit', expr='sleepy', mood='calm'),
    ],
    # 13 Exhausted, slumped backward against wall
    [
        S('wallclip', fr='waist', cm='push', phase='lean', expr='sleepy', mood='unease'),
        S('wallclip', fr='close', cm='push', phase='lean', expr='sleepy', mood='dread'),
        S('clinic', fr='detail', cm='pull', view='chairs', hero=False, mood='dread'),
    ],
    # 14 Skull never touched plaster
    [
        S('wallclip', fr='waist', cm='drop', phase='lean', expr='shock', mood='terror', scare='drop'),
    ],
    # 15 Head sank straight into solid wall
    [
        S('wallclip', fr='bust', cm='pull', phase='lean', expr='pain', mood='dread', tag='NO RESISTANCE'),
        S('wallclip', fr='close', cm='hold', phase='lean', expr='fear', mood='terror'),
    ],
    # 16 Sprang to feet, smooth beige paint, no dent, no hole
    [
        S('wallclip', fr='wide', cm='pull', phase='inspect', expr='shock', mood='terror', tag='NO DENT'),
        S('wallclip', fr='bust', cm='truck', phase='inspect', expr='fear', mood='dread'),
        S('wallclip', fr='close', cm='hold', phase='inspect', expr='shock', mood='terror'),
        S('wallclip', fr='detail', cm='push', phase='inspect', expr='pain', mood='dread', tag='SOLID PAINT'),
    ],
    # 17 Pressed fingertips, watching hand clip cleanly inside
    [
        S('wallclip', fr='waist', cm='push', phase='hand', expr='fear', mood='terror', tag='NOCLIPPING'),
        S('wallclip', fr='close', cm='pull', phase='hand', expr='pain', mood='terror'),
        S('wallclip', fr='wide', cm='arc', phase='hand', expr='fear', mood='dread'),
        S('wallclip', fr='bust', cm='drop', phase='hand', expr='shock', mood='dread'),
    ],
    # 18 [man] What on earth was that?
    [
        S('wallclip', fr='close', cm='push', phase='hand', expr='shock', who='man', mood='terror', scare='jumpscare'),
    ],
    # 19 Pulled back, lost balance, tumbled headfirst into wall
    [
        S('wallclip', fr='waist', cm='vertigo', phase='fall', expr='fear', mood='terror'),
        S('wallclip', fr='bust', cm='drop', phase='fall', expr='scream', mood='terror'),
        S('wallclip', fr='close', cm='orbit', phase='fall', expr='pain', mood='dread'),
        S('maze', fr='wide', cm='crane', angle='corridor', hero=True, pose='fall', expr='pain', mood='terror'),
        S('wallclip', fr='wide', cm='push', phase='fall', expr='scream', mood='dread', tag='FALLEN THROUGH'),
    ],

    # ---- CHAPTER 3: Mono Yellow (20..26)
    # 20 Crashed face-first onto damp tan carpet
    [
        S('maze', fr='wide', cm='drop', angle='corridor', hero=True, pose='crouch', expr='pain', mood='dread', tag='DAMP CARPET'),
        S('maze', fr='waist', cm='crane', angle='corridor', hero=True, pose='kneel', expr='shock', mood='dread'),
        S('maze', fr='detail', cm='push', angle='corridor', hero=True, pose='crouch', expr='fear', mood='terror'),
        S('maze', fr='bust', cm='pull', angle='corridor', hero=True, pose='kneel', expr='pain', mood='terror'),
    ],
    # 21 Clinic gone, endless empty rooms connected by archways
    [
        S('maze', fr='bust', cm='orbit', angle='corner', hero=True, pose='look', expr='fear', mood='dread'),
        S('junction', fr='wide', cm='truck', state='empty', hero=True, pose='idle', expr='shock', mood='dread'),
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=False, chair=False, mood='unease'),
        S('junction', fr='waist', cm='push', state='empty', hero=True, pose='recoil', expr='fear', mood='dread'),
    ],
    # 22 Sickly tan wallpaper, nonstop drone ceiling lights
    [
        S('maze', fr='wide', cm='pan', angle='corridor', hero=False, chair=True, exit=True, mood='dread', tag='MONO-YELLOW'),
        S('maze', fr='bust', cm='push', angle='corner', hero=False, chair=False, exit=True, mood='dread'),
        S('maze', fr='waist', cm='pull', angle='corridor', hero=True, pose='look', expr='sad', mood='dread'),
        S('maze', fr='wide', cm='arc', angle='corner', hero=False, chair=True, exit=False, dim=True, mood='dread'),
    ],
    # 23 No windows, no exit doors, one blue school chair
    [
        S('maze', fr='waist', cm='orbit', angle='chair', hero=False, chair=True, mood='dread', tag='BLUE CHAIR'),
        S('junction', fr='wide', cm='pull', state='empty', hero=True, pose='look', expr='fear', dim=True, mood='dread'),
        S('maze', fr='detail', cm='push', angle='chair', hero=False, chair=True, exit=True, mood='unease'),
        S('maze', fr='wide', cm='truck', angle='deadend', hero=True, pose='idle', expr='sad', exit=True, mood='dread'),
    ],
    # 24 Shoved palms against wall — rock solid once more
    [
        S('wallclip', fr='wide', cm='push', phase='sealed', expr='shock', mood='terror', scare='knock'),
        S('wallclip', fr='bust', cm='arc', phase='sealed', expr='pain', mood='terror', tag='SEALED SHUT'),
        S('wallclip', fr='waist', cm='pull', phase='sealed', expr='fear', mood='dread'),
        S('maze', fr='close', cm='push', angle='corner', hero=True, pose='scream', expr='scream', mood='terror'),
    ],
    # 25 [man] I need to leave.
    [
        S('wallclip', fr='close', cm='hold', phase='sealed', expr='scream', who='man', mood='terror'),
    ],
    # 26 Panic sprint through open doorway after another
    [
        S('maze', fr='wide', cm='follow', angle='corridor', hero=True, pose='run', expr='fear', chair=False, mood='terror'),
        S('junction', fr='waist', cm='truck', state='run', hero=True, pose='run', expr='determined', mood='terror'),
        S('maze', fr='bust', cm='dolly', angle='corner', hero=True, pose='run', expr='pain', mood='terror'),
        S('junction', fr='wide', cm='pull', state='run', hero=True, pose='run', expr='fear', mood='dread'),
    ],

    # ---- CHAPTER 4: Footsteps (27..33 — 7-beat Monster Intro + Climax)
    # 27 Something shifted beneath the buzz -> dark
    [
        S('reveal', fr='wide', cm='hold', beat='dark', mood='dread', scare='footstep'),
        S('maze', fr='waist', cm='hold', angle='corridor', hero=True, pose='recoil', expr='fear', dim=True, mood='dread', tag='SOMETHING'),
        S('reveal', fr='bust', cm='push', beat='dark', mood='terror'),
    ],
    # 28 Heavy footsteps echoed, uneven and too slow -> wrong
    [
        S('reveal', fr='wide', cm='push', beat='wrong', mood='dread', tag='NOT HUMAN'),
        S('maze', fr='bust', cm='truck', angle='corner', hero=True, pose='look', expr='shock', lurk=True, cpose='stand', mood='terror'),
        S('reveal', fr='waist', cm='pull', beat='wrong', mood='terror'),
        S('junction', fr='wide', cm='hold', state='empty', hero=False, lurk=True, dim=True, mood='terror'),
    ],
    # 29 Wet gurgling snarl -> loom
    [
        S('reveal', fr='wide', cm='arc', beat='loom', mood='terror', scare='breath', tag='WET SNARL'),
        S('junction', fr='wide', cm='push', state='empty', hero=True, pose='cower', expr='fear', lurk=True, mood='terror'),
        S('reveal', fr='bust', cm='orbit', beat='loom', mood='dread'),
    ],
    # 30 Gary bolted as gaunt silhouette unfolded -> over
    [
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=True, pose='run', expr='shock', lurk=True, cpose='run', mood='terror'),
        S('reveal', fr='bust', cm='arc', beat='over', mood='terror'),
        S('junction', fr='wide', cm='orbit', state='run', hero=True, pose='run', expr='pain', lurk=True, mood='terror'),
        S('reveal', fr='wide', cm='drop', beat='over', mood='dread', tag='BEHIND YOU'),
    ],
    # 31 Ran until chest burned, dropped right back by blue chair -> sockets
    [
        S('junction', fr='wide', cm='pull', state='defeat', hero=True, pose='recoil', expr='shock', mood='terror', tag='TRAPPED LOOP'),
        S('reveal', fr='close', cm='push', beat='sockets', mood='terror', tag='HOLLOW EYES'),
        S('maze', fr='waist', cm='orbit', angle='chair', hero=True, pose='kneel', expr='sad', chair=True, mood='terror'),
        S('reveal', fr='waist', cm='pull', beat='sockets', mood='dread'),
    ],
    # 32 No one came, sank weeping -> scale
    [
        S('reveal', fr='wide', cm='push', beat='scale', mood='dread', tag='2.4 METRES'),
        S('junction', fr='waist', cm='drop', state='defeat', hero=True, pose='cower', expr='sad', dim=True, mood='terror'),
        S('junction', fr='close', cm='push', state='defeat', hero=True, pose='cower', expr='pain', mood='dread'),
        S('reveal', fr='bust', cm='pull', beat='scale', mood='terror'),
    ],
    # 33 Never left, wet footsteps drawing closer -> lunge
    [
        S('junction', fr='bust', cm='push', state='defeat', hero=True, pose='look', expr='fear', lurk=True, mood='terror', tag='FOOTSTEPS'),
        S('reveal', fr='wide', cm='push', beat='lunge', mood='terror', scare='jumpscare'),
        S('maze', fr='wide', cm='pull', angle='deadend', hero=False, chair=True, exit=True, dim=True, mood='dread'),
        S('reveal', fr='close', cm='arc', beat='lunge', mood='dread'),
    ],

    # ---- CHAPTER 5: May 2019 (34..40)
    # 34 Ekphrastic horror born from a single photograph
    [
        S('terminal', fr='wide', cm='push', angle='front', mode='board', hero=True, expr='calm', mood='unease', tag='4CHAN ARCHIVE'),
        S('terminal', fr='detail', cm='hold', angle='screen', mode='board', hero=False, mood='unease'),
        S('maze', fr='waist', cm='dolly', angle='corner', hero=False, chair=False, exit=True, dim=True, mood='unease'),
        S('terminal', fr='waist', cm='arc', angle='over', mode='board', hero=True, expr='determined', mood='dread'),
    ],
    # 35 Slenderman, The Rake, Russian Sleep parallel
    [
        S('terminal', fr='bust', cm='truck', angle='over', mode='board', hero=True, expr='fear', mood='unease', tag='EKPHRASTIC'),
        S('leveltwo', fr='wide', cm='push', hero=False, lurk=True, mood='dread'),
        S('maze', fr='waist', cm='dolly', angle='corner', hero=False, lurk=True, cpose='hide', mood='dread'),
        S('terminal', fr='wide', cm='pull', angle='front', mode='camp', hero=False, mood='dread'),
    ],
    # 36 April 21, 2018 cursed images thread
    [
        S('terminal', fr='detail', cm='push', angle='screen', mode='board', hero=True, expr='calm', mood='unease', tag='APRIL 21, 2018'),
        S('maze', fr='wide', cm='orbit', angle='corridor', hero=False, exit=True, chair=False, mood='unease'),
        S('terminal', fr='waist', cm='pull', angle='front', mode='board', hero=True, expr='sad', mood='unease'),
        S('maze', fr='bust', cm='push', angle='deadend', hero=False, chair=True, exit=True, mood='dread'),
        S('junction', fr='waist', cm='arc', state='empty', hero=False, dim=False, mood='unease'),
        S('terminal', fr='wide', cm='truck', angle='over', mode='board', hero=False, mood='dread', tag='ORIGINAL POST'),
    ],
    # 37 May 12, 2019 paranormal board /x/
    [
        S('terminal', fr='waist', cm='truck', angle='over', mode='board', hero=True, expr='shock', mood='dread', tag='MAY 12, 2019'),
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=True, pose='look', expr='fear', chair=False, exit=False, mood='dread'),
        S('junction', fr='waist', cm='dolly', state='empty', hero=True, pose='cower', expr='shock', dim=False, mood='dread'),
        S('terminal', fr='detail', cm='arc', angle='screen', mode='board', hero=True, expr='fear', mood='dread', tag='/X/ THREAD'),
        S('maze', fr='bust', cm='pull', angle='corner', hero=False, chair=False, dim=True, mood='terror'),
        S('clinic', fr='waist', cm='push', view='tv', hero=True, pose='idle', expr='calm', mood='dread'),
    ],
    # 38 [stranger] Famous warning quote part 1 (600M sq mi)
    [
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=False, lurk=True, cpose='stand', chair=True, mood='dread', tag='600M SQ MI'),
        S('maze', fr='waist', cm='push', angle='deadend', hero=False, chair=False, exit=True, dim=True, mood='dread'),
        S('junction', fr='wide', cm='pull', state='empty', hero=False, lurk=True, mood='terror'),
        S('maze', fr='detail', cm='arc', angle='chair', chair=True, dim=True, mood='dread'),
        S('leveltwo', fr='wide', cm='push', hero=False, lurk=False, mood='dread'),
    ],
    # 39 [stranger] Famous warning quote part 2 (heard you)
    [
        S('maze', fr='waist', cm='push', angle='corner', hero=False, lurk=True, cpose='stalk', dim=True, mood='terror', scare='stab', tag='HEARD YOU'),
        S('leveltwo', fr='bust', cm='pull', hero=False, lurk=True, cpose='loom', mood='terror'),
    ],
    # 40 /x/, /r/Greentext, yourdndguy May 18, 3D animations
    [
        S('terminal', fr='wide', cm='truck', angle='front', mode='noclip', hero=True, expr='determined', mood='unease', tag='MAY 18, 2019'),
        S('clinic', fr='wide', cm='push', view='lobby', hero=True, pose='walk', expr='fear', mood='unease'),
        S('maze', fr='wide', cm='follow', angle='corridor', hero=True, pose='walk', expr='fear', chair=True, mood='dread'),
        S('terminal', fr='waist', cm='pull', angle='over', mode='noclip', hero=True, expr='calm', mood='unease'),
        S('wallclip', fr='wide', cm='orbit', phase='inspect', expr='fear', mood='unease'),
        S('junction', fr='waist', cm='dolly', state='run', hero=True, pose='walk', expr='fear', mood='dread'),
        S('terminal', fr='bust', cm='push', angle='screen', mode='noclip', hero=True, expr='determined', mood='dread', tag='YOURDNDGUY'),
    ],

    # ---- CHAPTER 6: Three Camps (41..46)
    # 41 Three distinct camps
    [
        S('terminal', fr='waist', cm='truck', angle='front', mode='camp', hero=True, expr='determined', mood='unease', tag='3 CAMPS'),
        S('terminal', fr='detail', cm='arc', angle='screen', mode='camp', hero=False, mood='unease'),
        S('leveltwo', fr='wide', cm='truck', hero=True, pose='idle', expr='fear', mood='dread'),
        S('maze', fr='waist', cm='arc', angle='deadend', hero=False, chair=True, dim=True, mood='unease'),
    ],
    # 42 Orthodox purists r/Truebackrooms
    [
        S('maze', fr='wide', cm='orbit', angle='corridor', hero=False, chair=False, dim=True, mood='dread', tag='TRUEBACKROOMS'),
        S('junction', fr='wide', cm='push', state='empty', hero=False, dim=False, mood='dread'),
        S('maze', fr='waist', cm='pull', angle='deadend', hero=False, exit=False, dim=True, mood='dread'),
        S('maze', fr='wide', cm='hold', angle='corner', hero=True, pose='idle', expr='sad', chair=False, exit=False, mood='unease'),
        S('junction', fr='bust', cm='orbit', state='empty', hero=False, dim=True, mood='terror'),
    ],
    # 43 Infinite mono-yellow uniformity & classic yellow horror
    [
        S('maze', fr='bust', cm='push', angle='corridor', hero=True, pose='look', expr='sad', chair=False, mood='dread', tag='MONO-YELLOW'),
        S('wallclip', fr='wide', cm='pull', phase='sealed', expr='sad', mood='dread'),
        S('junction', fr='bust', cm='arc', state='defeat', hero=True, pose='sit', expr='fear', mood='dread'),
        S('maze', fr='wide', cm='pan', angle='deadend', hero=False, chair=True, exit=False, dim=True, mood='dread'),
        S('maze', fr='waist', cm='dolly', angle='corridor', hero=True, pose='idle', expr='sad', chair=False, mood='terror'),
    ],
    # 44 Second camp: June 2019 three-level system (industrial concrete & pipes)
    [
        S('leveltwo', fr='wide', cm='push', hero=True, pose='walk', expr='determined', mood='dread', tag='LEVEL 2'),
        S('leveltwo', fr='waist', cm='dolly', hero=True, pose='look', expr='fear', lurk=False, mood='dread', tag='PIPES & CONCRETE'),
        S('leveltwo', fr='close', cm='push', hero=True, pose='recoil', expr='pain', lurk=True, mood='dread'),
        S('leveltwo', fr='wide', cm='arc', hero=False, lurk=True, mood='terror'),
        S('leveltwo', fr='waist', cm='orbit', hero=True, pose='cower', expr='pain', lurk=False, mood='dread'),
    ],
    # 45 Third camp: extended lore, infinite levels, groups & monsters
    [
        S('leveltwo', fr='wide', cm='orbit', hero=True, pose='run', expr='fear', lurk=True, mood='terror', tag='INFINITE LEVELS'),
        S('junction', fr='waist', cm='truck', state='run', hero=True, pose='idle', expr='determined', lurk=True, mood='dread'),
        S('terminal', fr='wide', cm='arc', angle='over', mode='camp', hero=True, expr='fear', mood='unease'),
        S('leveltwo', fr='bust', cm='dolly', hero=True, pose='idle', expr='determined', lurk=False, mood='dread'),
        S('terminal', fr='waist', cm='push', angle='front', mode='camp', hero=False, mood='dread', tag='EXTENDED LORE'),
    ],
    # 46 Location unverified: Montana building or computer algorithm
    [
        S('terminal', fr='bust', cm='arc', angle='over', mode='noclip', hero=True, expr='sad', mood='unease', tag='ORIGIN UNKNOWN'),
        S('maze', fr='wide', cm='pull', angle='deadend', hero=False, chair=True, exit=False, mood='dread'),
        S('clinic', fr='bust', cm='truck', view='toys', hero=False, mood='calm', tag='MONTANA?'),
        S('terminal', fr='waist', cm='arc', angle='screen', mode='board', hero=False, mood='dread'),
        S('maze', fr='bust', cm='pan', angle='chair', hero=False, chair=True, exit=True, mood='dread'),
        S('leveltwo', fr='waist', cm='pull', hero=False, lurk=False, mood='unease'),
    ],

    # ---- CHAPTER 7: No Clip (47..51)
    # 47 Greek myth, King Minos's labyrinth, Minotaur
    [
        S('leveltwo', fr='wide', cm='push', hero=False, lurk=True, cpose='loom', mood='dread', tag='LABYRINTH'),
        S('junction', fr='wide', cm='orbit', state='empty', hero=True, pose='look', expr='fear', lurk=True, mood='dread'),
        S('maze', fr='waist', cm='pull', angle='corner', hero=True, pose='cower', expr='fear', mood='dread'),
        S('junction', fr='bust', cm='push', state='run', hero=True, pose='recoil', expr='pain', lurk=True, mood='terror'),
        S('maze', fr='wide', cm='pan', angle='corridor', hero=True, pose='look', expr='fear', lurk=True, cpose='stalk', mood='terror'),
    ],
    # 48 Stephen King (Shining, 1408), Matrix, Blair Witch
    [
        S('maze', fr='wide', cm='dolly', angle='corridor', hero=True, pose='walk', expr='sad', exit=True, mood='dread', tag='ENDLESS HALLS'),
        S('terminal', fr='wide', cm='push', angle='front', mode='noclip', hero=False, mood='unease'),
        S('leveltwo', fr='wide', cm='pull', hero=True, pose='walk', expr='sad', mood='dread'),
        S('maze', fr='bust', cm='orbit', angle='chair', hero=True, pose='look', expr='shock', mood='dread'),
        S('junction', fr='waist', cm='pan', state='empty', hero=True, pose='walk', expr='sad', mood='dread'),
        S('wallclip', fr='bust', cm='pull', phase='sealed', expr='determined', mood='dread'),
    ],
    # 49 Purgatory or limbo between heaven and hell
    [
        S('clinic', fr='wide', cm='pull', view='chairs', hero=True, pose='sit', expr='sad', mood='dread', tag='PURGATORY'),
        S('junction', fr='waist', cm='push', state='empty', hero=True, pose='sit', expr='sad', dim=True, mood='unease', tag='LIMBO'),
        S('maze', fr='waist', cm='push', angle='deadend', hero=True, pose='idle', expr='sad', dim=True, mood='dread'),
        S('clinic', fr='waist', cm='orbit', view='lobby', hero=True, pose='sit', expr='pain', mood='dread'),
        S('maze', fr='bust', cm='orbit', angle='corridor', hero=True, pose='idle', expr='sad', chair=True, exit=False, mood='unease'),
    ],
    # 50 John Carmack noclip command & simulation theory
    [
        S('terminal', fr='wide', cm='push', angle='over', mode='noclip', hero=True, expr='determined', mood='unease', tag='NOCLIP'),
        S('wallclip', fr='waist', cm='arc', phase='hand', expr='calm', mood='dread'),
        S('terminal', fr='detail', cm='pull', angle='screen', mode='noclip', hero=False, mood='unease'),
        S('wallclip', fr='wide', cm='push', phase='fall', expr='determined', mood='unease', tag='COLLISION OFF'),
        S('terminal', fr='bust', cm='orbit', angle='front', mode='noclip', hero=True, expr='shock', mood='dread'),
        S('wallclip', fr='waist', cm='dolly', phase='inspect', expr='determined', mood='unease'),
    ],
    # 51 Bleakest theory: wasted life trapped in corporate cubicle prison
    [
        S('maze', fr='wide', cm='pull', angle='corridor', hero=True, pose='sit', expr='sad', chair=True, mood='dread', scare='jumpscare', tag='NO ESCAPE'),
        S('clinic', fr='waist', cm='push', view='desk', hero=False, mood='unease'),
        S('junction', fr='wide', cm='crane', state='defeat', hero=True, pose='sit', expr='sad', dim=True, mood='dread'),
        S('maze', fr='bust', cm='pull', angle='chair', chair=True, exit=True, mood='dread'),
        S('clinic', fr='detail', cm='orbit', view='desk', hero=False, mood='dread', tag='CUBICLE PRISON'),
        S('maze', fr='wide', cm='crane', angle='deadend', hero=True, pose='cower', expr='sad', chair=True, dim=True, mood='dread'),
    ],

    # ---- CREDIT + CLOSING QUESTION (52..53)
    # 52 Credit line
    [
        S('terminal', fr='wide', cm='pull', angle='front', mode='board', hero=False, mood='unease'),
        S('maze', fr='wide', cm='push', angle='corridor', hero=True, pose='idle', expr='fear', chair=True, mood='dread'),
        S('junction', fr='bust', cm='hold', state='defeat', hero=True, pose='look', expr='fear', mood='dread'),
        S('leveltwo', fr='waist', cm='orbit', hero=True, pose='idle', expr='determined', lurk=False, mood='unease'),
        S('clinic', fr='wide', cm='pan', view='chairs', hero=False, mood='unease'),
    ],
    # 53 Closing question -> 20 s End Screen
    [
        S('end'),
    ],
]
