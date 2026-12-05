# REEL SCRIPT: "Eyeless Jack" (1080x1920, ONE speaker only, aiming ~2:45-2:53 strictly < 3:00).
# One sentence per beat so shot cuts never cross sentence boundaries (sync_check = 0 spills).
# Retells the WHOLE story: hook -> Mitch moves in with Edwin -> window thump & kidney discovery ->
# midnight reveal & escape -> Edwin aftermath -> 2009/2012 origin & folklore influences -> credit -> closing question.
BEATS = [
    # ---- TEASER (0..2)
    ("Intro", "You wake alone in the dark to a quiet rustle beside your bed."),
    (None, "Your eyes adjust, and you realize that blackness is not the room, but hollow empty eye sockets leaning inches above your pillow."),
    (None, "Let us go back to the beginning."),

    # ---- STORY RETELLING (3..17)
    (None, "A week after Mitch moved in with his brother Edwin, midnight scratching brushed his bedroom window, followed the next night by a heavy thump on the floor."),
    (None, "By morning, Edwin dropped his coffee cup in terror at a fresh slash across Mitch's left cheek."),
    (None, "At the hospital, a baffled doctor pulled back Mitch's shirt, revealing neat stitches where his left kidney had quietly vanished overnight."),
    (None, "Around midnight back in that room, Mitch woke face-to-face with a tall prowler in a black hoodie and featureless cobalt blue mask."),
    (None, "Two hollow black eye holes wept dark tar onto the blankets until Mitch grabbed his camera and flashed the bedroom white."),
    (None, "As the creature lunged for his chest, Mitch kicked it back, seized his wallet, and bolted blindly into the midnight woods."),
    (None, "Tripping hard over a buried rock, he woke once more in a hospital bed to devastating news that his brother Edwin had been killed back home."),
    (None, "Returning quietly with his parents to fetch his camera, Mitch froze beside dark stains in the hall and found his half-eaten kidney smeared in black tar."),
    (None, "Eyeless Jack began not with fiction, but with a blank-masked photograph created on DeviantArt in November two thousand nine by Pirate-Cashoo and nickteezy408."),
    (None, "Posted to 4chan in two thousand ten, it gained its organ-hunting legend from writer Azelf5000 in February two thousand twelve."),
    (None, "That nightmare blends hooded El Cucoy bogeymen, organ-theft urban legends, Silence of the Lambs, and X-Files monster lore into modern internet horror."),
    (None, "Inspired by the Eyeless Jack legend and Azelf5000's creepypasta as published online."),

    # ---- CLOSING QUESTION (15)
    (None, "Would you open your eyes, or run?"),
]

QUESTION = "Would you open your eyes, or run?"
TEASER_LAST_BEAT = 2
