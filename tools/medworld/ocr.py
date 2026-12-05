#!/usr/bin/env python3
"""OCR every page image of a Medworld source PDF (tools/medworld/work/pages)
into word boxes (work/tsv/*.tsv), at 2x scale. Usage: python3 ocr.py"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work')
os.makedirs(f'{W}/tsv', exist_ok=True); os.makedirs(f'{W}/x2', exist_ok=True)
def one(f):
    base = f[:-4]; out = f'{W}/tsv/{base}'
    if os.path.exists(out + '.tsv'): return
    im = Image.open(f'{W}/pages/{f}').convert('RGB')
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    p = f'{W}/x2/{base}.png'; im.save(p)
    subprocess.run(['tesseract', p, out, '--psm', '3', 'tsv'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env={**os.environ, 'OMP_THREAD_LIMIT': '1'})
    os.remove(p)
files = sorted(os.listdir(f'{W}/pages'))
with ThreadPoolExecutor(4) as ex: list(ex.map(one, files))
print('done', len(os.listdir(f'{W}/tsv')))
