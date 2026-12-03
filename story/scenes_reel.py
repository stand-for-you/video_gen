# Scene table for the REEL (9:16, src/SetsR.tsx), "If You're Armed and at the Glenmont Metro" - one list per beat of
# script_reel.BEATS, made by story/scenegen.py from the pools below. ONE narrator; the last beat is the question card.
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import script_reel as S
from scenegen import build
CASTS = {
 'runder': 'noah-under-bench', 'rplat': 'noah,commuters-frozen', 'rbench': 'noah-bench', 'rfloor': 'phone,noah-hand', 'rtrain': 'noah,train-arrives',
 'rcrawl': 'noah-crawls', 'rcrowd': 'commuters-frozen', 'rwait': 'noah-couch', 'rclock': 'clock,noah', 'rlab': 'noah,assistant-balls',
 'rcoins': 'coins-air,noah', 'rmaze': 'assistant,slides', 'rhall': 'noah,assistant-hall', 'rlift': 'noah,assistant-lift', 'rstreet': 'noah-street',
 'rstairs': 'noah-stairs', 'rfall': 'noah-falls', 'rgates': 'noah-gates', 'rride': 'noah,mother-baby', 'rhome': 'noah-home', 'rbook': 'flying-book',
 'rbed': 'noah-bed', 'rpills': 'pill-bottle', 'rmind': 'noah-mind', 'rqcard': 'end',
}
P = [
 ['runder', 'rfloor', 'rcrowd', 'rmind'],
 ['rwait', 'rclock'], ['rwait', 'rclock'], ['rwait', 'rbook'], ['rlab', 'rmaze'], ['rlab', 'rcoins'], ['rhall', 'rlift'],
 ['rhall', 'rstreet', 'rplat'], ['rhall', 'rlift'], ['rstreet', 'rgates', 'rtrain', 'rride'], ['rhome', 'rbed'], ['rbook', 'rpills'], ['rhome', 'rstreet', 'rstairs'],
 ['rstairs', 'rfall'], ['rfall', 'rstairs'], ['rfall', 'rmind'], ['rcrawl', 'rgates', 'rcrowd'], ['rmind', 'runder'], ['runder', 'rcrowd', 'rfloor'], ['rfloor', 'runder', 'rbench'],
 ['rqcard'],
]
assert len(P) == len(S.BEATS), (len(P), len(S.BEATS))
SCARES = {0: 'riser', 8: 'hit', 13: 'stab', 17: 'drop'}
def mood(b):
    return 'terror' if b == 0 else 'calm' if b <= 3 else 'unease' if b <= 9 else 'dread' if b <= 12 else 'terror' if b <= 16 else 'dread'
def extra(b, j, st):
    v = {'mood': mood(b)}
    if j == 0 and b in SCARES: v['scare'] = SCARES[b]
    if st == 'rwait' and b <= 1: v['fast'] = 0
    if st == 'rtrain': v['train'] = 0.7; v['ts'] = 0.02
    if st == 'rmind' and b == 17: v['faces'] = 3
    return v
SC, USE, COUNTS = build('reel', S.BEATS, getattr(S, 'TEASER_LAST_BEAT', 0), P, CASTS, extra, first={'fr': 'wide', 'a': 0}, last_card='rqcard')
if __name__ == '__main__':
    print(sum(COUNTS), 'shots'); print(sorted(USE.items(), key=lambda x: -x[1]))
