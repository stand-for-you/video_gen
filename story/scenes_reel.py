# Scene table for the REEL (9:16, its own vertical artwork in src/SetsR.tsx). One list per beat of script_reel.BEATS (15 beats).
# Same keys as the long table. Close-up focus points stay above the burned-in captions (y < 1420 of 1920).
CASTS = {
 'rceil': 'woman,ick-ceiling', 'rkid': 'girl6-bed', 'rwin': 'window-shadow', 'rparents': 'mom,dad,girl6', 'rsew': 'mom-sewing', 'rick': 'ick-doll-table',
 'rhug': 'girl6-hugs-ick', 'rguard': 'ick-guards', 'rdream': 'girl6,dream-ick,ghouls', 'rtalk': 'girl6,dream-ick-talks', 'rtooth': 'girl6,ick,envelope',
 'rshelf': 'ick-shelf', 'rnight': 'girl11-nightmare', 'rbike': 'girl11-bike,dogs', 'rmoon': 'girl11,ick-stands', 'rslam': 'girl11-door',
 'rforest': 'girl11-forest', 'rfeed': 'girl11-takes-teeth', 'rnest': 'ick-nest', 'rtin': 'student,tin', 'rapt': 'woman-home', 'rgarage': 'woman,man-garage',
}
def S(st, **v):
    if st != 'rqcard':
        extra = v.get('spot') or v.get('where') or ('giant-shadow' if v.get('giant') else 'breath' if v.get('breath') else '')
        v.setdefault('cast', CASTS[st] + ('-' + extra if extra else ''))
    return (st, v)
SC = [
 # 0 TEASER: the ceiling first, then back to the beginning
 [S('rceil', a=0), S('rceil', a=1, fr='close', woman=0), S('rceil', a=2, fr='waist', expr='fear'), S('rceil', a=3, fr='bust', expr='sad', coat=0), S('rkid', a=2, ick=1, sit=0, m='night'), S('rwin', a=0, fr='wide')],
 # 1 afraid of the dark
 [S('rkid', a=0, sit=1, expr='fear'), S('rkid', a=1, fr='bust', expr='scream', tremble=0.6, shade=1), S('rwin', a=1, fr='waist'), S('rwin', a=0, fr='bust', m='dark'), S('rparents', a=0), S('rparents', a=1, fr='waist')],
 # 2 mother sews a sock monster
 [S('rsew', a=0), S('rsew', a=1, fr='detail'), S('rick', a=0, tags=4), S('rsew', a=2, fr='bust', mexpr='smile'), S('rick', a=1, fr='bust', ipose='sit'), S('rick', a=2, fr='waist', irot=0.6)],
 # 3 what he looked like
 [S('rick', a=2, tags=1), S('rick', a=3, tags=2, fr='waist'), S('rick', a=1, tags=3, fr='close'), S('rick', a=0, fr='detail', irot=0.5, ipose='limp'), S('rhug', a=0), S('rhug', a=1, fr='bust'), S('rhug', a=0, fr='waist', expr='calm', m='dark')],
 # 4 the guard
 [S('rguard', spot='closet'), S('rguard', spot='window'), S('rguard', spot='bed'), S('rkid', a=1, sit=0, ick=1, fr='waist', expr='sleepy'), S('rguard', spot='closet', fr='close', ipose='reach')],
 # 5 in my dreams he could talk
 [S('rdream', a=0), S('rtalk', a=0), S('rtalk', a=1, fr='bust'), S('rtalk', a=2, fr='bust', expr='smile')],
 # 6 the first tooth
 [S('rtalk', a=0, tooth=1, fr='waist'), S('rdream', a=1, pose='point', ipose='reach', gh=4, sd=5), S('rtooth', a=0), S('rtooth', a=1, many=1, fr='detail'), S('rtalk', a=1, tooth=1, fr='close', ipose='reach')],
 # 7 gathering dust, nightmares
 [S('rshelf', a=0, m='dust'), S('rshelf', a=1, m='dust', fr='wide'), S('rnight', a=0), S('rnight', a=1, fr='waist'), S('rshelf', a=0, m='night', fr='bust')],
 # 8 Ick standing on the bed, the lights, the door
 [S('rbike', a=0), S('rmoon', a=0), S('rmoon', a=1, fr='close', girl=0), S('rslam', a=1, sw=1), S('rslam', a=0), S('rbike', a=1, back=1)],
 # 9 "You stopped feeding me" - the other place
 [S('rmoon', a=1, fr='bust', girl=0, ipose='talk'), S('rmoon', a=2, fr='waist', expr='fear'), S('rforest', a=0, flash=1), S('rforest', a=1, fr='bust', breath=1, expr='scream'), S('rforest', a=2, giant=1), S('rforest', a=0, giant=1, fr='waist', breath=1, sd=6, cast='girl11-forest-giant-breath')],
 # 10 feeding Ick
 [S('rmoon', a=0, fr='waist', girl=0, ipose='talk', ix=0.2), S('rfeed', where='closet', a=0), S('rfeed', where='closet', a=1, fr='detail'), S('rfeed', where='sister', a=0), S('rfeed', where='sister', a=1, fr='detail'), S('rfeed', where='bed', a=1)],
 # 11 Ick began to change
 [S('rnest', a=0), S('rnest', a=2, fr='waist'), S('rnest', a=1, fr='close', girl=1), S('rtin', a=1, dorm=1, who2='woman', fill=0.9)],
 # 12 twenty two: dentures, the garage
 [S('rapt', a=0, woman=0), S('rapt', a=1, expr='sad'), S('rgarage', a=0), S('rgarage', a=1, keys=1, walk=0, woman=0), S('rgarage', a=2, bag=1, walk=0), S('rgarage', a=3, gone=1, cdoor=1, woman=0, cast='aftermath-keys')],
 # 13 home: Ick on the ceiling, "how much do you love me?"
 [S('rceil', a=0, fr='waist', expr='shock'), S('rceil', a=1, fr='bust', woman=0, ix=0.2), S('rceil', a=3, fr='waist', expr='smile', coat=0), S('rceil', a=2, fr='bust', expr='smile')],
 # 14 credit + the closing question (one still card, the question is the last on-screen text)
 [S('rqcard')],
]
