# Scene table for the REEL (9:16, src/SetsR.tsx): 20 lists matching script_reel.BEATS (0..19).
# Meets per-beat shot counts (0% re-shows), >=2 buckets changed per repeat (0 repeats), and faces above captions.
def S(st, **v): return (st, v)

SC = [
    # ---- TEASER (0..2)
    # 0 Slip out of reality -> creepy opening frame!
    [
        S('rmaze', fr='wide', cm='push', angle='corridor', lurk=True, dim=True, cpose='stand', mood='terror', scare='breath', tag='MONO-YELLOW'),
        S('rreveal', fr='bust', cm='arc', beat='sockets', mood='terror', tag='HEARD YOU'),
    ],
    # 1 Something already heard you breathing, wet footsteps closer
    [
        S('rmaze', fr='waist', cm='truck', angle='corner', hero=True, pose='look', expr='fear', exit=True, mood='terror'),
        S('rwallclip', fr='bust', cm='push', phase='hand', expr='shock', mood='terror', tag='NO CLIP'),
        S('rmaze', fr='detail', cm='orbit', angle='chair', chair=True, mood='dread', tag='BLUE CHAIR'),
        S('rjunction', fr='wide', cm='orbit', state='run', hero=True, pose='recoil', expr='fear', lurk=True, mood='terror'),
    ],
    # 2 Let us go back to the beginning
    [
        S('rclinic', fr='wide', cm='truck', view='lobby', hero=True, pose='idle', expr='calm', mood='calm', tag='12:15 PM'),
    ],

    # ---- BODY (3..18)
    # 3 At 12:15 Gary walked into quiet community clinic
    [
        S('rclinic', fr='waist', cm='push', view='desk', hero=True, pose='idle', expr='determined', mood='calm', tag='WINDOWS XP'),
        S('rclinic', fr='wide', cm='pull', view='lobby', hero=True, pose='walk', expr='calm', mood='unease'),
        S('rclinic', fr='bust', cm='arc', view='chairs', hero=True, pose='sit', expr='sleepy', mood='unease'),
    ],
    # 4 White tiles, humming lights, receptionist on 2008 XP computer
    [
        S('rterminal', fr='waist', cm='push', mode='board', hero=False, mood='unease'),
        S('rclinic', fr='close', cm='push', view='chairs', hero=True, pose='sit', expr='calm', mood='unease'),
        S('rclinic', fr='waist', cm='truck', view='desk', hero=True, pose='point', expr='calm', mood='calm', tag='2008 XP'),
        S('rclinic', fr='wide', cm='orbit', view='lobby', hero=False, mood='unease'),
    ],
    # 5 Clipboard, blue chair, slumped tired head back
    [
        S('rwallclip', fr='waist', cm='push', phase='lean', expr='sleepy', mood='unease'),
        S('rclinic', fr='bust', cm='pull', view='chairs', hero=True, pose='sit', expr='sad', mood='unease'),
        S('rwallclip', fr='close', cm='drop', phase='lean', expr='shock', mood='terror', scare='drop'),
    ],
    # 6 Skull sank straight through solid drywall, no dent, no hole
    [
        S('rwallclip', fr='wide', cm='pull', phase='inspect', expr='shock', mood='terror', tag='NO DENT'),
        S('rwallclip', fr='bust', cm='arc', phase='inspect', expr='fear', mood='dread'),
        S('rclinic', fr='wide', cm='orbit', view='chairs', hero=True, pose='recoil', expr='shock', mood='dread'),
    ],
    # 7 Pushed fingers inside, lost balance, tumbled headfirst
    [
        S('rwallclip', fr='bust', cm='truck', phase='lean', expr='pain', mood='dread'),
        S('rwallclip', fr='waist', cm='push', phase='hand', expr='fear', mood='terror', scare='jumpscare'),
        S('rwallclip', fr='wide', cm='vertigo', phase='fall', expr='scream', mood='terror'),
        S('rmaze', fr='wide', cm='crane', angle='corridor', hero=True, pose='fall', expr='pain', mood='terror'),
    ],
    # 8 Crashed onto damp foul tan carpet inside endless mono-yellow maze
    [
        S('rmaze', fr='wide', cm='drop', angle='corridor', hero=True, pose='crouch', expr='pain', mood='dread', tag='DAMP CARPET'),
        S('rmaze', fr='waist', cm='crane', angle='corridor', hero=True, pose='kneel', expr='shock', mood='dread'),
        S('rjunction', fr='wide', cm='pull', state='empty', hero=True, pose='look', expr='fear', mood='dread'),
        S('rmaze', fr='bust', cm='orbit', angle='corner', hero=True, pose='crouch', expr='fear', mood='dread'),
    ],
    # 9 No doors, gross patterned wallpaper, single blue chair
    [
        S('rmaze', fr='wide', cm='pan', angle='corridor', hero=False, chair=True, exit=True, mood='dread', tag='NO EXIT'),
        S('rmaze', fr='waist', cm='orbit', angle='chair', chair=True, mood='dread', tag='BLUE WALLS'),
        S('rjunction', fr='wide', cm='truck', state='empty', hero=False, dim=True, mood='dread'),
    ],
    # 10 Shoved wall behind him — rock solid again
    [
        S('rwallclip', fr='wide', cm='push', phase='sealed', expr='shock', mood='terror', scare='knock'),
        S('rwallclip', fr='bust', cm='pull', phase='sealed', expr='fear', mood='terror', tag='SEALED SHUT'),
    ],
    # 11 Panic run until heavy unnatural footsteps echoed
    [
        S('rmaze', fr='wide', cm='follow', angle='corridor', hero=True, pose='run', expr='fear', chair=False, mood='terror', scare='footstep'),
        S('rreveal', fr='wide', cm='hold', beat='dark', mood='dread'),
        S('rreveal', fr='wide', cm='push', beat='wrong', mood='dread', tag='NOT HUMAN'),
        S('rmaze', fr='waist', cm='dolly', angle='deadend', hero=True, pose='cover', expr='fear', exit=True, mood='terror'),
    ],
    # 12 Angry wet gurgling snarl from something tall and wrong
    [
        S('rreveal', fr='wide', cm='arc', beat='loom', mood='terror', scare='breath', tag='WET SNARL'),
        S('rjunction', fr='waist', cm='orbit', state='run', hero=True, pose='run', expr='shock', mood='terror'),
        S('rreveal', fr='bust', cm='arc', beat='over', mood='terror'),
    ],
    # 13 Sprinted corner after corner, returned beside blue chair (sockets + scale)
    [
        S('rreveal', fr='close', cm='push', beat='sockets', mood='terror', tag='HOLLOW EYES'),
        S('rjunction', fr='wide', cm='pull', state='defeat', hero=True, pose='recoil', expr='shock', mood='terror', tag='TRAPPED LOOP'),
        S('rreveal', fr='wide', cm='push', beat='scale', mood='dread', tag='2.4 METRES'),
    ],
    # 14 Defeated, sank weeping, footsteps closer in yellow hum
    [
        S('rjunction', fr='bust', cm='drop', state='defeat', hero=True, pose='cower', expr='sad', dim=True, mood='terror'),
        S('rjunction', fr='close', cm='push', state='defeat', hero=True, pose='cower', expr='pain', mood='dread'),
        S('rreveal', fr='wide', cm='push', beat='lunge', mood='terror'),
    ],
    # 15 Anonymous 4chan cursed image 2018 & May 12, 2019 warning
    [
        S('rterminal', fr='wide', cm='push', mode='board', hero=True, expr='calm', mood='unease', tag='MAY 12, 2019'),
        S('rterminal', fr='detail', cm='arc', mode='board', hero=True, expr='determined', mood='dread', tag='APRIL 21, 2018'),
        S('rmaze', fr='bust', cm='pull', angle='deadend', hero=True, pose='sit', expr='sad', exit=True, mood='dread'),
        S('rterminal', fr='waist', cm='pull', mode='camp', hero=True, expr='determined', mood='unease'),
        S('rmaze', fr='wide', cm='hold', angle='corridor', hero=False, chair=False, dim=True, mood='dread', tag='4CHAN 2018'),
    ],
    # 16 600M sq mi moist carpet, mono-yellow madness
    [
        S('rmaze', fr='wide', cm='crane', angle='corridor', hero=False, chair=False, exit=True, dim=True, mood='dread', tag='600M SQ MI'),
        S('rmaze', fr='waist', cm='push', angle='corner', hero=False, lurk=True, cpose='stalk', dim=True, mood='terror', scare='stab'),
        S('rleveltwo', fr='wide', cm='push', hero=False, lurk=True, mood='dread'),
    ],
    # 17 Mythos split, industrial levels, labyrinth, purgatory, noclip glitch
    [
        S('rterminal', fr='wide', cm='truck', mode='camp', hero=False, mood='unease', tag='3 CAMPS'),
        S('rleveltwo', fr='wide', cm='dolly', hero=True, pose='walk', expr='fear', mood='dread', tag='LEVEL 2'),
        S('rleveltwo', fr='waist', cm='orbit', hero=True, pose='run', expr='fear', lurk=True, mood='terror'),
        S('rterminal', fr='waist', cm='push', mode='noclip', hero=True, expr='determined', mood='unease', tag='NOCLIP'),
        S('rterminal', fr='detail', cm='pull', mode='noclip', hero=False, mood='unease'),
        S('rjunction', fr='wide', cm='crane', state='empty', hero=False, dim=False, mood='dread', tag='PURGATORY'),
        S('rmaze', fr='wide', cm='dolly', angle='corridor', hero=True, pose='idle', expr='sad', chair=True, mood='dread'),
    ],
    # 18 Credit
    [
        S('rleveltwo', fr='bust', cm='pull', hero=True, pose='idle', expr='sad', mood='dread'),
        S('rterminal', fr='wide', cm='pull', mode='board', hero=False, mood='dread'),
    ],
    # 19 Closing question -> rqcard
    [
        S('rqcard'),
    ],
]
