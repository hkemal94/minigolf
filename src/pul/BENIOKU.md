# src/pul: pul koleksiyonu

Kems'in bütün oyunlarında ortak olan pul koleksiyonunun (Kemal, 15 Kasım 2026) Düzada Minigolf Club'daki
uygulaması. Ortak standart: Kems Ajans deposunda `docs/pul-koleksiyonu.md`. Kart oyunundaki `src/pul/`
klasöründen kopyalandı (5 Aralık 2026); tasarım belgesi 8 ve 9.

- `seri.ts`: 3+1 hesabı (kart oyunundakiyle aynı). Girdi: kazanılan aylar (`"YYYY-AA"`) ve bugün. Saf.
- `Pul.tsx`: pul çerçevesi ve büyük pul (kart oyunundakiyle aynı). Soluk pulda kenar tam; gelecek ayda kilit.
- `acilis.ts`: pulun açılışı; gösterilenler bu cihazda (`minigolf.pulAcilislari`). Yalnız kaydın adı farklı.
- `KoleksiyonSayfasi.tsx`: koleksiyon sayfası (kart oyunundakinin sade hâli: ilerleme çizgisi ve Ödüller kartı yok).
- `pullar.ts`: görsel kaydı (`public/pullar/`, webp, pulun tamamı) ve koleksiyonun ilk ayı (`PUL_BASLANGIC`, 2027-01).
  5 Aralık 2026: dört pul **taslak** (yapay zekâ, Kemal onaylamadı); beğenilmeyen pulun satırı silinir.
- `kazanma.ts`: ayın turu baştan sona bitince o ayın pulu (Kemal, 5 Aralık 2026). Ayların turu `AYIN_TURU`
  (Ocak, Şubat, Mart 2027: Stadyum Turu). Kazanılan aylar bu cihazda (`minigolf.pul`). Deneme: `?pulDeneme=1`
  ya da `?pulDeneme=2027-02` (sahte tarih, DENEME).
- Renkler `src/pul/pul.css`'te (kart oyunundaki `.pul` kuralları; renkler `--lacivert`, `--krem` jetonlarından).

Ekranda: alt menü → **Pullar**; ana ekrandaki Pullar kutusu; tur sonu skor kartında kazanılan pul.
