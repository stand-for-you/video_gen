# VOICE CAST - who speaks, and how.
#
# THE SIX PERMANENT VOICES ARE NOT IN THIS FILE. They live in tools/voicecast.py, because they belong
# to the channel and not to this story - the same law that keeps the cast's faces fixed (policy 1A):
#
#     nar      af_nicole   the narrator, a woman - in every single video
#     you      af_bella    the main lady character; the person the story happens to
#     man      am_echo     the main male character
#     lady     af_nova     the second adult woman
#     oldman   am_santa    the channel's old man
#     oldlady  bf_lily     the channel's old woman
#
# This file is the STORY SLOT on top of them: add the voices this story needs, and recast the free
# layer (creature, child, ally, family, stranger, official) as the story requires.
#
# DO NOT overwrite one of the six. tools/selftest.py fails if you do, and so does
# `python3 tools/voices_list.py --check`.
#
# The tags on the LEFT are what the script keys off: a narration unit that starts with [oldman] is
# spoken by the old man. Keep the tags and change only what is around them, so a script written for
# one story still works in the next.
#
# THE REEL IS ALWAYS ONE SPEAKER. tools/tts.py forces every tag to `nar` for the vertical video.
# That is an Instagram/Shorts rule, not a style choice - do not try to work around it.
#
# Hear the whole menu before adding anybody:  python3 tools/voice_audition.py
# Check what is actually installed:           python3 tools/voices_list.py --check
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'tools'))
from voicecast import PERMANENT, OPTIONAL                      # noqa: E402
from voicecast import PITCH as BASE_PITCH                      # noqa: E402
from voicecast import SPEAKER_NAMES as BASE_NAMES              # noqa: E402

# VOICES[tag] = (kokoro voice name, speed). The six come first and are not to be touched; put this
# story's own people after them.
VOICES = {
    **PERMANENT,
    **OPTIONAL,
    # ---- this story's extra voices go here, e.g.
    # 'radio': ('bm_daniel', 1.00),
}

# PITCH shifts a voice WITHOUT changing how long it takes to say the line, so the timing that
# tools/build_shots.py and tools/words.py measured stays exactly right. This is what makes the
# creature wrong: a voice that is calm, and too low for the body it is coming out of.
PITCH = {**BASE_PITCH}

# What a speaker is called on screen, when a caption shows who is talking.
# The narrator and the protagonist are left blank on purpose: a badge on every single line is noise.
SPEAKER_NAMES = {**BASE_NAMES}

# SAY: how tricky written things are SPOKEN. The text on screen and in the .srt never changes.
SAY = [
    ('Glenmont', 'Glenmont'),
]

# PACE - the gaps, in seconds, that tools/tts.py puts between spoken units.
#   GAP       between two sentences inside the same beat
#   BEAT_GAP  between beats
#   CHAP_GAP  at a chapter card
# The pace is most of the fear: loosening these makes a frightening script sound like a documentary.
GAP, BEAT_GAP, CHAP_GAP = 0.30, 0.45, 0.60
