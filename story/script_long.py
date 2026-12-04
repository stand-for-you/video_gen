# LONG VIDEO SCRIPT: "The Backrooms" (Scroll Kaos, Kit o)
# One sentence/unit per beat so shot cuts never cross sentence boundaries (sync_check = 0 spills).
# Covers: hook teaser -> Gary Johnston clinic noclip -> endless yellow maze & creature encounter
# -> 2018/2019 origins -> three mythos camps -> labyrinth, literary, purgatory, noclip & existential influences -> closing question.
BEATS = [
    # ---- TEASER (0..5, fast cuts <= 2.2 s, ends on open question + turn line)
    ("Intro", "If you slip out of reality in the wrong place, you will never come back."),
    (None, "Right now, something in the yellow rooms has already heard you breathing."),
    (None, "Heavy footsteps slap across damp carpet just around the next blind corner, followed by a wet, animalistic snarl."),
    (None, "Six hundred million square miles of buzzing fluorescent office walls wait with no windows and no exit."),
    (None, "How could a waiting room wall swallow a man whole?"),
    (None, "Let us go back to the beginning."),

    # ---- CHAPTER 1: 12:15 PM (Johnson County Community Health Clinic) (6..11)
    ("12:15 PM", "It was twelve fifteen in the afternoon when Gary Johnston walked into the Johnson County Community Health Clinic for a routine checkup."),
    (None, "He had been to the clinic before, yet an unsettling wave of deja vu swept over him the moment his shoes touched the white tile floor."),
    (None, "Fluorescent strip lights hummed overhead above muted beige walls while a small corner screen looped dull clinic slides."),
    (None, "He passed empty blue cushioned chairs, old magazines, and children's toys, stopping at the counter where a receptionist typed on a two thousand eight Windows XP desktop."),
    (None, '[man]"I have an appointment with Doctor Pebins at twelve thirty?"'),
    (None, '[lady]"Ah, yes, Gary Johnston, I will tell the doctor, please fill out this form."'),

    # ---- CHAPTER 2: Through the Wall (The Noclip) (12..20)
    ("Through the Wall", "Gary carried the clipboard back to a blue waiting chair and began filling in his details."),
    (None, "Exhausted from almost no sleep the night before, he slumped backward to rest his tired head against the wall."),
    (None, "His skull never touched plaster."),
    (None, "Instead, his head sank straight into the solid wall behind his chair."),
    (None, "Gary sprang to his feet in terror and stared at the drywall, finding smooth beige paint with no dent and no hole."),
    (None, "Trembling, he reached out and pressed his fingertips against the wall, watching his hand clip cleanly inside."),
    (None, '[man]"What on earth was that?"'),
    (None, "When he pulled back and tried again, his fingers slipped right through, until he lost his balance on the slick tile and tumbled headfirst into the wall."),

    # ---- CHAPTER 3: Mono Yellow (Inside Level 0) (21..27)
    ("Mono Yellow", "Gary crashed face-first onto cold, damp tan carpeting that smelled sharply of rot and stale water."),
    (None, "When he pushed himself upright, the clinic was completely gone, replaced by endless empty rooms connected by open archways."),
    (None, "Sickly tan patterned wallpaper covered every partition beneath the nonstop drone of bright ceiling lights."),
    (None, "There were no windows and no exit doors anywhere, only one blue plastic school chair sitting alone in the middle of the room."),
    (None, "He spun around and shoved his palms against the wall behind him, but the surface had turned rock solid once more."),
    (None, '[man]"I need to leave."'),
    (None, "Panic took hold as Gary broke into a sprint through one open doorway after another, searching desperately for a way out."),

    # ---- CHAPTER 4: Footsteps (7-beat Monster Intro + Climax) (28..34)
    ("Footsteps", "Then, somewhere deep inside the yellow labyrinth, something shifted beneath the buzz of the lights."),   # dark
    (None, "Heavy footsteps echoed down a distant corridor, uneven and far too slow for any normal human stride."),     # wrong
    (None, "Beside the footsteps rose a wet, gurgling snarl like a furious beast hunting through the partitions."),      # loom
    (None, "Gary bolted down hallway after identical hallway as that gaunt silhouette unfolded behind him in the glare."), # over
    (None, "He ran until his chest burned, yet every desperate turn dropped him straight back beside that same lone blue school chair."), # sockets
    (None, "No one came looking for him, and no hallway led anywhere new, so Gary sank onto the damp carpet and began to weep."), # scale
    (None, "He has never left that room, and even now the wet footsteps are drawing closer as he whispers to himself, wondering who is coming."), # lunge

    # ---- CHAPTER 5: May 2019 (Origins & 4chan) (35..41)
    ("May 2019", "This haunting legend did not begin in a clinic, but as an ekphrastic horror story born from a single unsettling photograph."),
    (None, "Like Slenderman, The Rake, or the Russian Sleep Experiment, the Backrooms grew from one picture that demanded a dark explanation."),
    (None, "The crooked image of empty manilla walls and glaring strip lights first appeared anonymously in a 4chan cursed images thread on April twenty first, twenty eighteen."),
    (None, "More than a year later, on May twelfth, twenty nineteen, someone reposted that same photograph on the paranormal board /x/ in a thread asking for images that felt slightly off."),
    (None, '[stranger]"If you noclip out of reality in the wrong areas, you will end up in the Backrooms, with old moist carpet, mono yellow madness, humming lights, and six hundred million square miles of empty rooms."'),
    (None, '[stranger]"Heaven save you if you hear something wandering around nearby, because it has surely heard you."'),
    (None, "Within days, that brief warning exploded across /x/ and /r/Greentext, inspiring yourdndguy's clinic tale on May eighteenth and eerie wandering corridor animations online."),

    # ---- CHAPTER 6: Three Camps (The Mythos Fractures) (42..47)
    ("Three Camps", "As the mythos expanded, contributors split into three distinct camps, almost like rival religious denominations."),
    (None, "Orthodox purists on r/Truebackrooms reject extra levels and cataloged beasts, arguing that naming the danger steals its cosmic Lovecraftian dread."),
    (None, "To them, the terror lies in infinite mono-yellow uniformity, echoing classic haunted yellow tales and unseen presences left to the reader's mind."),
    (None, "A second camp formed the three-level system in June twenty nineteen, descending from yellow offices into dark industrial concrete and deadly piped halls."),
    (None, "A third school embraced extended lore with infinite levels, exploratory groups, and countless creatures limited only by imagination."),
    (None, "Yet nobody has ever verified where the original photograph was actually taken, whether inside a quiet building in Montana or generated by an early computer algorithm."),

    # ---- CHAPTER 7: No Clip (Influences & Existential Sting) (48..52)
    ("No Clip", "The nightmare taps into fears as old as Greek myth, when warriors lost inside King Minos's labyrinth were hunted by the Minotaur."),
    (None, "Modern storytellers drew from the same well, from Stephen King's endless hotel halls in The Shining and 1408 to the looping traps of The Matrix and The Blair Witch Project."),
    (None, "It also mirrors religious purgatory or limbo, an endless featureless waiting room suspended outside time between heaven and hell."),
    (None, "Its very name comes from John Carmack's classic video game command noclip, which lets players bypass collision and walk through solid walls as if our world were a simulation."),
    (None, "And the bleakest theory asks whether the first poster uploaded that empty office simply as dark irony, portraying a wasted life trapped forever in a joyless corporate cubicle prison."),

    # ---- CREDIT + CLOSING QUESTION (53..54 -> Wait: 54 beats = 0..53!)
    ("The Question", "This story was inspired by The Backrooms internet folklore from 4chan's paranormal board, and Gary Johnston's clinic creepypasta as published online."),
    (None, "Would you run, or stay hidden?"),
]

QUESTION = "Would you run, or stay hidden?"
TEASER_LAST_BEAT = 5
END_SCREEN_S = 20.0
