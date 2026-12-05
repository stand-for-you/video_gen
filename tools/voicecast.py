"""THE PERMANENT VOICE CAST - the six voices that belong to the channel, not to one story.

WHY THIS FILE EXISTS
src/Cast3D.ts fixes the channel's FACES: the same people appear in every video and their faces never
change (policy 1A). This file is the same law for the EARS. A listener recognises a channel by its
voices long before they recognise a character name, so the six voices below are LOCKED: a story may
add voices around them, it may never recast them.

    nar      af_nicole   the narrator - a woman, close and confiding. In every single video.
    you      af_bella    the main lady character; the person the story happens to.
    man      am_echo     the main male character.
    lady     af_nova     the second adult woman - a neighbour, a sister, a colleague.
    oldman   am_santa    any elderly man, in any story. The channel's old man.
    oldlady  bf_lily     any elderly woman, in any story. British, soft, frail.

These were chosen BY EAR from a full audition of every installed voice (tools/voice_audition.py and
the page it writes). That is the only way to cast - see references/voice-cast.md.

THE FREE LAYER
Everything in OPTIONAL below is a suggestion, not a law. A story may recast those freely, because
they are parts that change shape from story to story: the creature is built new every time (policy
2D), and a child, an ally or a voice on a radio is whoever that story needs.

HOW A STORY USES IT
story/voices.py spreads this file and then adds its own:

    from voicecast import PERMANENT, OPTIONAL
    VOICES = {**PERMANENT, **OPTIONAL, 'radio': ('af_alloy', 1.0)}

If a story overwrites one of the six, check() says so and tools/selftest.py fails. That is
deliberate: breaking the voice cast is as visible to an audience as changing the hero's face.

WHICH VOICES ARE REAL
Only the voices inside the installed model file exist. tools/voices_list.py --check reads the model
and verifies the cast against it. Never add a voice from memory.
"""
from __future__ import annotations

# ---- THE SIX. tag -> (voice, speed). LOCKED - a story adds, never replaces.
# Speed 1.0 is the model's own pace. The narrator sits a little above it because a horror narration
# that is too slow reads as bored rather than calm; the old voices sit a little below it, because age
# is heard as pace before it is heard as timbre.
PERMANENT = {
    'nar':      ('af_nicole', 1.10),   # NARRATOR - the channel's voice. Never doubles as a character.
    'you':      ('af_bella',  1.04),   # the main lady character: young, tight, easily frightened
    'man':      ('am_echo',   1.06),   # the main male character: plain, unheroic, believable
    'lady':     ('af_nova',   1.05),   # a second adult woman - clearly not `you` and not the narrator
    'oldman':   ('am_santa',  0.98),   # the channel's old man: warm, slow, kind until he is not
    'oldlady':  ('bf_lily',   0.98),   # the channel's old woman: British, soft, frail
}
LOCKED = tuple(PERMANENT)

# ---- THE FREE LAYER. Defaults for the parts that change from story to story. Recast at will.
OPTIONAL = {
    'creature': ('am_puck',   0.95),   # the thing - calm, and too slow for what it is saying
    'child':    ('af_sky',    1.15),   # a child - the highest voice in the cast
    'ally':     ('am_adam',   1.12),   # a friend who is panicking: rushed, breathless
    'family':   ('af_heart',  1.06),   # a parent, a brother or a sister - warm, then afraid
    'stranger': ('bm_george', 1.02),   # a neighbour, a doctor, a voice on a phone - older, careful
    'official': ('af_alloy',  1.00),   # a radio, a recording, an answerphone - flat, no feeling
}

# ---- PITCH shifts a voice WITHOUT changing how long the line takes, so the timing that
# tools/words.py measured stays exact. This is what makes the creature wrong: a voice that is calm,
# and far too low for the body it is coming out of.
PITCH = {
    'creature': 0.88,
    'child': 1.08,
    'oldman': 0.97,    # a shade down: weight, not growl
    'oldlady': 1.02,   # a shade up: thinner with age
}

# ---- What a speaker is called on screen when a caption shows who is talking.
# The narrator and the protagonist are blank on purpose: a badge on every line is noise.
SPEAKER_NAMES = {
    'nar': '', 'you': '', 'man': '', 'lady': 'HER',
    'oldman': 'THE OLD MAN', 'oldlady': 'THE OLD WOMAN',
    'creature': 'THE THING', 'child': 'CHILD', 'ally': 'ALLY',
    'family': 'FAMILY', 'stranger': 'VOICE', 'official': 'RECORDING',
}

# ---- WHICH PERMANENT FACE SPEAKS WITH WHICH PERMANENT VOICE.
# The faces are in src/Cast3D.ts. Keeping this map means a cast member sounds the same in every
# video, which is the whole point of having a permanent cast at all. A story casting CAST3.elias
# writes his lines as [oldman]; it does not pick a new voice for him.
CAST_VOICE = {
    # the present-day cast
    'noah': 'man', 'mira': 'lady', 'elias': 'oldman', 'rose': 'oldlady',
    'sam': 'ally', 'lily': 'child', 'dale': 'stranger',
    # the village set - the same faces in period clothes, so the same voices
    'isla': 'child', 'erik': 'child', 'tom': 'man', 'mckenzie': 'oldman',
    'agnes': 'oldlady', 'terence': 'man', 'lyra': 'child', 'matthew': 'child',
    # the three channel ghosts
    'gwoman': 'lady', 'ggrin': 'creature', 'gchild': 'child',
}
# The protagonist tag `you` is deliberately not in that map: WHICH face is `you` changes per story
# (a story about Mira casts her as `you`), and that voice follows the part, not the face.


def voice_of(cast_id: str) -> str:
    """The tag a permanent cast member speaks with. An unknown face falls back to the narrator."""
    return CAST_VOICE.get(cast_id, 'nar')


def check(voices: dict) -> list:
    """Every way a story's VOICES table can break the permanent cast. Empty list = it is fine."""
    bad = []
    for tag in LOCKED:
        want = PERMANENT[tag]
        got = voices.get(tag)
        if got is None:
            bad.append('%s is missing - the permanent cast has no %s' % (tag, tag))
        elif tuple(got)[0] != want[0]:
            bad.append('%s is recast to %s; the permanent voice is %s (policy 1A applies to voices)'
                       % (tag, tuple(got)[0], want[0]))
    seen = {}
    for tag, val in voices.items():
        seen.setdefault(tuple(val)[0], []).append(tag)
    for name, tags in seen.items():
        if len(tags) > 1:
            bad.append('%s is cast twice (%s) - two characters with one voice are one character'
                       % (name, ', '.join(sorted(tags))))
    return bad


def table() -> str:
    """The cast, printed - for tools/voices_list.py and for a quick look."""
    rows = ['  LOCKED (never recast)']
    for t in LOCKED:
        rows.append('    %-9s %-11s %.2f  %s' % (t, PERMANENT[t][0], PERMANENT[t][1], SPEAKER_NAMES.get(t) or '-'))
    rows.append('  FREE (recast per story)')
    for t in OPTIONAL:
        rows.append('    %-9s %-11s %.2f  %s' % (t, OPTIONAL[t][0], OPTIONAL[t][1], SPEAKER_NAMES.get(t) or '-'))
    return '\n'.join(rows)


if __name__ == '__main__':
    print(table())
