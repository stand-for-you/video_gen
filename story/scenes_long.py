# Scene table for the LONG video (16:9, src/SetsL.tsx), "If You're Armed and at the Glenmont Metro" - one list per beat of
# script_long.BEATS, made by story/scenegen.py from the pools below (which sets fit each beat), so every shot has its own scene.
# State keys per beat: mood (sound), the frozen world (fast), the train, the phone glow, the faces in the dark, one scare cue each
# at 4 moments (riser in the teaser, the hit against the wall, the sleeping pill's stab, the drop into ten thousand years).
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import script_long as S
from scenegen import build
CASTS = {
 'under': 'noah-under-bench', 'plat': 'noah,commuters-frozen', 'bench': 'noah-bench', 'floor': 'phone,noah-hand', 'trainin': 'noah,train-arrives',
 'crawl': 'noah-crawls', 'crowd': 'commuters-frozen', 'wait': 'noah-couch', 'clock': 'clock,noah-couch', 'desk': 'assistant,noah',
 'lab': 'noah,assistant-balls', 'coins': 'coins-air,noah', 'maze': 'noah-maze', 'slides': 'assistant,slides', 'cereal': 'cereal-chopsticks',
 'hall': 'noah,assistant-hall', 'lift': 'noah,assistant-lift', 'street': 'noah-street,frozen-people', 'stairs': 'noah-stairs', 'fall': 'noah-falls',
 'tumble': 'noah-tumbles', 'landing': 'noah-lands', 'gates': 'noah-gates', 'carin': 'noah,mother-baby', 'home': 'noah-home', 'book': 'flying-book,noah',
 'bedrm': 'noah-bed', 'pills': 'pill-bottle', 'tv': 'noah-tv', 'mind': 'noah-mind', 'sofa': 'noah-sofa-night', 'shadows': 'faces-dark', 'end': 'end',
}
P = [
 ['under', 'floor', 'crowd', 'under', 'mind', 'plat'],       # 0 look under the bench
 ['under', 'mind', 'crowd', 'floor', 'plat'],                 # 1 minutes / ten thousand years
 ['under', 'shadows', 'crowd', 'mind'],                       # 2 find me
 ['wait', 'clock'], ['wait', 'desk'], ['desk', 'wait'], ['wait', 'desk', 'clock'], ['desk', 'wait'],
 ['wait', 'clock'], ['clock', 'wait'], ['wait', 'clock'], ['wait', 'book'], ['wait', 'desk'],
 ['desk', 'lab'], ['desk', 'slides', 'lab'], ['wait', 'lab'], ['lab', 'coins'], ['cereal', 'coins'], ['maze', 'slides'], ['slides', 'lab'],
 ['desk', 'hall'],                                            # 20 sent home
 ['hall', 'street', 'carin'], ['hall', 'lift'], ['hall', 'lift'], ['hall', 'lift'], ['lift', 'hall'],
 ['street', 'gates'], ['gates', 'plat', 'trainin'],
 ['trainin', 'plat', 'crowd'], ['carin', 'crowd'], ['carin', 'street'], ['carin', 'crowd'],
 ['home', 'book'], ['home', 'book', 'tv'], ['tv', 'home'], ['sofa', 'tv'], ['sofa', 'bedrm'], ['bedrm', 'sofa'],
 ['pills', 'bedrm'], ['sofa', 'book'], ['book', 'sofa'], ['book', 'clock'], ['tv', 'sofa'], ['home', 'book', 'sofa'], ['sofa', 'pills', 'bedrm'],
 ['home', 'street'], ['home', 'stairs'], ['stairs', 'street'], ['stairs', 'tumble'], ['stairs', 'fall', 'tumble'], ['fall', 'mind', 'tumble'], ['fall', 'shadows'],
 ['fall', 'tumble', 'stairs'], ['tumble', 'fall'], ['fall', 'landing'], ['tumble', 'landing'], ['landing', 'fall'], ['landing', 'mind', 'tumble'], ['landing', 'shadows'],
 ['crawl', 'gates'], ['crawl', 'gates', 'crowd'], ['crawl', 'plat', 'crowd'], ['crawl', 'under'],
 ['under', 'shadows'], ['mind', 'shadows'], ['mind', 'shadows', 'under'], ['under', 'floor'],
 ['floor', 'under'], ['crowd', 'under', 'floor'], ['under', 'mind', 'bench'], ['floor', 'under'], ['under', 'plat', 'crowd'], ['plat', 'under', 'bench'],
 ['end'],
]
assert len(P) == len(S.BEATS), (len(P), len(S.BEATS))
SCARES = {2: 'riser', 23: 'hit', 49: 'stab', 63: 'drop'}
def mood(b):
    if b <= 2: return 'terror'
    if b <= 12: return 'calm'
    if b <= 31: return 'unease'
    if b <= 51: return 'dread'
    if b <= 62: return 'terror'
    return 'dread'
def extra(b, j, st):
    v = {'mood': mood(b)}
    if j == 0 and b in SCARES: v['scare'] = SCARES[b]
    if st in ('wait', 'desk') and b <= 7: v['fast'] = 0
    if st == 'clock' and b == 3: v.update(hm=[10, 15], fast=0)
    if st == 'trainin': v['train'] = [0.55, 0.7, 0.8][j % 3]; v['ts'] = 0.02
    if st in ('floor',) and b >= 66: v['phone'] = 1
    if st == 'shadows': v['faces'] = 3 + j % 3
    if st in ('home', 'sofa') and b in (33, 39, 43): v['read'] = 1
    if st == 'under': v['tremble'] = 0.2 + 0.1 * (b % 3)
    return v
SC, USE, COUNTS = build('long', S.BEATS, getattr(S, 'TEASER_LAST_BEAT', 2), P, CASTS, extra, first={'fr': 'wide', 'a': 3}, last_card='end')
if __name__ == '__main__':
    print(sum(COUNTS), 'shots'); print(sorted(USE.items(), key=lambda x: -x[1]))
