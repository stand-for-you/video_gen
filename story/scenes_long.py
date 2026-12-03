# Scene table for the LONG video (16:9, src/SetsL.tsx): one list per beat of script_long.BEATS (47 beats).
# Each scene = (set, options). fr = framing (wide|waist|bust|close|detail), a = camera angle of the set, cm = camera move override.
# Cast keys (pose, expr, who2, ipose...) and state keys (m, lamp, door, st, spot...) make every picture different (the one-use law).
# At least one scene per shot in every beat (build_shots.py: about one shot per 2.7 s, teaser one per 2.2 s).
# WHO IS IN EACH SET (the "cast" bucket of the one-use law): the real people / creature each set shows, so two sets with
# different people never read as the same picture. Changing pose / expression in a scene adds to this.
CASTS = {
 'ceil': 'woman,ick-ceiling', 'apdoor': 'ick-ceiling,doorway', 'kidbed': 'girl6-bed', 'check': 'girl6,parent-checks', 'closet6': 'closet-shadow',
 'win6': 'window-shadow', 'nlight': 'nightlight-shadow', 'underbed': 'beast-shadow', 'comfort': 'girl6,parent-comforts', 'loom6': 'shadow-over-bed',
 'hall': 'girl6-runs', 'parents': 'mom,dad,girl6', 'sisroom': 'sister', 'kitchn': 'mom,girl6,baby', 'tired': 'mom,dad-tired', 'housex': 'house-night',
 'sew': 'mom-sewing', 'scraps': 'socks-scraps', 'ickshow': 'ick-doll-table', 'gift': 'mom,girl6,ick-gift', 'hug': 'girl6-hugs-ick', 'brokit': 'brother,sister',
 'school': 'girl6,mom,ick-school', 'sill': 'ick-day', 'bedtime': 'girl6-carries-ick', 'ickguard': 'ick-guards,shadow', 'dream': 'girl6,dream-ick,ghouls',
 'dreamtalk': 'girl6,dream-ick-talks', 'pillow': 'pillow-envelope', 'toothgive': 'girl6,ick,envelope', 'shelf': 'ick-shelf', 'nightmare': 'girl11-nightmare',
 'street': 'girl11-bike,dogs', 'moonroom': 'girl11,ick-stands', 'switchcu': 'girl11-switch', 'slam': 'girl11-door-slam', 'forest': 'girl11-forest',
 'cocoons': 'forest-cocoons', 'wake': 'girl11-wakes', 'closetx': 'girl11-parents-closet', 'teethbed': 'girl11,ick,tin', 'sleepok': 'girl11-sleeps,ick',
 'trinkets': 'teeth-trinkets', 'nest': 'ick-nest', 'touch': 'girl11-touches-ick', 'bin': 'girl11-bin-ick', 'study': 'student,tin', 'apt': 'woman-home',
 'garage': 'woman,man-garage', 'keys': 'man-keys', 'bag': 'woman-bag', 'dent': 'dentures', 'end': 'end',
}
def S(st, **v):
    if st != 'end':
        extra = v.get('spot') or ('giant-shadow' if v.get('giant') else 'breath' if v.get('breath') else '')
        v.setdefault('cast', CASTS[st] + ('-' + extra if extra else ''))
    return (st, v)
