"""Shared target resolution for long video + 5 serialized Reels (reel1..reel5)."""
from __future__ import annotations
import os

REEL_PARTS = ('reel1', 'reel2', 'reel3', 'reel4', 'reel5')


def is_reel(name: str) -> bool:
    return name == 'reel' or name.startswith('reel')


def reel_part_num(name: str) -> int | None:
    if name.startswith('reel') and name[4:].isdigit():
        return int(name[4:])
    return None


def comp_name(name: str) -> str:
    if name == 'long':
        return 'Long'
    n = reel_part_num(name)
    return f'Reel{n}' if n is not None else 'Reel'


def _has_part_scripts() -> bool:
    return any(
        os.path.exists(f'story/script_{r}.py') or os.path.exists(f'story/scenes_{r}.py')
        for r in REEL_PARTS
    )


def active_reels(kind: str = 'script') -> list[str]:
    """Return active reel names: ['reel1'..'reel5'] when part scripts/scenes exist, else legacy ['reel']."""
    if kind in ('shots', 'audio') and os.path.exists('story/script_reel.py') and not _has_part_scripts():
        return ['reel']
    if kind == 'script':
        pts = [r for r in REEL_PARTS if os.path.exists(f'story/script_{r}.py')]
    elif kind == 'scenes':
        pts = [r for r in REEL_PARTS if os.path.exists(f'story/scenes_{r}.py')]
    elif kind == 'shots':
        pts = [r for r in REEL_PARTS if os.path.exists(f'src/shots_{r}.json') and (os.path.exists(f'story/script_{r}.py') or os.path.exists(f'story/scenes_{r}.py'))]
        if not pts and not os.path.exists('story/script_reel.py'):
            pts = [r for r in REEL_PARTS if os.path.exists(f'src/shots_{r}.json')]
    elif kind == 'audio':
        pts = [r for r in REEL_PARTS if os.path.exists(f'audio/{r}/timing.json')]
    else:
        pts = [r for r in REEL_PARTS if os.path.exists(f'story/{kind}_{r}.py')]
    if pts:
        return pts
    return ['reel']


def resolve_targets(arg: str, kind: str = 'script') -> list[str]:
    if arg == 'long':
        return ['long']
    if arg == 'reels':
        return list(REEL_PARTS) if _has_part_scripts() else ['reel']
    if arg == 'all':
        return ['long', *active_reels(kind)]
    return [arg]
