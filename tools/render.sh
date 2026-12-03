#!/bin/bash
# LOCAL RENDERING IS SWITCHED OFF.
#
# Every video this engine delivers is rendered on GitHub Actions and nowhere else, so that every
# video is made exactly the same way: the same runner image, the same browser, the same flags,
# EXACTLY 20 render jobs per video, and the same quality gate on the way out. A render done on one
# person's computer skips all of that, and the difference does not show up until the video is late.
#
# WHAT TO RUN INSTEAD
#   bash tools/cloud_compile.sh start <owner/repo> <File_Prefix> [all|long|reel|thumbs]
#   bash tools/cloud_compile.sh wait  <owner/repo> <RUN_ID>        # repeat until it says DONE
#   bash tools/cloud_compile.sh get   <owner/repo> <RUN_ID> <File_Prefix>
#
# To see the plan before pushing anything:
#   python3 tools/split_plan.py long --show     # the parts, and why each cut is where it is
#   python3 tools/targets.py                    # the videos this story makes
#   python3 ci/plan.py --show                   # 20 jobs per video
#
# The joining and encoding step is still available on its own, for chunks already downloaded from a
# cloud run (it renders nothing):
#   python3 tools/assemble.py <File_Prefix> [all|long|reel]
set -e
cd "$(dirname "$0")/.."
cat >&2 <<'MSG'
LOCAL RENDERING IS DISABLED in this engine - rendering happens only on GitHub Actions.

  bash tools/cloud_compile.sh start <owner/repo> <File_Prefix> [all|long|reel|thumbs]
  bash tools/cloud_compile.sh wait  <owner/repo> <RUN_ID>
  bash tools/cloud_compile.sh get   <owner/repo> <RUN_ID> <File_Prefix>

See the plan first:
  python3 tools/split_plan.py long --show
  python3 ci/plan.py --show

To join chunks you have already downloaded (no rendering):
  python3 tools/assemble.py <File_Prefix> [all|long|reel]
MSG
exit 2
