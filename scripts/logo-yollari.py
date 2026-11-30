# Logo ailesinin SVG dosyalarından (docs/marka/logo/) src/marka/logoYollari.ts'i üretir.
# Yalnız yol ve görüntü kutusu alınır; renk alınmaz (logo rengi src/marka/tema.ts'te).
# Kullanım: python3 scripts/logo-yollari.py
import re

AD = {'yazi-logo': 'YAZI_LOGO', 'dmc-monogram': 'DMC_MONOGRAM', 'flama': 'FLAMA', 'muhur': 'MUHUR'}
satirlar = []
for dosya, anahtar in AD.items():
    s = open(f'docs/marka/logo/{dosya}.svg').read()
    kutu = re.search(r'viewBox="([^"]+)"', s).group(1)
    yol = re.search(r' d="([^"]+)"', s).group(1)
    satirlar.append(f"  // docs/marka/logo/{dosya}.svg (tek yol, evenodd)\n  {anahtar}: {{ viewBox: '{kutu}', d: '{yol}' }},")
bas = """// LOGO AİLESİNİN ÇİZİMLERİ (Düzada Minigolf Club; marka kiti 1 Aralık 2026, docs/marka/logo/).
// Bu dosya SVG dosyalarından aynen alındı (yalnız yol ve görüntü kutusu); şekle dokunulmadı. DMC v3 Kemal'in kesin hâli.
// Renk burada yok: logo bileşenleri rengi dışarıdan alır (currentColor; jetonlar src/marka/tema.ts).
// Logo dosyaları değişirse bu dosya yeniden üretilir: python3 scripts/logo-yollari.py
"""
open('src/marka/logoYollari.ts', 'w').write(bas + 'export const LOGO_YOLLARI = {\n' + '\n'.join(satirlar) + '\n} as const;\n')
