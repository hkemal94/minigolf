# Pist verisi

Bütün deliklerin düz veri dosyası. Kemal (22 Aralık 2026): oyunun motoru değişse de her şey net olarak hazır olsun. Bu dosyalar ekrandan ve
motordan bağımsızdır: başka bir motorda aynı pistleri kurmak için yalnız bunlar yeter.

- `stadyum.json` (18 delik, oyunda) · `fener.json` (18, taslak) · `zeytinyagi.json` (4, taslak) · `imperial.json` (7, taslak)
- **Elle düzenlenmez.** Oyunun kendi kodundan yazılır: `npm run pist-verisi`. Delik değişen her PR'da yeniden çalıştırılır.
- Denetim: `npm run pist-verisi -- --dogrula`. Pisti yalnız dosyadan kurar, oyundakiyle aynı vuruşları dener.
- Ölçü, par ve zorluk oyundaki değerlerdir; oyunda DENEME olan burada da DENEME. Delik ve tur adı yazılmaz ([Kemal]).

## Birimler

Metre, derece, saniye. x sağa, y yukarı, z geriye. Her deliğin kendi ekseni vardır; `yer` o ekseni turun dünyasına koyar: önce `aci` kadar y ekseninde
döndür (`x' = x·cos + z·sin`, `z' = -x·sin + z·cos`), sonra `konum` ekle. Stadyum'da ikisi de sıfır (delikler doğrudan stadın ölçüsünde).

## Bir delikte ne var

| Alan | Anlamı |
|---|---|
| `par`, `zorluk` | Oyundaki değer |
| `baslangic` | Topun merkezi |
| `delik` | Çukurun ağzının ortası, yarıçapı, derinliği |
| `kenarlar` | Kiremit kenar çizgileri, **yaylı köşeler dahil**. `noktalar`: kenarın orta çizgisi `[x, y, z]`, y pistin yüzü. `en`, `boy`: kenarın eni ve yüksekliği. `kapali`: son nokta ilkiyle aynı |
| `kenarFizigi` | Kenarın sekmesi (geri dönen hızın oranı) ve sürtünmesi |
| `zeminler` | Topun yuvarlandığı yüzeyler; `zemin` türü (çim, taş, tahta…), `surtunme` yavaşlatması. İki zemin üst üsteyse **önce yazılan** geçerli |
| `engeller` | Duvar, saksı, direk, koltuk, kaya… topun çarptığı her şey |
| `hareketli` | Dönen kol, kayan blok, kapı: ilk hâli ve ilk 20 saniyesi çeyrek saniyede bir (`ornek`) |

Zemin ve engelin biçimi `kutu` ya da `silindir`: `merkez` `[x, z]`, `en` (kendi x'i boyunca), `boy` (kendi z'si boyunca), `aci` (x'ten z'ye), `altY`, `ustY`.
`egim` varsa üst yüz kendi z'si boyunca eğiktir, `ustY` yüzün ortasıdır. `delikli`: çukur bu zeminin içinde. `asmaHizi`: bu hızdan (m/s) hızlı çarpan top
seker yerine `asmaY`'nin üstünden aşar (tribün koltukları).

## Dosyada olmayan

Görünüş (renk, doku, model, ışık), kamera, ses, yazılar. "Dışarı" sayılma ve suya düşme kuralı da kodda durur (`src/oyun/dunya.ts`, her turun delik
dosyası): genel kural, kenarı aşıp pistin dışına ya da suya düşen top +1 vuruşla son yerine döner. Yokuştaki kenar dosyada kesintisiz yükselir;
bugünkü oyunun fiziğinde küçük basamaklarla yükselir.
