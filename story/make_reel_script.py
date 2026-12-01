"""Write story/script_reel.py from story/script_long.py (this story's Reel = the SAME retelling as the long video, told by ONE voice,
cut into THREE parts of about 3:45 each). Part 2 and Part 3 open with a one-line recap; Parts 1 and 2 end with a one-line pointer."""
import sys, re
sys.path.insert(0, 'story'); import script_long as L
B = []
P1_END = 'Lily does not pull away. She smiles.'; P2_END = 'And the far door bangs open onto the dark zoo.'
for i, (ch, tx) in enumerate(L.BEATS):
    B.append(('Intro' if i == 0 else None, tx))
    if tx == P1_END:
        B.append((None, 'Part two is next.'))
        B.append(('Part Two: The Lamps Go Out', "Part two. Your class is walking in a silent line, and the grey hand at the back is holding Lily's."))
    if tx == P2_END:
        B.append((None, 'Part three is next.'))
        B.append(('Part Three: The Head Count', 'Part three. You made it out of the night house. But the line is still walking, and she is still counting.'))
assert sum(1 for c, _ in B if c and c.startswith('Part')) == 2, 'part markers not found'
with open('story/script_reel.py', 'w') as f:
    f.write('# "The Lion Cage" - Reel script (9:16), THREE PARTS of about 3:45. ONE speaker only: the narrator (every [tag] is read by the narrator).\n')
    f.write('# Made by story/make_reel_script.py from script_long.py. Own-words retelling; see script_long.py for the source note.\n')
    f.write('BEATS = [\n'); [f.write('(%r, %r),\n' % (c, t)) for c, t in B]; f.write(']\nTEASER_LAST_BEAT = 4\n')
print('reel beats', len(B))
