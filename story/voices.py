# VOICE CAST - who speaks, and how.  STORY SLOT: change the voice names, keep the tags.
#
# The tags on the LEFT (nar, you, creature, ...) are what the script keys off: a narration unit that
# starts with [creature] is spoken by the creature voice. Keep the tags and change only the voice
# names on the right, so a script written for one story still works in the next.
#
# THE REEL IS ALWAYS ONE SPEAKER. tools/tts.py forces every tag to `nar` for the vertical video.
# That is an Instagram/Shorts rule, not a style choice - do not try to work around it.
#
# List the voices actually installed on this machine before editing:
#   python3 tools/voices_list.py
#
# VOICES[tag] = (kokoro voice name, speed).  Speed 1.0 is the model's own pace; the narrator sits a
# little above it because a horror narration that is too slow reads as bored rather than calm.

VOICES = {
    # tag          voice         speed   who this is
    'nar':        ('af_nicole',   1.10),  # the narrator - the channel's voice, in every video
    'you':        ('af_bella',    1.04),  # the person the story happens to; close, frightened, quiet
    'creature':   ('am_puck',     0.98),  # ICK - the sock monster: a shrill little voice, pitched UP (story: "shrill, familiar voice")
    'child':      ('af_sky',      1.12),  # the girl as a child (age 6 and about 11): short lines only
    'ally':       ('am_adam',     1.12),  # a friend who is panicking: rushed, breathless
    'family':     ('af_heart',    1.06),  # a parent, a brother or a sister - warm, then afraid
    'stranger':   ('bm_george',   1.02),  # a neighbour, a doctor, a voice on a phone - older, careful
}

# PITCH shifts a voice WITHOUT changing how long it takes to say the line, so the timing that
# tools/build_shots.py and tools/words.py measured stays exactly right. This is what makes the
# creature wrong: a voice that is calm, and too low for the body it is coming out of.
PITCH = {
    'creature': 1.16,   # ICK: up, shrill and doll-like - the story calls it "that shrill, familiar voice"
    'child': 1.08,      # up, into a child's band
}

# SAY: how tricky written things are SPOKEN. The text on screen and in the .srt never changes.
SAY = [
    ('Ickbarr Bigelsteine', 'Ick-bar Biggle-stine'),
]

# PACE - the gaps, in seconds, that tools/tts.py puts between spoken units.
#   GAP       between two sentences inside the same beat
#   BEAT_GAP  between beats
#   CHAP_GAP  at a chapter card
# The pace is most of the fear: loosening these makes a frightening script sound like a documentary.
GAP, BEAT_GAP, CHAP_GAP = 0.30, 0.45, 0.60

# What a speaker is called on screen, when a caption shows who is talking.
# The narrator and the protagonist are left blank on purpose: a badge on every single line is noise.
SPEAKER_NAMES = {
    'nar': '', 'you': '', 'creature': 'ICK',
    'ally': 'ALLY', 'family': 'FAMILY', 'child': 'CHILD', 'stranger': 'VOICE',
}