SC = [
 # ---- TEASER
 # 0 something on my ceiling: the creepiest picture first
 [S('ceil', fr='wide', a=0), S('ceil', fr='bust', a=3, woman=0), S('ceil', fr='waist', a=1, expr='fear'), S('apdoor', fr='wide', a=1, lamp=0.2), S('ceil', fr='waist', a=2, ix=0.2, expr='calm')],
 # 1 "How much do you love me?" - my mother sewed it when I was six
 [S('ceil', fr='close', a=3, woman=0, ix=-0.25), S('ceil', fr='bust', a=1, expr='sad', coat=0), S('sew', fr='wide', a=2, peek=1, cast='mom-sewing,girl-peeks'), S('hug', fr='waist', a=0, sit=1, expr='smile'), S('kidbed', fr='wide', a=0, sit=0, ick=1, shade=1)],
 # 2 it kept them away, never free, hungry again ... back to the beginning
 [S('ickguard', spot='closet', a=0, fr='waist'), S('kidbed', a=3, sit=0, ick=1, m='night', fr='waist', expr='sleepy'), S('toothgive', a=2, many=1, fr='detail'), S('teethbed', a=1, ist='alive', girl=0, fr='close'), S('ceil', fr='detail', a=3, woman=0, lamp=0.2, ix=0.3), S('ickshow', a=4, fr='detail', irot=0.4), S('housex', a=1)],
 # ---- 1 Afraid of the Dark
 [S('kidbed', sit=1, expr='fear', a=0), S('kidbed', sit=1, expr='scream', a=1, fr='bust', tremble=0.6), S('check', who2='dad', a=0), S('check', who2='dad', a=2, fr='detail'), S('check', who2='mom', a=1), S('closet6', a=0, closet=0.7)],
 [S('nlight', a=0, fr='detail'), S('nlight', a=1, shade=1), S('win6', a=0, face=1), S('win6', a=1, face=1, girl=1, expr='fear', lookY=0.6)],
 [S('comfort', who2='mom', a=0), S('comfort', who2='dad', a=2), S('kidbed', sit=0, expr='fear', a=3, fr='bust', m='dark'), S('loom6', a=0)],
 [S('loom6', a=1, fr='waist'), S('hall', a=0), S('parents', a=0), S('parents', a=1, fr='waist', pose='cower'), S('hall', a=2, bro=1, girl=0, fr='waist'), S('sisroom', a=0, sexpr='scream')],
 [S('tired', a=0), S('parents', a=2, fr='waist', girl=0, up=1, expr='sad'), S('kidbed', sit=1, a=2, expr='sad'), S('tired', a=1, fr='bust', mexpr='determined'), S('housex', a=0), S('scraps', a=2, fr='bust')],
 # ---- 2 The Sock Monster
 [S('sew', a=0), S('scraps', a=0, fr='detail'), S('sew', a=1, fr='detail', run=1), S('scraps', a=1, fr='waist'), S('sew', a=3, fr='bust', mexpr='smile')],
 [S('ickshow', a=0, tags=4), S('gift', a=0), S('gift', a=1, fr='waist', pose='hug'), S('hug', a=2, sit=0), S('ickshow', a=1, fr='bust', ipose='sit')],
 [S('ickshow', a=2, tags=1), S('ickshow', a=1, fr='detail', irot=0.0), S('ickshow', a=3, fr='close'), S('sew', a=2, fr='waist', mexpr='smile', run=0, ick=1), S('ickshow', a=4, fr='bust', ipose='limp')],
 [S('ickshow', a=3, tags=2, fr='waist'), S('brokit', a=0), S('brokit', a=1, fr='waist', sis=0), S('ickshow', a=2, fr='detail', ipose='reach', irot=0.5)],
 [S('ickshow', a=1, fr='close', tags=3), S('ickshow', a=4, fr='detail', ipose='talk'), S('gift', a=2, fr='bust', expr='smile', pose='hug'), S('hug', a=0, sit=1, expr='smile', fr='wide', cm='orbit', lookY=0.4), S('hug', a=1, sit=0, fr='waist')],
 # ---- 3 The Guard
 [S('bedtime', spot='bed', a=0), S('school', a=0), S('school', a=1, fr='waist', expr='angry'), S('sill', a=0)],
 [S('bedtime', spot='closet', a=1), S('bedtime', spot='window', a=2, fr='waist'), S('kidbed', sit=1, a=1, fr='close', expr='determined', ick=1, lookY=-0.6), S('bedtime', spot='bed', a=3, shade=1), S('closet6', a=2, fr='waist', shade=1)],
 [S('ickguard', spot='closet', a=1, fr='wide'), S('closet6', a=1, fr='detail', closet=0.4), S('ickguard', spot='window', a=0), S('ickguard', spot='window', a=1, fr='waist'), S('ickguard', spot='bed', a=0), S('ickguard', spot='bed', a=1, fr='waist', girl=1)],
 # ---- 4 In My Dreams
 [S('dream', a=0, pose='idle'), S('dream', a=1, pose='run'), S('dream', a=2, pose='run', fr='waist', sd=2), S('dream', a=3, fr='bust', ipose='reach', gh=2), S('dream', a=0, fr='waist', expr='smile', pose='cheer', gh=0, sd=3), S('dream', a=1, fr='bust', pose='point', gh=2, sd=4, expr='determined')],
 [S('dreamtalk', a=1), S('dreamtalk', a=1, fr='bust', ipose='reach'), S('dreamtalk', a=2, fr='bust'), S('dreamtalk', a=0, fr='wide', ipose='stand'), S('dreamtalk', a=3, fr='close'), S('dreamtalk', a=0, fr='waist', expr='smile', ipose='talk')],
 # ---- 5 The First Tooth
 [S('dreamtalk', a=0, tooth=1, fr='waist'), S('dreamtalk', a=3, tooth=1, fr='detail'), S('dreamtalk', a=1, tooth=1, ipose='reach', fr='close'), S('dreamtalk', a=2, tooth=1, fr='wide', expr='fear'), S('dream', a=2, gh=4, pose='point', ipose='reach', sd=5)],
 [S('kitchn', a=0, mtalk=1), S('kitchn', a=1, fr='waist', mtalk=1, mlook=0.3), S('pillow', a=0), S('kitchn', a=2, fr='bust', gexpr='sad')],
 [S('kitchn', a=2, fr='wide', mpose='reach'), S('kitchn', a=0, fr='waist', mlook=0.8, mpose='hold'), S('toothgive', a=0, fr='wide'), S('toothgive', a=1, fr='detail'), S('toothgive', a=2, fr='waist', ipose='limp'), S('dreamtalk', a=2, ipose='talk', fr='wide', expr='smile')],
 # ---- 6 Gathering Dust
 [S('shelf', a=1, m='dust'), S('shelf', a=0, fr='detail', m='dust'), S('shelf', a=1, fr='waist', girl=1, m='day'), S('shelf', a=2, fr='close', m='dust'), S('shelf', a=2, m='day', fr='bust')],
 [S('nightmare', a=0), S('nightmare', a=1, fr='waist', sx=2.2, sz=-1.0), S('street', a=3, bush=1, bike=0, dogs=0, cast='street-bushes'), S('shelf', a=0, m='night', fr='waist'), S('street', a=1, bike=1, dogs=0, back=1, fr='waist')],
 # ---- 7 He Was Standing
 [S('street', a=0), S('street', a=1, cm='dolly'), S('street', a=2, cm='follow'), S('street', a=0, fr='bust', back=1, dogs=1)],
 [S('moonroom', a=2, girl=1), S('moonroom', a=0), S('moonroom', a=1, fr='close', girl=0), S('moonroom', a=3, fr='waist', girl=0, ix=-0.1)],
 [S('switchcu', a=0), S('switchcu', a=0, fr='detail', expr='shock'), S('switchcu', a=1, fr='waist', expr='scream'), S('moonroom', a=1, fr='waist', girl=0, sw=1, ix=0.1), S('moonroom', a=4, sw=1, fr='wide', expr='shock'), S('moonroom', a=3, fr='bust', girl=0, ix=0.2)],
 [S('moonroom', a=2, back=1, fr='wide', pose='recoil'), S('moonroom', a=2, fr='detail', pose='reach', back=1), S('moonroom', a=1, fr='bust', girl=0, iy=0.6), S('moonroom', a=2, fr='bust', expr='fear', tremble=0.6), S('slam', a=0), S('slam', a=1, fr='waist'), S('moonroom', a=0, fr='waist', expr='scream', door=0)],
 [S('moonroom', a=4, fr='waist', door=0, tremble=1, expr='fear'), S('moonroom', a=3, fr='close', door=0, ix=-0.2), S('moonroom', a=1, fr='detail', door=0, girl=0), S('switchcu', a=1, fr='bust', expr='shock')],
 [S('moonroom', a=1, fr='bust', door=0, ipose='talk'), S('moonroom', a=2, fr='close', door=0, expr='fear'), S('moonroom', a=0, fr='bust', door=0, girl=0, ipose='talk', ix=0.15)],
 # ---- 8 The Other Place
 [S('forest', a=0), S('forest', a=2, fr='waist'), S('cocoons', a=2)],
 [S('cocoons', a=0), S('cocoons', a=1, fr='detail'), S('forest', a=0, sd=6, pose='cover'), S('forest', a=1, fr='bust', pose='cover'), S('cocoons', a=0, fr='waist', sd=8)],
 [S('forest', a=3, flash=1, cm='crane'), S('forest', a=1, fr='close', pose='cower', expr='pain'), S('cocoons', a=2, sd=9, fr='waist'), S('forest', a=2, fr='bust', expr='pain', tremble=1), S('forest', a=0, fr='waist', expr='sad', look=1)],
 [S('forest', a=1, look=1), S('forest', a=4, giant=1, gs=0.7), S('forest', a=3, fr='waist', giant=1), S('forest', a=2, fr='detail', giant=1)],
 [S('forest', a=4, giant=1, fr='waist', breath=1, cast='girl11-forest-giant-breath'), S('forest', a=1, breath=1, fr='bust', expr='scream'), S('forest', a=0, giant=1, gs=1.3, sd=7), S('forest', a=2, breath=1, fr='close', expr='shock'), S('forest', a=3, fr='bust', breath=1, expr='fear'), S('wake', a=0)],
 # ---- 9 Feeding Ick
 [S('closetx', a=0), S('closetx', a=1, fr='detail'), S('teethbed', a=0), S('teethbed', a=1, fr='detail', girl=0), S('sleepok', a=0)],
 [S('sisroom', a=0, girl=1, baby=0, spose='sleep'), S('sisroom', a=1, fr='detail', env=1, baby=0, spose='sleep'), S('trinkets', a=0, shark=1), S('trinkets', a=1, jar=1, shark=0, fr='detail'), S('sisroom', a=2, girl=1, pose='reach', baby=0, spose='sleep', fr='waist')],
 [S('nest', a=0), S('nest', a=1, ion='shelf', fr='waist'), S('nest', a=0, girl=1, door=0.8, fr='waist', ion='shelf'), S('nest', a=2, fr='bust')],
 [S('touch', a=0), S('touch', a=1, fr='bust', expr='shock'), S('nest', a=2, fr='close', ix=0.3)],
 [S('bin', a=0), S('bin', a=1, fr='bust'), S('study', a=0), S('study', a=1, fr='detail', fill=0.6), S('study', a=2, dorm=1, who2='woman', fill=0.8)],
 [S('study', a=1, dorm=1, who2='woman', fill=0.95, fr='detail'), S('study', a=0, dorm=1, who2='woman', fill=0.9, fr='waist'), S('study', a=2, dorm=1, who2='woman', fr='bust', fill=0.95), S('study', a=1, dorm=1, who2='woman', fill=1.0, fr='waist')],
 # ---- 10 Twenty-Two
 [S('apt', a=0), S('dent', a=0), S('apt', a=2, fr='bust', expr='sad'), S('apt', a=3), S('apt', a=0, shades=1, fr='waist', expr='fear'), S('dent', a=1, fr='waist')],
 [S('garage', a=0), S('garage', a=1), S('garage', a=2, walk=0, woman=0), S('keys', a=0), S('garage', a=4, walk=0, fr='bust', wlook=0.6), S('garage', a=3, walk=0, woman=0, fr='waist')],
 [S('garage', a=4, walk=0, fr='close', wlook=-0.3, expr='calm'), S('bag', a=0, fr='detail')],
 [S('apdoor', a=0, woman=1), S('ceil', a=0, expr='shock', pose='idle'), S('ceil', a=1, fr='detail', woman=0, cm='vertigo'), S('ceil', a=2, fr='bust', coat=0), S('ceil', a=3, fr='close', woman=0, ix=-0.1, lamp=0.6, cm='push')],
 [S('ceil', a=3, fr='waist', ix=0.1), S('ceil', a=0, fr='bust', expr='smile', coat=0), S('apt', a=2, fr='waist', expr='smile', pose='hold', ick=0), S('ceil', a=0, fr='close', expr='smile', coat=0, lamp=0.2), S('ceil', a=1, fr='waist', expr='smile', coat=0, pose='hold')],
 # credit line: the aftermath (keys on the concrete, the car door open, nobody), the full tin
 [S('keys', a=1, gone=1, cdoor=1, cast='aftermath-keys'), S('keys', a=2, gone=1, cdoor=1, fr='wide', cast='aftermath-car'), S('apdoor', a=1, lamp=0, fr='waist'), S('trinkets', a=1, fill=1.0, shark=0, jar=0, fr='waist'), S('apt', a=0, fr='bust', woman=0, ick=0, lamp=1, cast='empty-apartment', last=True)],
 # closing question -> end screen (last 20 s)
 [S('end')],
]
