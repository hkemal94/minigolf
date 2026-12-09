#!/usr/bin/env python3
"""Merkez turu önizlemesi (Adım 0) için KKM tek haritasından meydanın çevresini okur.

Kaynak: KKM deposu `public/harita/` (yalnız okunur): duzada-zemin.bin (rakım), duzada-yollar.geojson (meydan ve yollar),
duzada-yapilar.geojson (yapıların yeri, yönü, ölçüsü), duzada-agaclar.bin (ağaçlar). Çıktı: src/merkez/merkezVerisi.json.
Dönüşüm KKM'deki gibi (tekVeri.ts: x doğu, z güney, metre); başlangıç noktası meydanın ortası, yükseklik meydanın ortasındaki rakıma göre.
Yapının taban kotu KKM'deki `tabanKotu` gibi (tabanın ortalaması, en yüksekten en çok 0,6 m gömülür).

Kullanım: python3 scripts/merkez-veri.py /home/user/kkm
"""
import gzip
import json
import math
import struct
import sys
from pathlib import Path

import numpy as np

KKM = Path(sys.argv[1] if len(sys.argv) > 1 else '/home/user/kkm') / 'public' / 'harita'
CIKTI = Path(__file__).resolve().parent.parent / 'src' / 'merkez' / 'merkezVerisi.json'

YARICAP = 240.0  # yapı ve ağaç alanı (m; caminin ≈ 175 m ötesi dahil)
ZEMIN_YARI = 300.0  # zeminin yarı kenarı (m)
GOMME_SINIRI = 0.6
TABANA_UYAR = {'ev', 'dukkanli', 'ciftlik', 'yazlik', 'depo'}

# ---- zemin ----
ham = gzip.open(KKM / 'duzada-zemin.bin').read()
n = struct.unpack('<I', ham[4:8])[0]
b = json.loads(ham[8:8 + n])
H = np.frombuffer(ham, dtype='<i2', count=b['en'] * b['boy'], offset=8 + n).astype(np.float64).reshape(b['boy'], b['en']) * b['birim']


def sahne(p):
    return ((p[0] - b['lng0']) * b['mPerLng'], -(p[1] - b['lat0']) * b['mPerLat'])


def rakim(x, sz):
    fi = (x - b['x0']) / b['hucre']
    fj = (-sz - b['y0']) / b['hucre']
    i = max(0, min(b['en'] - 2, math.floor(fi)))
    j = max(0, min(b['boy'] - 2, math.floor(fj)))
    u = max(0, min(1, fi - i))
    w = max(0, min(1, fj - j))
    return (H[j, i] * (1 - u) + H[j, i + 1] * u) * (1 - w) + (H[j + 1, i] * (1 - u) + H[j + 1, i + 1] * u) * w


# ---- meydan ----
yollar = json.load(open(KKM / 'duzada-yollar.geojson'))
meydan = next(f for f in yollar['features'] if f['properties'].get('tur') == 'meydan' and f['properties'].get('ad') == 'Merkez Meydanı')
mk = [sahne(p) for p in meydan['geometry']['coordinates'][0][:-1]]
OX = sum(p[0] for p in mk) / len(mk)
OZ = sum(p[1] for p in mk) / len(mk)
OY = rakim(OX, OZ)


def yerel(x, z):
    return [round(x - OX, 2), round(z - OZ, 2)]


# Zemin: meydanın çevresinde, KKM ızgarasının kendi hücreleri (10 m).
i0 = math.floor((OX - ZEMIN_YARI - b['x0']) / b['hucre'])
i1 = math.ceil((OX + ZEMIN_YARI - b['x0']) / b['hucre'])
j0 = math.floor((-OZ - ZEMIN_YARI - b['y0']) / b['hucre'])
j1 = math.ceil((-OZ + ZEMIN_YARI - b['y0']) / b['hucre'])
zemin = {
    'hucre': b['hucre'],
    'x0': round(b['x0'] + i0 * b['hucre'] - OX, 3),
    # satırlar kuzeyden güneye (z artar)
    'z0': round(-(b['y0'] + j1 * b['hucre']) - OZ, 3),
    'nx': i1 - i0 + 1,
    'nz': j1 - j0 + 1,
    'h': [round(float(H[j, i] - OY), 1) for j in range(j1, j0 - 1, -1) for i in range(i0, i1 + 1)],
}

# ---- yollar ----
yol_listesi = []
for f in yollar['features']:
    p = f['properties']
    if p.get('katman') != 'yol' or f['geometry']['type'] != 'LineString':
        continue
    noktalar = [sahne(q) for q in f['geometry']['coordinates']]
    # alanın içindeki parçalar
    parca = []
    for x, z in noktalar:
        if abs(x - OX) < ZEMIN_YARI - 15 and abs(z - OZ) < ZEMIN_YARI - 15:
            parca.append(yerel(x, z))
        elif parca:
            if len(parca) > 1:
                yol_listesi.append({'kademe': p.get('kademe'), 'tur': p.get('tur'), 'genislik': p.get('genislik'), 'nokta': parca})
            parca = []
    if len(parca) > 1:
        yol_listesi.append({'kademe': p.get('kademe'), 'tur': p.get('tur'), 'genislik': p.get('genislik'), 'nokta': parca})

