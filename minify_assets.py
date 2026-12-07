import re
from pathlib import Path

files = [
    (Path('css/style.css'), Path('css/style.min.css')), 
    (Path('js/main.js'), Path('js/main.min.js')),
    (Path('js/formSubmission.js'), Path('js/formSubmission.min.js')),
]

for src, dst in files:
    print(f'Reading {src}')
    text = src.read_text(encoding='utf-8')
    if src.suffix == '.css':
        text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
        text = re.sub(r'\s+', ' ', text)
        text = re.sub(r'\s*([{}:;,>+~])\s*', r'\1', text)
        text = re.sub(r';}', '}', text)
    else:
        text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
        lines = []
        for line in text.splitlines():
            stripped = line.strip()
            if stripped.startswith('//'):
                continue
            # remove end-of-line comments that are not inside strings
            parts = re.split(r'("[^"]*"|\'[^\']*\')', line)
            new_line = ''
            for part in parts:
                if part.startswith('"') or part.startswith("'"):
                    new_line += part
                else:
                    new_line += re.sub(r'//.*', '', part)
            lines.append(new_line)
        text = '\n'.join(lines)
        text = re.sub(r'\s+', ' ', text)
        text = re.sub(r'\s*([{}();=,+<>\[\]])\s*', r'\1', text)
        text = re.sub(r'\s*:\s*', ':', text)
        text = re.sub(r'\s*\?\s*', '?', text)
        text = re.sub(r'\s*!\s*', '!', text)
    text = text.strip()
    dst.write_text(text, encoding='utf-8')
    print(f'Wrote {dst} ({len(text)} bytes)')
