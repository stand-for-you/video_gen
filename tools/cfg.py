"""Shared engine settings (engine.json) for every Python tool.

There is no PARTS setting here any more, and nothing should add one back: the two things that used
to be confused under that name are now decided separately and automatically.
  * how many PART VIDEOS a story becomes -> tools/split_plan.py, from the narration length (max 3 min each)
  * how many RENDER JOBS each video gets -> ci/plan.py, always exactly 20
"""
import json, os
_C = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'engine.json')))
FPS = int(_C.get('fps', 30)); SCALE = float(_C.get('scale', 1.0)); DISSOLVE = int(_C.get('dissolve', 8)); CRF = int(_C.get('crf', 18))
