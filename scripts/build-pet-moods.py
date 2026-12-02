"""Convert the team's original transparent MOVs to browser-safe frame sheets.

Usage: python3 scripts/build-pet-moods.py /path/to/originals --ffmpeg ffmpeg
Requires FFmpeg with libwebp. Source MOVs remain unchanged.
"""
import argparse
import json
import math
import re
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('source', type=Path)
parser.add_argument('--ffmpeg', default='ffmpeg')
args = parser.parse_args()
output = Path(__file__).resolve().parents[1] / 'assets/pets/moods'
manifest = {}
for animal in ('graycat', 'dachshund', 'samoyed', 'hamster', 'seaotter'):
    for mood in ('gentle', 'normal', 'exciting'):
        source = args.source / f'{animal}-{mood}.mov'
        if not source.exists() and animal == 'graycat' and mood == 'normal':
            source = args.source / 'graycat-nomal.mov'
        info = subprocess.run([args.ffmpeg, '-hide_banner', '-i', str(source)],
                              capture_output=True, text=True)
        duration = re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', info.stderr)
        if not duration:
            raise ValueError(f'Cannot read action clip: {source.name}')
        seconds = sum(float(n) * unit for n, unit in zip(duration.groups(), (3600, 60, 1)))
        frames = round(seconds * 12)
        name = f'{animal}-{mood}'.replace('graycat', 'gray-cat').replace('seaotter', 'sea-otter')
        subprocess.run([args.ffmpeg, '-v', 'error', '-y', '-i', str(source), '-an',
                        '-vf', f'fps=12,scale=256:256:flags=neighbor,format=rgba,tile=8x{math.ceil(frames / 8)}',
                        '-frames:v', '1', '-c:v', 'libwebp', '-lossless', '1', str(output / f'{name}.webp')], check=True)
        manifest[name] = {'fps': 12, 'frames': frames}
(output / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
(output / 'manifest.js').write_text('window.WERPetMoodManifest = ' + json.dumps(manifest, indent=2) + ';\n')
print(f'Converted {len(manifest)} complete transparent actions.')
