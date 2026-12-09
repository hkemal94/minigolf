# Mühendislik taraması · 9 Aralık 2026

> **Öneri · Kemal onaylamadı.** Kems Ajans Oyun Geliştiricisi. Dal `ajans/muhendislik-taramasi`.
> Kemal oynadı: "standlar ve nesneler havada duruyor, duvarlar glitch yapıyor (top içinden geçiyor ya da titreyerek sekiyor),
> 'su kenarı' denen deliklerde suyla ilgili hiçbir şey yok." Stadyum (18) ve Fener (18) turunun her deliği tarandı.

## Nasıl ölçüldü

- **(a) Havada / gömülü nesne:** oyun tarayıcıda (390 × 844) her delikte açıldı, sahnedeki bütün çizimler okundu. Birbirine değen
  parçalar tek nesne sayıldı (1 cm); her nesnenin en alttaki köşelerinden, nesnenin dışındaki en yakın yüzeye (zemin, arazi, pist, deniz)
  dikey uzaklık ölçüldü. **Havada:** tabanın hiçbir noktası bir yüzeye 5 cm'den yakın değil. **Gömülü:** tabanın tamamı yüzeyin 5 cm'den
  fazla altında ve boyunun dörtte birinden fazlası toprakta. Topun başlangıcından 25 m içindeki nesneler sayıldı (kuşlar, insanlar,
  işaretler hariç).
- **(b) Çarpışma:** oyunun kendi fizik koduyla (bilgisayarda, ekransız). Her delikte başlangıç ve pistin üstünde 10 rastgele noktadan,
  10°'de bir her yöne, 4 hızda (1,5 · 4 · 6,5 · 8,5 m/sn; 8,5 en güçlü vuruş) atış. **Geçme:** topun merkezi bir duvarın, engelin
  içine girdi ya da bir yanından öbür yanına geçti. **Titreme:** 0,25 sn içinde 4 ya da daha çok çarpma. Duvarın çizimi ile çarpma kutusu
  aynı yerde mi: Fener'de çizim fizik kutusunun kendisinden çiziliyor (aynı); Stadyum'da bordür çizimi ile çarpma kutusu aynı ölçüden
  (boy + en, uçlar aynı; `Sahne.tsx` → `bordurKutulari`, `dunya.ts` → `bordurKutulari`).
- **(c) Ad / kroki:** deliklerin adı (`src/metinler/tr.json`) ve krokisi tek tek okundu; adında su, kıyı, deniz, yar geçenler oyunda
  açılıp bakıldı.

## Bulunanlar (özet)

| | Bulunan | Düzeltilen | Kalan |
|---|---|---|---|
| a · havada nesne | Fener: bitki ve kaya 4 (6 cm – 1,07 m); Fener modeli 27 parça (6–52 cm); Stadyum arka plan 30 ayrı nesne (6 cm – 6 m); Stadyum modeli 3 | Fener'in bitki ve kayaları (4 → 0) | Fener modeli ve Stadyum arka planı / modeli (aşağıda, neden) |
| b · içinden geçme | Stadyum 7 (42 / 432 atış), 8 (151 / 1584); Fener 18 (2 / 1584) | – | üçü de (aşağıda) |
| b · titreme | 13 delikte 506 atış (her delikte 144 – 1584 atıştan) | kavisli duvar boyunca kayma: 506 → 138 | dar aralıklar (aşağıda) |
| c · ad / kroki | Fener 7 (kıyı kayalığı: deniz yok), Fener 6 (yarın kenarı: deniz ve yar yok) | ikisi de gerçek kıyıya; 7'de kısa yol tahta köprü (Kemal) | – |

## Delik delik

Önem: **yüksek** oyunu bozar ya da ilk bakışta göze batar · **orta** dikkatli bakınca görünür · **düşük** nadir ya da bilerek.

### Stadyum

