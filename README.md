# minigolf

Kems Company'nin telefon için minigolf oyunu. Turlar Düzada'nın yerlerinde geçer; top tek
parmakla çekilip bırakılarak deliğe sokulur. Sakin, cezasız. Çalışma adı: depo "minigolf",
KKM'de "Mini Golf Düzada". Oyunun adı: **Düzada Minigolf Club** (Kemal, 29 Kasım 2026).

- Kurallar ve çalışma şekli: `CLAUDE.md`
- Oyunun tek kaynağı: `docs/tasarim-belgesi.md` (taslak)
- Sıra ve açık işler: `docs/yol-haritasi.md`
- Deneme bağlantısı (ana dala birleşince ve Pages açılınca): https://hkemal94.github.io/minigolf/

Nasıl denenir: bağlantıyı telefonda dik tutarak açın. Bilgisayarda: `npm install`, sonra
`npm run dev`. Derleme: `npm run build`.

Klasörler:
- `src/sahne/`: marka renkleri
- `src/metinler/`: ekrandaki yazılar (Türkçe, İngilizce)
- `src/menu/`: ana ekran, delik listesi, Turlar, Pullar, Ayarlar (adres doğrudan ana ekranı açar; `?ekran=delikler` gibi)
- `src/oyun/`: oynanabilir prototip (18 deliğin hepsi; hareketli engeller bugün sabit; `?oyna=1` turu doğrudan açar; değerler DENEME); `scripts/` deneme botları (`delik-bot.mjs` ana ekran ve oynanabilir bütün delikler, `oyna-bot.mjs` kontroller)
- `src/maket/`: ekran maketleri (öneri; adresin sonuna `?maket=ana-ekran` gibi yazınca açılır)
- `src/zeytinyagi/`: Zeytinyağı fabrikası TASLAK turu, deneme delikleri 1, 3, 6, 10 (`?tur=zeytinyagi`, `&delik=N`; ana ekranda kartı yok); krokiler `node scripts/zeytinyagi-kroki.mjs` ve `node scripts/zeytinyagi-yeni-kroki.mjs`
- `public/modeller/`: 3B modeller (Dirlik Stadı; lisansı Kemal'e soruldu)
- `public/dokular/`: oynanabilir prototipin dokuları (Poly Haven ve ambientCG, CC0; `docs/lisanslar.md`); `scripts/dokulari-hazirla.py` ile hazırlanır
- `docs/`: tasarım belgesi, yol haritası, lisanslar, ekran görüntüleri; `docs/plan/` delik şeması, `docs/ekranlar/` maket görüntüleri
- `.github/workflows/yayinla.yml`: ana dala her birleştirmede deneme bağlantısını günceller
