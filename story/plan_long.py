# Scene plan for the LONG video of "Gateway of the Mind" (kit t): one entry per spoken sentence (the sync law), in order.
# Format: "set/framing key=value ..." (framing: w waist bust close detail). JSON lists without spaces: who=["vale","reed"].
# The teaser angles are NOT the same as the real ones later (one-use law): different yaw / height / framing.
P = [
# --- teaser
["turnb/waist tears=1 reed=1 turn=0.3 yaw=0.22 hy=0.3", "straps/w tears=1 reed=1 yaw=0.35", "turn/bust tears=1 reed=1 turn=-0.4 yaw=0.2", "obs/w straps=1 tears=1 who=[\"reed\",\"vale\",\"kerr\"] yaw=0.2"],  # 0 32nd day, the head turn
["wroom/bust apose=idle aexpr=calm yaw=0.2"],                                                   # 1 He could not see.
["wroom/w apose=sit", "wroom/close apose=idle up=0.2 yaw=-0.25", "glass/w who=[\"reed\",\"kerr\"] texpr=calm apose=idle yaw=0.25"],                              # 2 could not hear, taste, smell, feel
["void/w crowd=2 near=4", "choir/waist crowd=2 near=3.5", "voidtop/w crowd=2 near=4 yaw=0.3"],   # 3 only the voices of the dead
["margaret/waist margaret=1.2 crowd=1 near=6", "glass/waist who=[\"vale\",\"reed\",\"kerr\"] texpr=shock"],  # 4 secrets only the dead could know
["obs/w apose=idle", "kerr/waist", "brief/w kpose=pray team=0 yaw=-0.4"],                                                            # 5 the answer they prayed for
["turn/close tears=1 reed=1 turn=-2 yaw=0.18 hy=0.2"],                                         # 6 "I have spoken with God."
["gate/w cm=pull"],                                                                            # 7 let us go back
# --- 1. the experiment
["gate/w yaw=0.2", "leave/waist", "brief/w", "board/waist marks=0", "obs/waist apose=sit yaw=-0.3"],  # 8 1983, a locked gate, an experiment
["kerr/w"],                                                                                    # 9 every one a believer
["brief/waist kpose=idle yaw=-0.3", "kerr/bust yaw=0.4"],                                     # 10 Father Ambrose Kerr
["board/w marks=0 yaw=0.2"],                                                                   # 11 they had a theory
["brief/bust kpose=point yaw=0.3"],                                                            # 12 the five senses are a wall
["board/waist marks=5 yaw=-0.15", "board/close marks=5", "void/w crowd=1 near=9 yaw=0.3", "brief/w team=1 yaw=0.4"],  # 13 sight, sound, touch...
["voidtop/w crowd=0 arthur=none", "void/waist crowd=0 arthur=none yaw=0.3"],                  # 14 reach God by thought alone
["gate/w yaw=-0.5 hy=0.6 cm=crane", "obs/waist who=[\"reed\",\"vale\"] apose=sit yaw=0.3", "deck/waist"],  # 15 the credit line
["photo/w", "voidtop/w crowd=0 arthur=none light=0.6 yaw=-0.4"],                               # 16 someone willing to lose everything
# --- 2. the volunteer
["office/w"],                                                                                  # 17 only one person said yes
["office/bust photo=1 yaw=-0.3"],                                                              # 18 Arthur Lowell
["office/waist yaw=0.35"],                                                                     # 19 "nothing left to live for"
["office/close sign=1 yaw=0.2 hy=0.3", "photo/detail"],                                       # 20 signs beside Margaret's photo
["doors/w"],                                                                                   # 21 the operation took all night
["theatre/w inside=1", "monitor/close room=theatre", "doors/waist yaw=0.3"],                  # 22 the nerves disconnected (never shown)
["wroom/w apose=sit yaw=0.2", "wroom/waist apose=raise aexpr=fear"],                          # 23 he could still move
["wroom/bust apose=idle aexpr=calm yaw=-0.3", "glass/w who=[\"reed\"] texpr=calm"],           # 24 but he could not see, hear...
["void/w crowd=0 light=0.08 arthur=idle"],                                                    # 25 No light.
["void/waist crowd=0 light=0.08 yaw=0.4"],                                                    # 26 No sound.
["voidtop/w crowd=0 light=0.15"],                                                             # 27 not even the weight of his body
["void/bust crowd=0 light=0.3 yaw=-0.3"],                                                     # 28 alone inside his own head
# --- 3. day 4
["obs/w", "obs/waist who=[\"vale\",\"reed\"] yaw=0.3"],                                       # 29 the white room, one-way glass
["wroom/waist apose=idle aexpr=calm yaw=0.25", "deck/w"],                                     # 30 he talked to himself all day
["wroom/bust apose=look aexpr=fear yaw=-0.3"],                                                # 31 someone was whispering
["void/w crowd=1 near=10", "wroom/close apose=look aexpr=fear yaw=0.25"],                     # 32 "people talking"
["log/waist"],                                                                                 # 33 one word in the logbook
["log/detail"],                                                                                # 34 Psychosis.
["obs/waist who=[\"kerr\",\"reyes\"] yaw=-0.3"],                                              # 35 a broken mind making noise
# --- 4. day 6
["wroom/waist apose=sit tears=1 aexpr=sad"],                                                  # 36 Arthur started to cry
["margaret/waist margaret=1.4 crowd=0 mexpr=calm", "margaret/bust margaret=1.4 crowd=0 yaw=0.3"],  # 37 "Margaret? ... her roses"
["void/w crowd=0 margaret=2 mx=0.6"],                                                         # 38 talking to his dead wife
["margaret/close margaret=1.2 crowd=0 mexpr=sad yaw=-0.3"],                                   # 39 she was talking back
["obs/w who=[\"kerr\",\"vale\",\"reed\"] yaw=-0.2"],                                          # 40 the team did not believe it
["glass/waist toGlass=1 tears=1"],                                                             # 41 he turned toward the glass
["glass/bust tears=1 who=[\"vale\"] texpr=shock yaw=0.2", "obs/waist who=[\"vale\",\"reed\"] texpr=shock apose=idle yaw=0.25"],  # 42 "Doctor Vale, your father"
["drop/waist who=vale"],                                                                       # 43 the clipboard hit the floor
["drop/bust who=vale drop=5 yaw=0.2", "obs/bust who=[\"vale\"] texpr=sad yaw=-0.3"],         # 44 nobody alive had heard those words
["drop/waist who=reyes", "glass/w who=[\"reyes\",\"reed\",\"kerr\"] texpr=shock", "choir/bust crowd=1 near=3"],  # 45 a message for Dr. Reyes
["leave/w team=1", "gate/w team=1 yaw=0.3", "leave/waist team=1 yaw=-0.3"],                   # 46 a third of the team left
# --- 5. day 13
["obs/w who=[\"kerr\",\"reed\",\"vale\"] yaw=0.4"],                                           # 47 the ones who stayed kept listening
["void/w crowd=2 near=3.5 yaw=-0.3"],                                                         # 48 the voices did not stop
["deck/close"],                                                                                # 49 not for one minute
["voidtop/w crowd=3 near=2.5 around=1", "void/waist crowd=3 near=2.2 around=1 aexpr=scream", "choir/w crowd=3 near=2.6", "void/bust crowd=2 near=2 around=1 aexpr=pain yaw=0.4"],  # 50 hundreds of the dead
["wroom/waist apose=cower aexpr=pain ax=-2.3 az=-3.4 tremble=1", "wroom/w apose=fall aexpr=pain ax=1.6 az=-4.0"],  # 51 against the walls (never shown hurt)
["wroom/bust apose=kneel aexpr=pain ax=0 az=-3"],                                             # 52 "Make me sleep"
["sleep/w", "sleep/waist yaw=0.3"],                                                           # 53 sedatives, three days of sleep
["dream/w"],                                                                                   # 54 the nightmares started
["dream/waist wake=1 yaw=0.3", "dream/w wake=1 yaw=-0.4"],                                    # 55 "all around my bed"
# --- 6. day 17
["wroom/w apose=scream aexpr=scream"],                                                        # 56 woke up screaming
["wroom/waist apose=cover aexpr=scream", "wroom/bust apose=cover aexpr=scream yaw=0.35", "obs/w texpr=fear apose=idle yaw=-0.25"],  # 57 hands over his useless eyes
["void/w red=1 crowd=2 near=4"],                                                              # 58 the voices were not gentle anymore
["voidtop/w red=1 crowd=3 near=3", "choir/waist red=1 crowd=2 near=3"],                       # 59 hell and the end of the world
["deck/w yaw=0.25", "obs/waist apose=scream aexpr=scream texpr=fear yaw=-0.3"],              # 60 five hours straight
["wroom/close apose=scream aexpr=scream yaw=-0.2"],                                           # 61 "No heaven. No forgiveness."
["glass/waist apose=kneel aexpr=pain who=[\"kerr\",\"reed\"] texpr=sad"],                     # 62 he begged to die
["kerrno/waist"],                                                                              # 63 They said no.
["kerrno/bust yaw=0.25"],                                                                      # 64 Father Kerr was certain
["voidtop/w crowd=2 near=6 light=1"],                                                         # 65 closer than anyone had ever been
# --- 7. day 32
["wroom/w apose=cower aexpr=pain ax=1.5 az=-5 tremble=1", "obs/waist texpr=fear apose=cower yaw=0.2"],  # 66 he started to hurt himself (said, never shown)
["teamin/w", "straps/w fight=1 rush=1", "straps/waist fight=1 yaw=0.3"],                     # 67 they strapped him to a table
["straps/bust fight=1 yaw=-0.3"],                                                             # 68 he fought the straps
["straps/w yaw=0.4 dim=0.85"],                                                                # 69 then he went still
["turn/close tears=1", "straps/waist tears=1 yaw=-0.25 hy=0.6"],                             # 70 tears ran down his face
["obs/w straps=1 tears=1 who=[\"reed\",\"vale\"]"],                                           # 71 he cried for two weeks
["drip/waist", "straps/w tears=1 yaw=-0.4"],                                                 # 72 water through a drip
["turnb/waist tears=1 reed=1 turn=0.5 yaw=-0.2", "turnb/bust tears=1 reed=1 turn=-0.6 yaw=0.1"],  # 73 he slowly turned his head
["turn/bust tears=1 reed=1 turn=-2", "turnb/close tears=1 reed=1 turn=-2 yaw=-0.25", "turn/close tears=1 reed=1 turn=-2 yaw=-0.2"],  # 74 his blind eyes found Dr. Reed
["turn/detail tears=1 reed=1 turn=-2 yaw=-0.1"],                                              # 75 "I have spoken with God..."
["monitor/detail flatAt=1.2"],                                                                 # 76 the line went flat
["straps/w reed=1 flat=1 yaw=0.3 dim=0.8"],                                                   # 77 no cause of death
["kerrno/close yaw=-0.25"],                                                                    # 78 Not one.
["gate/w snow=1 chained=1"],                                                                   # 79 closed that winter
["void/w crowd=1 near=6 lightOut=0.2 arthur=none"],                                           # 80 the tapes were never found
["end"],                                                                                       # 81 the closing question + end screen
]
