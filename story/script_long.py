# LONG VIDEO SCRIPT: "Eyeless Jack" (Scroll Kaos, Kit p)
# One sentence/unit per beat so shot cuts never cross sentence boundaries (sync_check = 0 spills).
# Full story: bedroom darkness hook -> Mitch moving in with Edwin -> night rustling & cheek gash / kidney surgery ->
# midnight encounter & 7-beat Monster Intro -> flight through woods, hospital news & Edwin aftermath ->
# 2009 DeviantArt / 2010 4chan / 2012 Creepypasta origins -> folklore, literary & visual influences -> closing question.
BEATS = [
    # ---- TEASER (0..5, fast <= 2.4s cuts, ends on turn line)
    ("Intro", "You wake alone in the dark, disturbed by the faintest noise right beside your bed."),
    (None, "You strain your ears through dead silence, listening to something deliberately holding every sound back so it can hunt."),
    (None, "At first you think you are only staring upward into the empty blackness of your bedroom ceiling."),
    (None, "Then your eyes adjust, and terror strikes as you realize that blackness is the empty void inside two hollow eye sockets leaning over your bed."),
    (None, "A thick dark substance drips down a featureless blue mask beneath a black hoodie."),
    (None, "Let us go back to the beginning."),

    # ---- CHAPTER 1: Edwin's House (Mitch moves in + Night 1 rustling) (6..10)
    ("Edwin's House", "My name is Mitch, and before this happened, I never believed a word about ghosts or the paranormal."),
    (None, "A week after my house was foreclosed, I finished unpacking my boxes at my brother Edwin's home."),
    (None, "We had not lived under the same roof for ten years, so Edwin welcomed me happily before I turned in to sleep."),
    (None, "A week later, around one in the morning, sharp rustling noises brushed against my outer wall and window."),
    (None, "Certain it was only a raccoon in the bushes, I rolled over and mentioned it lightly to Edwin at breakfast."),

    # ---- CHAPTER 2: Open Window (Night 2 thump + Cheek gash + Missing kidney) (11..18)
    ("Open Window", "The very next night, I heard my bedroom window slide open followed by a heavy thump on the wooden floor."),
    (None, "I bolted upright and scanned every corner of the darkened room, finding nobody inside."),
    (None, "At breakfast the following morning, Edwin took one look at my face and dropped his coffee mug onto the floor."),
    (None, "He held up a hallway mirror, showing a long crimson cut sliced across my left cheek."),
    (None, "At the hospital, the doctor assumed I had hurt myself sleepwalking until he lifted my shirt and saw fresh surgical stitches along my side."),
    (None, '[oldman]"You somehow lost your left kidney last night, Mitch, and we cannot explain how."'),
    (None, '[man]"How could anyone open a window, close a wound, and disappear without waking me?"'),
    (None, "Nothing in the house felt safe when I returned to Edwin's that evening, exhausted and terrified."),

    # ---- CHAPTER 3: No Eyes (7-beat Monster Intro + Midnight Escape + Hospital News) (19..29)
    ("No Eyes", "Around midnight, a wet chill pulled me out of sleep in the pitch-black bedroom."),                         # dark
    (None, "Something in a black hoodie stood motionless beside the window before tilting its head slightly toward my pillow."), # wrong
    (None, "It rose smoothly above the foot of the bed until its towering silhouette blocked the pale moonlight."),          # loom
    (None, "Its masked face bent down inches from mine, wearing a dark blue shell with no nose, no mouth, and empty black sockets."), # over
    (None, "Thick black fluid welled inside those hollow eye holes and ran silently toward the blankets."),                # sockets
    (None, "My fingers brushed the camera waiting on my mantel, and in one desperate flash I caught the tall figure in cold white glare."), # scale
    (None, "Instantly the creature lunged forward with outstretched claws, forcing me to kick wildly at its mask to break free."), # lunge
    (None, "I snatched my wallet off the dresser and sprinted blindly out the front door into the freezing woods."),
    (None, "Running between dark pine trunks, my foot caught a jagged root and my head slammed hard before everything went black."),
    (None, "I woke again in a hospital bed, where the same doctor gently warned that my parents were driving down to collect me."),
    (None, '[oldman]"Your brother Edwin was attacked at the house last night, Mitch, and he did not survive."'),

    # ---- CHAPTER 4: The Hallway (Return to the house + Dark discovery) (30..33)
    ("The Hallway", "My parents drove me quietly back to Edwin's silent house so I could gather my camera and remaining bags."),
    (None, "In the dim upstairs hallway outside my bedroom door, dark glistening trails stained the floorboards where Edwin had fallen."),
    (None, "Frozen in shock beside my room, I picked up a small dark-stained wrapper streaked with thick black fluid and hurried straight to the car without saying a word."),
    (None, "Only behind the locked car door did I realize the monster had left behind my own half-eaten kidney coated in black tar."),

    # ---- CHAPTER 5: November 2009 (Creation, DeviantArt, 4chan, Azelf5000) (34..40)
    ("November 2009", "Long before Mitch's story circulated online, the figure known as Eyeless Jack began with a single chilling photograph."),
    (None, "Known across creepypasta folklore as an organ-hunting entity in a dark blue mask, Jack took root as an ekphrastic story inspired by an older image."),
    (None, "DeviantArt creators Pirate-Cashoo and nickteezy408 first produced that nameless blank-mask portrait on November nineteenth, two thousand nine."),
    (None, "On June seventh, two thousand ten, a user named Arnon posted it inside a nightmare fuel collage on 4chan's video game board /v/."),
    (None, "Only on February twenty fifth, two thousand twelve did writer Azelf5000 attach the first-person Mitch and Edwin encounter on Creepypasta."),
    (None, "A month later, narrator Mrcreepypasta brought the tale to YouTube, turning the silent masked prowler into a lasting internet legend."),
    (None, "Years afterward, Azelf5000 voluntarily deleted the original post following the removal of Jeff the Killer, though the character never faded."),

    # ---- CHAPTER 6: El Cucoy (Folklore, Organ Theft & Horror Influences) (41..47)
    ("El Cucoy", "Hooded prowlers in the dark echo centuries of European folklore, from grim reapers to the Spanish bogeyman El Cucoy."),
    (None, "Even artist Francisco Goya painted El Coco as a shrouded shape peering over fearful sleepers in the night."),
    (None, "Stitched incisions and missing kidneys tap straight into classic urban legends of drugged travelers waking up after black-market organ theft."),
    (None, "Meanwhile, the cannibalistic appetite recalls Hannibal Lecter's infamous boast in Silence of the Lambs and The X-Files villain Eugene Tooms."),
    (None, "Naming the killer Jack alongside implied surgical skill also links back to the Victorian mystery of Jack the Ripper."),
    (None, "And while Batman's Court of Owls shares the oval-eyed mask, those comics debuted after two thousand nine, shaping only later fan art."),
    (None, "Instead, scholars trace those sloping shoulders and cavernous dark sockets to Jack Skellington and classic depictions of grey aliens."),

    # ---- CHAPTER 7: The Question (Credit + Closing Question) (48..49)
    ("The Question", "This story was inspired by the two thousand nine DeviantArt origin by Pirate-Cashoo and nickteezy408 and Azelf5000's Eyeless Jack creepypasta as published online."),
    (None, "Would you open your eyes, or run?"),
]

QUESTION = "Would you open your eyes, or run?"
TEASER_LAST_BEAT = 5
END_SCREEN_S = 20.0