# ---- yapılar ----
ROL = {'binalar/duzada-jandarma-karakolu.glb': 'karakol', 'binalar/merkez-camii.glb': 'cami'}
yapilar = []
for f in json.load(open(KKM / 'duzada-yapilar.geojson'))['features']:
    p = f['properties']
    if not p.get('merkez') or not p.get('dosya') or not p.get('ex'):
        continue
    x, z = sahne(p['merkez'])
    if math.hypot(x - OX, z - OZ) > YARICAP:
        continue
    ex = p['ex']
    en = p.get('modelEn') if p['tur'] in TABANA_UYAR and p.get('modelEn') else p['en']
    boy = p['boy']
    nx_, nz_ = max(2, math.ceil(en / 2) + 1), max(2, math.ceil(boy / 2) + 1)
    vals = []
    for a in range(nx_):
        for c in range(nz_):
            s = (a / (nx_ - 1) - 0.5) * en
            t = (c / (nz_ - 1) - 0.5) * boy
            vals.append(rakim(x + s * ex[0] - t * ex[1], z + s * ex[1] + t * ex[0]))
    kot = max(sum(vals) / len(vals), max(vals) - GOMME_SINIRI)
    k = {
        'dosya': p['dosya'],
        'tur': p['tur'],
        'x': yerel(x, z)[0],
        'z': yerel(x, z)[1],
        'ex': [round(ex[0], 4), round(ex[1], 4)],
        'en': round(en, 2),
        'boy': round(boy, 2),
        'kot': round(kot - OY, 2),
        'alt': round(min(vals) - OY, 2),
        'uzak': round(math.hypot(x - OX, z - OZ), 1),
    }
    if p['dosya'] in ROL:
        k['rol'] = ROL[p['dosya']]
    yapilar.append(k)
yapilar.sort(key=lambda k: k['uzak'])

# ---- ağaçlar ----
v = gzip.open(KKM / 'duzada-agaclar.bin').read()
n2 = struct.unpack('<I', v[4:8])[0]
ab = json.loads(v[8:8 + n2])
o = 8 + n2 + ab['en'] * ab['boy']
N = ab['adet']
arr = np.frombuffer(v, dtype=np.uint8)


def u16(o, a):
    return (arr[o:o + a].astype(np.uint32) << 8) | arr[o + a:o + 2 * a]


tx = u16(o, N); o += 2 * N
ty = u16(o, N); o += 2 * N
ttur = arr[o:o + N]; o += N
tol = arr[o:o + N]; o += N
tgr = arr[o:o + N]
X = ab['x0'] + tx * ab['birim']
Z = -(ab['y0'] + ty * ab['birim'])
yakin = np.where(np.hypot(X - OX, Z - OZ) < YARICAP)[0]
agaclar = []
for i in yakin:
    aci = ((int(tx[i]) * 73856093) ^ (int(ty[i]) * 19349663)) & 0xFFFFFFFF
    t = ab['turler'][int(ttur[i])]
    agaclar.append({
        'tur': t['id'],
        'grup': ab['gruplar'][int(tgr[i])],
        'x': round(float(X[i]) - OX, 2),
        'z': round(float(Z[i]) - OZ, 2),
        'y': round(rakim(float(X[i]), float(Z[i])) - OY, 2),
        'olcek': round(int(tol[i]) * 0.05, 2),
        'aci': aci % 360,
    })

veri = {
    'not': 'scripts/merkez-veri.py üretir; elle düzenlenmez. KKM tek haritasından (yalnız okundu); KKM verisi taslak (Kemal onaylamadı).',
    'kaynak': {'lng': round(b['lng0'] + OX / b['mPerLng'], 7), 'lat': round(b['lat0'] - OZ / b['mPerLat'], 7), 'rakim': round(OY, 1)},
    'agacTurleri': {t['id']: {'model': t['model'], 'boy': t['boyM']} for t in ab['turler']},
    'zemin': zemin,
    'meydan': [yerel(x, z) for x, z in mk],
    'yollar': yol_listesi,
    'yapilar': yapilar,
    'agaclar': agaclar,
}
CIKTI.parent.mkdir(parents=True, exist_ok=True)
CIKTI.write_text(json.dumps(veri, ensure_ascii=False, separators=(',', ':')))
from collections import Counter
print('meydan rakımı', round(OY, 1), 'yapı', len(yapilar), 'yol', len(yol_listesi), 'ağaç', len(agaclar), Counter(a['tur'] for a in agaclar), Counter(a['grup'] for a in agaclar))
print('meydandaki ağaçlar', [a for a in agaclar if a['grup'] == 'meydan'])
print('boyut', CIKTI.stat().st_size)
print('meydan köşeleri', veri['meydan'])
for y in yapilar[:12]:
    print(y)