| Delik | Sorun | Ölçüm | Önem | Ne yapıldı |
|---|---|---|---|---|
| 1, 2, 4, 6, 14, 15, 18 | yok | a 0; b geçme 0, titreme 0 | – | – |
| 3 | modelde asma ve zeytin öbeği altında yüzey yok | 3,0 m (modelin çardağı; direğe bağlı olduğu düşünülüyor) | düşük | gözle bakılmadı; model değiştirilmedi |
| 5 | top mankenlerin dibinde titriyordu | 7 atış → 0 | orta | kayma (fizik) |
| 7 | koltuğun üstünden aşan top koltuğun kenarından geçerken bir an koltuğun içinde | 42 / 432 atış; ≈ 2 cm, ≈ 0,04 sn | düşük | bilerek (aşılabilir koltuk, Kemal 9 Aralık); değişmedi |
| 7, 8, 9 | arka plandaki ağaçlar havada | 0,63 – 3,42 m | orta (uzakta) | düzeltilmedi: arka plan KKM haritasından üretiliyor |
| 8 | koltuk aşma (7'deki gibi) | 151 / 1584 atış | düşük | bilerek; değişmedi |
| 10 | arka planda bir yapı ve iki ağaç havada; modelde iki pencere / kapı çerçevesi altında yüzey yok | 0,10 – 2,57 m; çerçeve 1,24 m (duvara bitişik olduğu düşünülüyor) | düşük | düzeltilmedi (arka plan, model) |
| 11 | arka planda 7 nesne havada, 4'ü gömülü | 0,15 – 5,97 m | orta (uzakta) | düzeltilmedi (arka plan) |
| 12 | arka planda bir yapı | 6 cm | düşük | düzeltilmedi |
| 13 | top dar bir aralıkta iki duvar arasında gidip geliyor | 6 atış | düşük | düzeltilmedi (delik geometrisi) |
| 16 | kapalı tribünde sıralar arasındaki dar koridorda top iki yana sekip duruyor; arka planda 13 nesne havada | 28 atış; 0,06 – 3,71 m | düşük | düzeltilmedi (geometri; arka plan) |
| 17 | dar köşede birkaç sekme; arka planda 15 nesne havada | 3 atış; 0,06 – 3,71 m | düşük | düzeltilmedi |

Stadyum'da pistin üstündeki ve yanındaki eşyanın (bank, kale, manken, köprü, tribün, duş, kapı) hiçbiri havada ya da gömülü çıkmadı.
Havada çıkanların hepsi arka planda (`public/modeller/arka-plan.glb`, `scripts/arka-plani-uret.mjs` KKM tek haritasının parçalarından üretir;
bu depoda kaynağı yok) ya da stat modelinin duvara bitişik parçaları.

### Fener

| Delik | Sorun | Ölçüm | Önem | Ne yapıldı |
|---|---|---|---|---|
| 1, 2, 12, 14 | fener modelinde 27 parça (kiremit sırası, kepenk, pencere) altında yüzey yok | 6 – 52 cm | düşük | düzeltilmedi: ajansın modeli değiştirilmeden kullanılıyor; duvara ve saçağa bitişik oldukları düşünülüyor |
| 3, 10 | yamaçtaki zeytin ağacı (gövde ve taç) havada | 15 cm | orta | zemine oturdu (3'te ölçüldü: 0) |
| 4 | maki 58 cm, zeytin gövdesi 7 cm havada; top kavisli kenarda titriyor | 18 atış | yüksek (pistin yanında) | ikisi zemine oturdu (0); titreme sürüyor: çalı ile kenar arası dar |
| 5 | yok (kayalar bilerek yarı gömülü) | – | – | – |
| 6 | **ad "yarın kenarı", ama delik kıyıdan ≈ 14 m içeride, deniz yok**; bir kaya öbeği 1,07 m havada; top maki ile kenar arasında titriyor | 27 atış | yüksek | delik yarın kenarına taşındı (kroki gibi); kaya düzeldi (0); titreme sürüyor (maki ile kenar arası 3,5 cm, top 4,3 cm) |
| 7 | **ad "kıyı kayalığı", ama delik iç taraftaki düzlükte; "su" ince, mor, havada duran bir levha; kısa yol kaya dili** | – | yüksek | gerçek kıyıya taşındı; deniz sahnenin denizi; kısa yol tahta köprü |
| 8, 17 | yok | – | – | – |
| 9 | top set duvarının kavisinde titriyordu | 47 → 24 atış | orta | kayma (fizik); kalan: dar köşe |
| 11 | kulenin kaidesinde titreme | 8 → 4 | orta | kayma |
| 13 | top çalı ile kenar arasında titriyor | 18 atış | orta | düzeltilmedi (çalı ile kenar arası dar; geometri) |
| 15 | lambanın camında titreme | 15 → 2 | orta | kayma |
| 16 | **merdivende top kulenin duvarı boyunca her parçada sekiyordu** | 321 → 0 atış | yüksek | kayma |
| 18 | geçidin kanadı topu nadiren sağdaki kayanın içine itiyor | 2 / 1584 atış | düşük | düzeltilmedi (hareketli kanat; ayrı iş) |

Fener'in kayaları bilerek yarı gömülü (boyunun ≈ %45'i). Taramada 1–11 kaya "gömülü" çıktı; düzeltilmedi.

## Düzeltmeler

1. **Fener 7 gerçek kıyıda** (`src/fener/arazi.ts` → `KIYI_SEKISI`, `src/fener/deliklerTaslak.ts` → `delik7`). Kolun deniz kenarı kıyı
   çizgisinin üstünde; girinti, bant ve sekinin çevresi sahnenin kendi denizi (eski mor levha kalktı). Kara yanında 2,2 m düz kaya, sonra yar.
   Pistin üstü denizden 0,4 m yukarıda; kayanın suya değdiği yerde ince köpük. Kıyı çizgisinin yerinde kaymasın diye geçişli arazinin ızgarası
   kıyı sekilerinde 0,75 m (her yerde 1,5 m; `zeminGecisi.ts` → `kiyiAralik`, DENEME). **Kısa yol tahta köprü** (Kemal): yer, açı, en aynı (0,28 m); iki ucu kola ve sekiye 0,15 m oturur; yanları kenarsız,
   altında iki çift direk. Köprünün zemini `tahta` (yeni satır; yavaşlaması çim kadar, sesi tahta). Kroki güncellendi.
2. **Fener 6 yarın kenarında**: pistin deniz kenarından 0,45 m sonra yar dik iner, altı deniz (seki denizden 4 m; DENEME).
3. **Duvar boyunca kayma** (`src/oyun/fizik.ts` → `degme`, `src/oyun/ayarlar.ts` → `kaymaSuresi`, `kaymaBenzerlik`, `kaymaOrani`; DENEME):
   kavisli duvar kısa düz parçalardan kurulu; boyunca kayan top her parçanın ekinde ≈ 9° yeniden çarpıp sekiyordu. Top son 0,4 sn içinde aynı
   yöne bakan (≈ 25°'den az fark) bir duvara değdiyse ve yeni değme ≈ 14°'den sığsa sekmez, kayar; kayan değme çarpma sayılmaz (ses ve
   titreşim yok). İlk çarpma, köşe ve karşı duvar eskisi gibi. İki turda da geçerli.
4. **Fener'in bitki ve kayaları zemine oturur** (`src/fener/FenerOnizleme.tsx` → `dagit`, `TABAN`): eğimde nesne ortadaki yüksekliğe
   konduğu için yokuş aşağı yanı havadaydı. Artık tabanının çevresindeki en alçak yere göre iner; tabanı denize taşan ya da yarı boyundan
   fazla inmesi gereken yere (çok dik yar) konmaz. Bu yüzden bazı kaya ve bitkiler yer değiştirdi ya da çıktı (sahnedeki parça sayısı 2180'den 2140'a indi; yerleri eskiden de
   kodla dağıtılıyordu).

Delik geometrisi, par, zemin sürtünme değerleri ve Sıcak Ege paleti değişmedi (zemin tablosuna yalnız `tahta` satırı eklendi).

## Denenmedi

- Gerçek telefonda.
- Kayma kuralından sonra par denetimi (36 delik) yeniden yapılmadı; titreme ölçümü yeniden yapıldı (yukarıda).
- Fener 6 ve 7'nin tarayıcıda parmakla oynanması (yalnız görüntü ve fizik denendi; delik ve pist ölçüleri değişmediği için fizik aynı).
- Stadyum modeli ve fener modelindeki "havada" parçalara gözle bakılmadı (duvara bitişik olduğu düşünülüyor).
- Arazi 0,75 m'lik satır ve sütunlarla biraz büyüdü; telefonda hız denenmedi.
