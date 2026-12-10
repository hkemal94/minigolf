# src/pul: pul koleksiyonu

Kems'in oyunlarında ortak olan pul koleksiyonunun (Kemal, 15 Kasım 2026) Düzada Minigolf Club'daki uygulaması. Pulun görünüşü
(tırtıklı kenar, büyük 4. pul, açılış) kart oyunundaki `src/pul/`'den kopya (5 Aralık 2026); tasarım belgesi 8.

**5 Aralık 2026 akşam (Kemal: "Her tur kendi pullarını versin"):** minigolfte pul takvime bağlı değil. Her turun kendi serisi var:
3 pul + büyük 4. pul. Turu baştan sona her bitirişte o turun sıradaki pulu gelir; 3. pulla birlikte büyük pul. Hangi ayda oynandığı
fark etmez.

- `seri.ts`: seri hesabı (saf). Anahtarlar `<tur>-1`, `<tur>-2`, `<tur>-3`, `<tur>-buyuk`. Durumlar: kazanıldı, eksik, kilitli
  (turu henüz açık değil).
- `kazanma.ts`: tur bitince sıradaki pul. Kazanılan pullar bu cihazda (`minigolf.turPullari`). Eski takvimli kaydı (`minigolf.pul`,
  kazanılan aylar) bir kez Stadyum pullarına taşır; eski kayıt silinmez.
- `pullar.ts`: görsel kaydı (`public/pullar/`, webp, pulun tamamı) ve serisi olan turlar (`PUL_TURLARI`: Stadyum, Fener).
  Stadyum'un dört pulu **taslak** (yapay zekâ, Kemal onaylamadı); beğenilmeyen pulun satırı silinir. Fener'in 1. ve 2. pulu Kemal'in onayladığı
  taslaklar (9 Aralık 2026); 3. pul ve büyük pul da Kemal'in onayladığı Antigravity taslakları (10 Aralık 2026), boş çerçeve kalmadı. Fener turu da tur sonunda pul verir (`src/fener/FenerTuru.tsx`).
- `Pul.tsx`: pul çerçevesi ve büyük pul. Soluk pulda kenar tam; kilitli turun pulunda kilit.
- `acilis.ts`: pulun açılışı; gösterilenler bu cihazda (`minigolf.pulAcilislari`).
- `KoleksiyonSayfasi.tsx`: koleksiyon sayfası; her tur bir kutu (adı, "1 / 3 pul", üç pul ve büyük pul).
- Renkler `src/pul/pul.css`'te (renkler `--lacivert`, `--krem` jetonlarından).

Ekranda: alt menü → **Pullar**; ana ekrandaki Sıradaki pul ve Pullar kutuları; Turlar'daki büyük kartın köşesi; tur sonu skor kartında
kazanılan pul.
