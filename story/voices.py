# Character voices for the LONG video only (every Reel is strictly narrator alone).
VOICES = {
    'nar':      ('af_nicole',   1.08),  # Female Nicole - Classic horror & creepypasta narrator
    'you':      ('af_bella',    1.04),  # Female Bella - Intimate, terrified whispered protagonist
    'creature': ('am_puck',     0.95),  # Puck - Sinister calm entity / Ickbarr
    'child':    ('af_sky',      1.15),  # Sky - Young 6-year-old protagonist dialogue
    'ally':     ('am_adam',     1.12),  # Adam - Panicked friend / ally
    'family':   ('af_heart',    1.06),  # Heart - Mother
    'stranger': ('bm_george',   1.02),  # George - Mature eerie warning voice
}
PITCH = {'creature': 0.88, 'child': 1.08}
SAY = [('Ickbarr', 'Ick-bar'), ('Bigelsteine', 'By-gull-stine')]
GAP, BEAT_GAP, CHAP_GAP = 0.30, 0.45, 0.60
ROLE = {
    'nar': 'you', 'you': 'you', 'creature': 'creature',
    'ally': 'ally', 'family': 'family', 'child': 'child', 'stranger': 'stranger',
}
SPEAKER_NAMES = {
    'nar': '', 'you': '', 'creature': 'ICKBARR',
    'ally': 'ALLY', 'family': 'MOM', 'child': 'CHILD', 'stranger': 'VOICE',
}
