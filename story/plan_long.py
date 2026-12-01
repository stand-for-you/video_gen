# Scene plan for the LONG video of "The Lion Cage" (kit s): one entry per spoken sentence (the sync law), in order.
# Format: "set/framing key=value key=value" (framing: w waist bust close detail). Lists are expanded by story/expand.py.
# Time of day: the morning is 'day', the closing horn 'dusk', from the lamps going out 'night', the last morning 'dawn'.
P = [
# --- teaser
["thingout/w walt=1 gate=0.4 open=0.5 lions=stand", "gate/waist gate=0.4", "walt/bust wpose=reach"],   # 0 zookeeper in the lion cage
["gate/detail gate=0.4"],                                                                              # 1 Fast.
["chase/w", "lions/waist lions=stand", "chase/waist yaw=0.35"],                                                                # 2 the thing that walks this zoo
["pellend/w tod=night walk=0", "handwrap/detail tod=night", "lily/waist tod=night yaw=0.5"],                                         # 3 a long grey hand
["handwrap/close tod=night wrap0=0.3 wrap1=1"],                                                      # 4 wraps twice
["cage/w cls=1 gate=0.2"],                                                                         # 5 eight minutes to five
["cagein/w cls=1 gate=0.6", "gate/waist gate=0.25", "walt/waist", "youcage/bust cls=1"],          # 6 Walt steps back, looks at you
["zoosign/w tod=dusk cm=pull"],                                                                      # 7 let us go back
# --- the ranger (day)
["busmorning/w tod=day", "entrance/w"],                                                              # 8 the bus at the gates
["waltgate/w bus=0"],                                                                                # 9 Walt was waiting
["waltgate/waist"],                                                                                  # 10 thirty years
["waltgate/bust kid=you", "waltgate/waist more=1 yaw=0.5"],                                          # 11 animal crackers
["entrance/waist yaw=-0.3"],                                                                         # 12 he said the same thing
["waltgate/bust say=1 yaw=-0.4"],                                                                    # 13 "Stay with your group, buddy."
["giraffes/w"],                                                                                      # 14 every animal moved away
["giraffes/waist line=0 yaw=0.3"],                                                                   # 15 the giraffes backed away
["goats/w"],                                                                                         # 16 the goats hid
["parrots/w"],                                                                                       # 17 the parrots
["pell/w tod=day"],                                                                                  # 18 the new chaperone
["pell/waist yaw=0.3", "badge/bust", "badge/detail"],                                                # 19 grey coat, bun, smile, badge
["lineback/w tod=day zombie=0", "handwrap/detail tod=day"],                                         # 20 she held the last hand
# --- the empty seat
["entrance/w tod=day cm=crane yaw=0.5"],                                                             # 21 every year the fourth grade
["seat/w empty=1"],                                                                                  # 22 one empty seat
["busin/w empty=1"],                                                                                 # 23 nobody remembers
["busback/w empty=1"],                                                                               # 24 not even the parents
["busin/waist danny=1"],                                                                             # 25 Danny
["busin/bust danny=1 yaw=0.2", "drawing/w"],                                                         # 26 he drew you a lion
["seat/waist empty=1 yaw=0.3", "busin/w empty=1 yexpr=sad yaw=-0.25"],                               # 27 his seat was empty
["drawing/waist"],                                                                                   # 28 you still have the drawing
["zoosign/w", "lamps/w tod=dusk horn=0", "linewalk/w tod=dusk zombie=0 pell=0"],                     # 29 credit
["you/waist tod=dusk yexpr=determined", "cage/w gate=0.3 yaw=0.3", "gate/waist gate=0.15 yaw=-0.3"], # 30 you are watching
["walt/waist wpose=raise"],                                                                          # 31 four fingers
["walt/bust wpose=point yaw=0.3"],                                                                   # 32 points, taps the gate
["youcage/bust cls=1 yaw=0.3"],                                                                    # 33 seven rules
["gate/close gate=0 yaw=0.2"],                                                                       # 34 until that gate opens
["lamps/w tod=night off=7", "fence/w"],                                                              # 35 one more exhibit
["claws/w row=0 pell=0"],                                                                            # 36 not on the map
# --- rule one (dusk)
["horn/w tod=dusk horn=0"],                                                                          # 37 Rule one.
["horn/waist horn=1 yaw=0.3"],                                                                       # 38 do not let it finish
["lamps/w horn=1 yaw=0.3", "horn/bust horn=1"],                                                      # 39 five o'clock horn
["lamps/waist horn=1 yaw=-0.3", "horn/w horn=1 yaw=-0.4"],                                           # 40 a speaker on every lamp post
["linewalk/w tod=dusk horn=1 zombie=1", "pellend/w tod=dusk"],                                       # 41 starts to follow her
["you/waist ypose=cover yexpr=fear yaw=0.3"],                                                        # 42 covering your ears
["feet/w horn=1"],                                                                                   # 43 up through your shoes
["you/bust yexpr=determined hum=1 tremble=0.4", "gorilla/w"],                                        # 44 you hum
["you/close yexpr=determined tremble=0.5 yaw=-0.3"],                                                 # 45 keep humming
["gorilla/waist yaw=0.3"],                                                                           # 46 Jonah next to you
["gorillapov/w"],                                                                                    # 47 laughing at the gorilla
["horn/w horn=0 yaw=0.6"],                                                                           # 48 the horn ends
["gorilla/bust jexpr=calm jpose=idle"],                                                              # 49 Jonah stops laughing
["gorillapov/waist jexpr=calm jpose=idle", "you/w jonah=1 jexpr=calm jpose=idle yaw=0.4"],           # 50 face smooth and empty
["turnback/w turn=0"],                                                                               # 51 he walks to the back
["lineback/w tod=dusk"],                                                                             # 52 so does everyone else
["linewalk/w tod=dusk walk=0 yaw=0.35"],                                                             # 53 twenty-one kids
["pellend/w", "pellend/bust walk=0 yaw=0.3"],                                                        # 54 Ms. Pell smiles
# --- rule two
["lineback/w tod=dusk yaw=0.4"],                                                                     # 55 Rule two.
["lineback/waist"],                                                                                  # 56 never be last
["linewalk/w tod=dusk yaw=-0.3"],                                                                    # 57 the line starts to walk
["zoosign/waist tod=dusk"],                                                                          # 58 not to the exit
["linewalk/waist tod=dusk yaw=0.5"],                                                                 # 59 deeper into the zoo
["lineback/bust", "feet/w tod=dusk yaw=0.4"],                                                        # 60 eyes on the shoes
["lineback/waist yaw=-0.35"],                                                                        # 61 count the kids behind you
["pellend/waist yaw=-0.3"],                                                                          # 62 there must always be one
["pellend/bust"],                                                                                    # 63 the last kid belongs to her
["lily/waist"],                                                                                      # 64 Lily is last
["lily/bust", "lily/w yaw=0.4"],                                                                     # 65 strawberry gum
["handwrap/w wrap0=0 wrap1=0.6"],                                                                    # 66 fingers close around her hand
["handwrap/detail yaw=0.4"],                                                                         # 67 far too long
["handwrap/close wrap0=0.5 wrap1=1 yaw=-0.4"],                                                       # 68 twice
["lily/waist lexpr=calm yaw=-0.4"],                                                                  # 69 does not pull away
["lily/bust lexpr=smile yaw=0.3"],                                                                   # 70 She smiles.
["lampsoff/w offAt=0.2", "lampsoff/waist offAt=-1.5 yaw=0.4"],                                       # 71 the lamps switch off
["linewalk/w tod=night walk=0"],                                                                     # 72 the line stops
["pellwalk/w", "pellwalk/waist pz=1.6 yaw=0.3"],                                                     # 73 she walks up the line
["pellwalk/bust lean=1 pz=1.4"],                                                                     # 74 she stops in front of you
["pellclose/waist still=1"],                                                                         # 75 keep your face smooth
["pellclose/bust"],                                                                                  # 76 she leans in
["pellclose/close still=1 yaw=0.3", "lions/w tod=night lions=lie"],                                  # 77 a cage nobody cleaned
["pellend/w tod=night yaw=0.4"],                                                                     # 78 she takes Lily's hand again
# --- rule three
["lizhouse/w walk=0"],                                                                               # 79 Rule three.
["tank/w"],                                                                                          # 80 do not look at the glass
["lizhouse/w yaw=0.3"],                                                                              # 81 the line walks in
["lizhouse/waist cm=pan"],                                                                           # 82 warm and dark, every wall glass
["croc/w"],                                                                                          # 83 snakes, lizards, a crocodile
["tank/waist", "croc/waist yaw=0.3"],                                                                # 84 pressed into the far corner
["glassghost/w"],                                                                                    # 85 the glass shows everything
["glassghost/waist cm=truck"],                                                                       # 86 The kids.
["glassghost/bust yaw=0.3"],                                                                         # 87 You.
["glassghost/close yaw=-0.2"],                                                                       # 88 And her.
["tiles/w"],                                                                                         # 89 do not look at her reflection
["glassghost/w look=1 yaw=0.25"],                                                                    # 90 not wearing a grey coat
["glassghost/waist look=1 yaw=-0.3"],                                                                # 91 not a person at all
["glassghost/bust look=1 cm=push yaw=-0.1"],                                                         # 92 it looks back
["tiles/waist"],                                                                                     # 93 count the floor tiles
["tiles/bust"],                                                                                      # 94 Blue, white, blue, white.
["croc/waist roll=1 line=1 yaw=-0.2", "croc/close roll=1"],                                          # 95 the crocodile's eye rolls
["croc/bust eye=1 shutAt=0.3"],                                                                    # 96 it shuts tight
# --- rule four
["cafe/w"],                                                                                          # 97 Rule four.
["goat/w gpose=shake"],                                                                              # 98 never feed anything
["cafe/w yaw=0.3"],                                                                                  # 99 past the cafe
["cafe/waist", "hale/w", "hale/waist yaw=0.3"],                                                      # 100 the grown-ups behind the window
["hale/bust"],                                                                                       # 101 Mrs. Hale looks at you
["cafe/bust yaw=-0.3"],                                                                              # 102 the only kid whose eyes move
["hale/close hexpr=shock"],                                                                          # 103 She sees you.
["hale/waist hexpr=sad yaw=-0.3"],                                                                   # 104 she puts down her cup
["cafe/waist drop=1 hstand=1 yaw=0.2"],                                                              # 105 pulls down the blind
["cafe/waist pre=1 drop=1 yaw=-0.2"],                                                                # 106 Then the next.
["cafe/bust pre=2 drop=1"],                                                                          # 107 And the next.
["cafe/w pre=3 line=0 yaw=-0.4"],                                                                    # 108 They know.
["hale/bust hexpr=sad yaw=0.2"],                                                                            # 109 Of course they know.
["busin/w tod=day yaw=0.3", "entrance/w tod=day yaw=-0.5"],                                          # 110 every grown-up went on this trip
["hale/bust pre=3 yaw=0.3"],                                                                         # 111 Mrs. Hale did too
["hale/close hexpr=smile pre=3", "busmorning/w tod=day yaw=0.3"],                                    # 112 the best day of her life
["seat/bust empty=1"],                                                                               # 113 who sat in the empty seat
["barn/w"],                                                                                          # 114 past the petting barn
["goat/w gpose=reach yaw=0.3"],                                                                      # 115 a goat pushes its face through
["goat/waist gpose=shake"],                                                                          # 116 It is shaking.
["goat/w gpose=shake cm=pull yaw=-0.5"],                                                             # 117 never felt so alone
["goat/bust cracker=1 gpose=shake", "waltgate/bust tod=day yaw=0.4"],                                # 118 the animal cracker
["goat/close cracker=1 gpose=reach"],                                                                # 119 the goat takes it
["pellend/bust tod=night yaw=-0.4"],                                                                 # 120 You should not have.
["pellend/waist tod=night walk=0 yaw=0.5"],                                                          # 121 it belongs to her
["goat/close gpose=chew yaw=0.3"],                                                                   # 122 The goat chews.
["goat/waist gpose=stand yaw=0.4"],                                                                  # 123 It stops shaking.
["goat/bust gpose=scream yaw=-0.3"],                                                                 # 124 it screams
["scream/w"],                                                                                        # 125 every animal screams
["scream/waist wolves=1 gorilla=1"],                                                                 # 126 monkeys, birds, wolves
["barn/waist walk=0 yaw=0.3"],                                                                       # 127 The line stops.
["heads/w"],                                                                                         # 128 heads turn to you
["heads/bust turn=1"],                                                                               # 129 Even Jonah.
["pellend/w tod=night walk=0 yaw=-0.5", "handwrap/detail tod=night wrap0=1 wrap1=0.1"],              # 130 she lets go of Lily's hand
# --- rule five
["nh/w"],                                                                                            # 131 Rule five.
["nh/waist"],                                                                                        # 132 if something touches you, freeze
["nh/w yaw=0.2 z0=-3.5"],                                                                            # 133 the line goes in
["nh/waist alone=1", "nh/w alone=1 yaw=-0.2"],                                                       # 134 red lights along the floor
["bats/w"],                                                                                          # 135 bats and owls
["nh/bust alone=1"],                                                                                 # 136 you lose the line
["nh/w z0=-6 you=-1 yaw=-0.15"],                                                                     # 137 shoes shuffling ahead
["nh/waist alone=1 thing=1 tz=2.2 yaw=0.2"],                                                         # 138 behind you, not shoes
["nh/w alone=1 thing=1 tz=1.2 hy=0.6"],                                                              # 139 soft and slow, dragging
["nh/bust alone=1 still=1 yaw=0.25"],                                                                # 140 Do not run.
["nh/waist alone=1 thing=1 tz=0.8 tpose=stalk yaw=-0.25"],                                           # 141 running is how prey moves
["nh/waist alone=1 still=1 tremble=0.3 yaw=0.4"],                                                    # 142 stand still
["feather/bust touch=cheek"],                                                                        # 143 brushes your cheek
["nh/w alone=1 still=1 thing=1 tx=-0.5 tz=-1.9 trot=0.3 tpose=loom yaw=0.05"],                                                              # 144 like a feather
["feather/bust touch=neck yaw=-0.25"],                                                               # 145 your neck
["feather/close touch=ear yaw=-0.1"],                                                                # 146 your ear
["feather/waist breath=1"],                                                                          # 147 cold breath
["cage/waist tod=night walt=0 lions=lie yaw=0.3"],                                                        # 148 smells like that cage
["nh/waist alone=1 still=1 thing=1 tx=-0.42 tz=-1.75 trot=0.2 tpose=loom yaw=-0.05"],                                                                # 149 it waits beside your ear
["bats/w wrap=1 yaw=0.2", "bats/waist wrap=1 yaw=-0.2"],                                             # 150 the bats fold their wings
["nh/w alone=1 flicker=1 yaw=0.3"],                                                                  # 151 the red lights flicker
["feather/waist away=1 yaw=0.2"],                                                                    # 152 the soft thing pulls away
["nh/w alone=1 dooropen=1 yaw=-0.3"],                                                                # 153 the far door bangs open
# --- rule six
["fence/w"],                                                                                         # 154 Rule six.
["kidrow/w"],                                                                                        # 155 when she counts heads
["fence/w line=1 yaw=0.3", "fence/waist"],                                                           # 156 a fence nobody goes past
["fence/bust", "fence/close yaw=-0.2"],                                                              # 157 the rusty sign
["fence/detail"],                                                                                    # 158 nineteen eighty-eight
["kidrow/w row=0 pell=0 yaw=0.3", "claws/w row=0 pell=0", "claws/waist row=0 pell=0 yaw=-0.3"],      # 159 the dead enclosure
["kidrow/w yaw=-0.3", "count/w"],                                                                    # 160 a row along the moat
["count/waist"],                                                                                     # 161 she speaks
["count/bust"],                                                                                      # 162 "Head count."
["count/w ppose=point yaw=0.3"],                                                                     # 163 she points at each kid
["count/waist ppose=point answered=3 yaw=-0.25"],                                                    # 164 One, two, three.
["kidrow/waist answered=5"],                                                                         # 165 each kid answers
["kidrow/bust answered=6 yaw=-0.2"],                                                                 # 166 Jonah says here
["kidrow/waist answered=9 yaw=0.4"],                                                                 # 167 Lily says here
["count/bust ppose=idle yaw=0.3"],                                                                   # 168 her voice is soft
["kidrow/w grow=[0.6,1.0] yaw=0.15", "claws/waist grow=[1.0,1.4] yaw=0.3"],                         # 169 her shadow grows
["count/waist ppose=point prot=-0.3 yaw=0.45"],                                                      # 170 She points at you.
["youcount/bust"],                                                                                   # 171 Twenty-two.
["youcount/close"],                                                                                  # 172 Do not answer.
["youcount/waist yaw=0.3"],                                                                          # 173 not even breathe
["count/w ppose=idle yaw=-0.45"],                                                                    # 174 She waits.
["count/waist ppose=reach px=0.7 pz=-1.3", "youcount/waist ppose=reach px=0.7 pz=-1.4 yaw=-0.3"],    # 175 holds out her hand
["pellhand/w glove0=0 glove1=1 open0=0 open1=0"],                                                    # 176 The glove slides off.
["pellhand/waist glove0=1 glove1=1 yaw=0.3"],                                                        # 177 no skin underneath
["pellhand/bust glove0=1 open0=0 open1=0.3", "pellhand/close glove0=1 open0=0.3 open1=0.7 yaw=-0.3", "pellhand/detail glove0=1 open0=0.7 open1=1 yaw=0.3"],  # 178 umbrella fingers open
["beam/w you=1"],                                                                                    # 179 Now look up.
["beam/w yaw=0.3", "beam/waist"],                                                                    # 180 the flashlight beam
["catout/w"],                                                                                        # 181 the big cat house
# --- rule seven
["catout/waist yaw=0.3"],                                                                            # 182 Rule seven.
["gate/waist gate=0.4 tod=night yaw=0.35"],                                                          # 183 Get in.
["gate/bust gate=0.4 tod=night"],                                                                    # 184 Fast.
["horn/w tod=night horn=1 off=7 yaw=0.2"],                                                           # 185 the second horn
["horn/bust tod=night horn=1 off=7 yaw=-0.3"],                                                       # 186 The last one.
["zoosign/w tod=night yaw=0.3"],                                                                     # 187 every gate locks
["dash/w"],                                                                                          # 188 So you run.
["dash/waist"],                                                                                      # 189 Not to the exit.
["catout/w you=1"],                                                                                  # 190 Towards the light.
["nh/waist alone=1 dooropen=1 yaw=0.15 hy=0.25"],                                                         # 191 past the night house
["cafe/w pre=3 line=0 run=1 yaw=0.4"],                                                               # 192 past the cafe
["barn/w line=0 gpose=still run=1 yaw=-0.3", "goat/waist gpose=still yaw=0.5"],                      # 193 past the barn, the goat still
["chase/w open=0.6"],                                                                                # 194 she is not walking any more
["chase/waist"],                                                                                     # 195 coming fast
["chase/w cm=drop yaw=0.5"],                                                                         # 196 too many feet
["catout/waist you=1 yaw=-0.3"],                                                                     # 197 the big cat house
["gate/w gate=0.35 tod=night", "walt/waist wpose=reach tod=night yaw=-0.3"],                         # 198 Walt holds the gate open
["lions/w lions=stand tod=night yaw=0.3"],                                                           # 199 four lions on their feet
["gate/waist gate=0.35 you=1 tod=night yaw=-0.2"],                                                   # 200 you squeeze through
["gate/bust slam=1 you=1 tod=night"],                                                                # 201 he slams the gate, the bolt
["thing/w lions=roar open=0.8 tpose=loom"],                                                          # 202 the lions roar
["lions/waist lions=roar shake=1 tod=night yaw=-0.3"],                                               # 203 the windows shake
["thingout/w open=0.6 tpose=stand"],                                                                 # 204 She stops.
["thingout/waist back=1 yaw=0.4"],                                                                   # 205 she backs away
["thing/bust tpose=crouch open=0.3 lions=roar yaw=0.3"],                                             # 206 she looks afraid
["giraffes/w tod=day yaw=-0.4"],                                                                     # 207 every animal moved away
["goats/w tod=day yaw=0.4"],                                                                         # 208 never scared of you
["pell/waist tod=day yaw=-0.3"],                                                                     # 209 scared of her
["glassghost/w yaw=-0.4"],                                                                           # 210 copying things for a long time
["badge/bust tod=day yaw=0.4"],                                                                      # 211 a coat, a smile, a voice
["claws/w row=0 pell=0 yaw=0.4"],                                                                    # 212 Ashbury built a cage for her
["kidrow/w row=0 pell=0 fence=1 yaw=-0.4"],                                                          # 213 she never went in
["lions/waist lions=lie tod=night yaw=-0.15 hy=0.35"],                                                                  # 214 one animal she never copied
["lions/w lions=roar tod=night yaw=0.12 hy=0.6"],                                                        # 215 the loudest roar
["pellend/w tod=night walk=0 yaw=0.6"],                                                              # 216 never the chaperone
["thingout/w open=0.8 yaw=-0.4"],                                                                    # 217 she is the exhibit
["shoulder/w thing=1"],                                                                              # 218 stay behind the lions
["shoulder/waist"],                                                                                  # 219 Do not move.
["shoulder/bust yaw=0.3"],                                                                           # 220 a hand on your shoulder
["shoulder/close yaw=-0.2"],                                                                         # 221 shaking too
["walt/bust tod=night wexpr=sad yaw=-0.3"],                                                          # 222 "Every year, I get one."
# --- morning
["dawn/w"],                                                                                          # 223 grey, then gold
["dawn/waist you=1", "coat/w"],                                                                      # 224 an empty grey coat
["busin/w yawn=1 full=1 tod=dawn"],                                                                  # 225 everybody is yawning
["busin/waist yawn=1 full=1 tod=dawn yaw=0.3"],                                                      # 226 nobody remembers
["busin/bust full=1 tod=dawn yaw=-0.3"],                                                             # 227 Jonah is fine.
["busback/waist full=1 tod=dawn"],                                                                   # 228 Lily is fine.
["busback/w full=1 hale=1 tod=dawn"],                                                                # 229 Mrs. Hale counts the class
["busback/bust full=1 hale=1 tod=dawn yaw=0.2"],                                                     # 230 Twenty-two.
["busin/w full=1 tod=dawn yaw=0.1", "busmorning/w tod=dawn"],                                       # 231 every seat is full
["busmorning/waist wave=1 yaw=0.3", "waltgate/waist tod=dawn bus=1"],                                # 232 Walt waves
["waltgate/bust tod=dawn say=1 yaw=0.35"],                                                           # 233 "Stay with your group, buddy."
["home/w"],                                                                                          # 234 Bea runs out
["home/waist yaw=0.3"],                                                                              # 235 next Friday
["fridge/w"],                                                                                        # 236 the permission slip
["fridge/waist", "slip/w"],                                                                          # 237 someone has already signed
["slip/close"],                                                                                      # 238 Ms. Pell.
["end"],                                                                                             # 239 the closing question
]
