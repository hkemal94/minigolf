# Düzada Minigolf Club · Fener Turu: kalan 12 deliğin planı (taslak)

Kems Ajans · Oyun Tasarımcısı · 08-12-2026 · Mesai Modu işi (Kemal, 8 Aralık; Ajan Kolu iletti).
**Taslak, Kemal onaylamadı.** Ölçü, eğim, par ve zorluk DENEME. Delik adı yok (yalnız numara). Kurgu metni yok.

**Ne istendi:** 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 15 ve 17. deliklerin planı. Var olan 1, 6, 8, 14, 16 ve 18'le birlikte
kolaydan finale bir akış, her delik için kuşbakışı kroki, genel harita ve galeri satırları.

**Bakılan kaynaklar:**
- Oyun deposu, ana dalın kopyası (yalnız okundu): `CLAUDE.md`; `docs/tasarim-belgesi.md` 3.1–3.4 (Fener kararları, Adım 0, 1, 2),
  3.2 (engel ve yüzey kuralları), 3.3 (zorluk dalgası) ve kararların geçmişi (5–7 Aralık); `docs/yol-haritasi.md` (Fener maddeleri);
  `docs/galeri.json` ve `docs/galeri/fener-arazi/`, `docs/plan/ornek-delik-15.png` (çizim dili için);
  `src/fener/delikler.ts` (18 deliğin kaba yeri), `src/fener/deliklerTaslak.ts` (1, 6, 8, 14, 16, 18'in kodu), `src/fener/arazi.ts`
  (düzlükler, kıyı, Sahil Yolu, patika), `src/oyun/fizik.ts`, `src/oyun/ayarlar.ts`, `src/oyun/hareketli.ts` (parça türleri).
- KKM künyesi `docs/03-duzada-kunyesi.md`: Deniz Feneri 19. yüzyıl, Liman Mahallesi, limanı yukarıdan görür; Fener Burnu 118 m,
  yamacında fener; ziyarete açık, içine çıkılır; 1970'lerde otomatiğe geçti, bekçi evi sonra sahil güvenliğin kullanımına geçti;
  Sahil Yolu'nun üstünde Deniz Feneri; Liman'ın yeri önceden "fener ve koyun çevresi zeytinlik".

**Ulaşılamayan:** 5 Aralık'taki ilk plan dosyası (`minigolf-fener-turu-plani-05-12.md`) ajans deposunda bulunamadı. Bu plan onun yerine
tasarım belgesindeki Adım 0 sırasını (Kemal, 5 Aralık akşam kabul etti) esas aldı. Krokiler elle yazılmış SVG; bu oturumda görüntü
aracı olmadığı için **tarayıcıda açılıp bakılmadı** (denenmedi).

**Kemal'in kuralları bu planda:** tur akşam, fenerin ışığı döner. **Bayrak kuralı:** her yeşilde tek delik, tek bayrak; bayrak deliğin
içine dikili, yeşilin dışında bayrak yok. Krokilerde de böyle çizildi. Sıra ve her deliğin yeri, zorluğu, par'ı Kemal'in 5 Aralık kararındaki
gibi; bu plan sırayı değiştirmez, yalnız kalan deliklerin içini doldurur.

## 18 deliğin akışı

Dalga: iki-üç delik zorlaşır, bir nefes deliği gelir; tur iki zor delikle biter (belge 3.3). Nefes delikleri 5, 9, 12, 16.
"Bir delik, bir yeni şey" (belge 3.2): her yeni engel türü bir delikte tek başına gelir, sonra öbürleriyle karışır.

- 1 · avlu, kulenin kapısı · kolay · par 2 · **var** (düz kısa pist; yeni şey: vuruş)
- 2 · avlu duvarının dışı · orta · par 3 · plan (yeni şey: duvarın ucundan dönmek, duvardan sekmek)
- 3 · avludan yamaca iniş · orta · par 3 · plan (yeni şey: yokuş aşağı, topun hızlanması)
- 4 · yamaç, zeytinler · zor · par 4 · plan (yeni şey: ağaç gövdelerinin arasından geçmek; iniş ve kuru otla karışık)
- 5 · yamaç, alt taş set · kolay · par 2 · plan (nefes)
- 6 · burnun ucu, yarın kenarı · orta · par 3 · **var** (yeni şey: deniz; kenarsız yan)
- 7 · kıyı kayalığı · zor · par 4 · plan (yeni şey: kısa yol mu uzun yol mu seçimi)
- 8 · yamaç patikası, yokuş yukarı · zor · par 4 · **var** (yeni şey: yokuş yukarı ve kuru ot)
- 9 · yamaç, üst taş set · kolay · par 2 · plan (nefes)
- 10 · avlunun dışındaki kayalar · orta · par 3 · plan (yeni şey: iki kaya arasındaki dar kapı; 18'in geçidini önceden öğretir)
- 11 · kulenin çevresi · zor · par 4 · plan (yeni şey: yan eğim; kavisli duvardan sekme)
- 12 · bekçi evinin önü · kolay · par 2 · plan (nefes)
- 13 · avlunun yola bakan yanı · orta · par 3 · plan (karışım: açık kenar ve çalılar)
- 14 · fenerin içi, galeri · zor · par 4 · **var** (halka pist)
- 15 · fenerin içi, fener odası · orta · par 3 · plan (yeni şey: dönen kol, turun ilk hareketlisi; önce sabit)
- 16 · fenerin içi, dönen merdiven · kolay · par 2 · **var** (nefes)
- 17 · burnun sırtı · zor · par 4 · plan (yeni şey: iki yanı açık dar sırt, yokuş yukarı)
- 18 · burnun tepesi · en zor · par 4 · **var** (final: fenerin ışığına bağlı geçit)

Toplam par 56 (DENEME; belgeyle aynı). Çizimler: `docs/galeri/fener-plan/delik-02.svg` … `delik-17.svg` ve `genel-harita.svg`.

Ortak notlar (bütün planlı delikler):
- Ölçüler kroki ölçeğinden okunur, hepsi DENEME; pist uzunlukları belgedeki 5–14 m aralığında, enler 0,9–1,3 m (10'da 2 m).
- Kenar: Stadyum'daki ince kiremit bordür (`kenar()`); kenarsız yan "dışarı" sayılır (+1, son yerine; belge 2. bölüm).
- Yüzey değerleri oyundakiler (`FENER_FIZIK`): toprak, kaya, taş, kuru ot. Yeni yüzey yok.
- Her delik yapılırken Stadyum'daki gibi botla ölçülür (tek vuruşta, iki vuruşta giren yol var mı); par buna göre Kemal'e sorulur.

## Delikler

### 2 · Avlu duvarının dışı (orta, par 3 DENEME)
- **Konum:** avlunun yola bakan açık yanından başlar, güney duvarının ucundan dolanıp duvarın dışında batıya gider. Kaynak: belge 3.4
  Adım 0 ("duvarın ucundan dolanır"; modelde avlunun duvarı üç yanda, yola bakan yanı açık). Duvarın tam yeri modelden ölçülür.
- **Tarif:** L biçimli pist: önce düz, köşede sağa döner. Duvarın ucu köşede pistin içine biraz taşar; düz çizgi kapalı, top ya dış
  köşenin kenarından ya da duvardan sekerek döner. Delik ikinci kolun sonunda, duvara yakın.
- **Engel ve eğim:** avlunun taş duvarı (ikinci kolun iç kenarı ve köşedeki ucu). Eğim yok.
- **Ölçü (DENEME):** ilk kol ≈ 5,5 m, ikinci kol ≈ 6 m, en ≈ 1,1 m; duvarın ucu köşede ≈ 0,4 m içeri.
- **Kod parçaları:** `kutu` (toprak zemin, delikli), `kenar`, duvar için `duvar()` (sekme `FIZIK.bordurSekme` ya da taşa göre),
  yerleşim 1'deki gibi `konum: [x, ARAZI.fenerY + 0,04, z]`.
- **Risk:** fizikteki duvar modeldeki duvarla birebir olmazsa top görünen duvarın içinden geçer; köşede topun duvarla kenar arasında
  sıkışmaması için ara en az 0,6 m.

### 3 · Avludan yamaca iniş (orta, par 3)
- **Konum:** avlunun güneybatısından yamaca iner (108 → 106 m). Kaynak: belge 3.4 Adım 0; yamaç künyede "Fener Burnu'nun yamacında fener".
- **Tarif:** düz başlangıç, sonra yokuş aşağı iniş; inişin sonunda hafif sağa kıvrım. Kıvrımda bir maki öbeği düz çizgiyi keser.
  Hızlanan top fazla güçle arka kenara çarpar; ölçülü vuruş ödüllenir.
- **Engel ve eğim:** maki öbeği (6'daki gibi). İniş: 8'deki yokuşun oranı (DENEME), ters yönde.
- **Ölçü (DENEME):** ≈ 10 m, en ≈ 1,1 m; iniş bölümü ≈ 3,7 m.
- **Kod parçaları:** `rampa` (8'deki yokuş, ters), `kutu`, `kenar` (yokuşta basamak basamak, 8'deki döngü), maki için `silindir`
  (`FENER_FIZIK.makiSekme`), arazi düzlemesi için `DUZLUKLER`'e bir satır, `yerlestir()` ve `yoneAci()`.
- **Risk:** inişten sonra kısa düzlük topu durduramazsa delik şansa kalır; düzlüğün boyu botla ayarlanır.

### 4 · Yamaç, zeytin ağaçları (zor, par 4)
- **Konum:** yamacın ortası (92 → 82 m). Kaynak: belge 3.4 Adım 0; künyede Liman'ın yeri önceden "fener ve koyun çevresi zeytinlik".
  Zeytinlerin bugün orada durması çıkarım (önizlemede de zeytin var).
- **Tarif:** uzun iniş; yolun ortasında iki zeytin gövdesi sırayla sağda ve solda durur, top aralarından kıvrılarak geçer. Üstte sağa
  kıvrım; kıvrımın dış kenarı kuru ot. Delik kıvrımdan sonra.
- **Engel ve eğim:** iki zeytin gövdesi (taçları yalnız görünüş, engel değil), kuru ot şeridi; boyuna iniş.
- **Ölçü (DENEME):** ≈ 13,5 m, en ≈ 1,25 m; gövde yarıçapı ≈ 0,26 m; kuru ot şeridi ≈ 0,3 m.
- **Kod parçaları:** `rampa`, `kutu`, `kenar`, gövdeler için `silindir` (`FIZIK.direkSekme`), kuru ot `FENER_FIZIK.kuruOtYavaslama`.
- **Risk:** uzun pist telefonda kameranın topu izlemesini zorlar; gövdeler arası 0,5 m'den darsa top takılıp titrer.

### 5 · Yamaç, alt taş set (kolay, par 2; nefes)
- **Konum:** yamaçtaki alt taş set (50 m). Taş setler künyede yok; önizlemede öneri olarak çizildi ve Kemal sırayı bu setle kabul etti
  (belge 3.4 Adım 0). Setin yeri `DUZLUKLER[0]`'da hazır.
- **Tarif:** kısa, düz pist; arka kenarı setin kuru taş duvarı. Tek vuruşta girme sevinci; yeni şey öğretmez.
- **Engel ve eğim:** yok; arka kenar duvar.
- **Ölçü (DENEME):** ≈ 4,5 × 1,2 m.
- **Kod parçaları:** `kutu` (delikli), `kenar`, arka kenar `duvar()`, `yerlestir(0, …)`.
- **Risk:** yok denecek kadar az; çok kolay kalırsa delik biraz kenara alınır.

### 7 · Kıyı kayalığı (zor, par 4)
- **Konum:** yarın dibinde, denizin hemen üstündeki kayalık seki (≈ 3 m). Sekinin yeri `DUZLUKLER[2]`'de. Seki künyede yok; belge
  3.4 Adım 0'da öneri. Girintinin biçimi öneri.
- **Tarif:** başlangıç kara yanında; pist denize uzanan bir sekiye dolanır, arada deniz girer. Uzun yol: kara yanından dolanıp sekiye
  dönmek (güvenli). Kısa yol: girintinin ağzındaki dar kaya dilinin üstünden geçmek (iki yanı deniz). Delik sekinin üstünde.
- **Engel ve eğim:** deniz (kenarsız yanlar, dışarı +1), dar kaya dili. Eğim yok.
- **Ölçü (DENEME):** kara yanı kol ≈ 9 m, en ≈ 0,9 m; seki ≈ 2 × 3,4 m; kaya dili ≈ 0,28 m eninde.
- **Kod parçaları:** 6'daki kenarsız kaya pist (`icerde` / `pistte` ile denize düşen dışarı), `kutu`, `kenar` (yalnız kara yanı ve arka),
  kaya dili döndürülmüş `kutu` (`duvar()` gibi açılı; üstü düz).
- **Risk:** kısa yol çok cezalıysa kimse denemez, çok kolaysa uzun yol anlamsızlaşır; dilin eni botla ayarlanır. Bu dilin yerin
  gerçeğine uyup uymadığı Kemal'e soruldu (soru 2).

### 9 · Yamaç, üst taş set (kolay, par 2; nefes)
- **Konum:** yamaçtaki üst taş set (84 m); yeri `DUZLUKLER[1]`'de hazır. Künye kaynağı 5'teki gibi.
- **Tarif:** kısa pist; ucu yarım daire, arkası setin kavisli kuru taş duvarı. Fazla güçle giden top yay boyunca sekip ortaya döner.
  5'ten farkı arka kenarın biçimi.
- **Engel ve eğim:** yok; kavisli arka duvar.
- **Ölçü (DENEME):** ≈ 5,6 × 1,3 m.
- **Kod parçaları:** `kutu`, `kenar`, kavisli duvar 16'daki gibi kısa `duvar()` parçalarından (kulenin duvarındaki 40 parça yöntemi).
- **Risk:** yay topu her seferinde deliğe getirirse tek vuruş çok sık olur; nefes deliği için sorun değil, botla bakılır.

### 10 · Avlunun dışındaki kayalar (orta, par 3)
- **Konum:** avlunun batı duvarının dışı, kayalık (108 m). Kaynak: belge 3.4 Adım 0 (modelde avlunun kayaları avlunun dışında).
- **Tarif:** geniş pist; yolun ortasında iki kaya, aralarında dar bir kapı. Kapıdan geçen top deliğe düz gider. Sağdaki yan geçit
  geniş ama kuru ot cebine çıkar, top yavaşlar. Üstte sağa kıvrım, delik sonda. 18'deki geçidin sabit eşi: final önceden öğretilir.
- **Engel ve eğim:** iki kaya (`kayaEngel`), kuru ot cebi. Eğim yok.
- **Ölçü (DENEME):** ≈ 11 m, en ≈ 2 m; kapı ≈ 0,44 m (18'in geçidinden biraz geniş), yan geçit ≈ 0,56 m.
- **Kod parçaları:** 18'deki iki kaya kutusu (`kutu`, `kayaEngel` görünüşü), `kutu`, `kenar`, kuru ot.
- **Risk:** kapı çok dar olursa sinir bozar; botla tek vuruşta kapıdan geçen yol sayısına bakılır.

### 11 · Kulenin çevresi (zor, par 4)
- **Konum:** kulenin dibi, kuzeydoğu çeyreği (108 m). Kaynak: belge 3.4 Adım 0; kulenin dış ölçüsü modelden (≈ 2,77 m).
- **Tarif:** pist kulenin dibini çeyrek turdan biraz fazla dolanır; iç kenarı kulenin duvarı. Pist dışa doğru hafif eğik, top duvardan
  uzaklaşmak ister. Delik kulenin ardında, başlangıçtan görünmez; top duvardan sekerek ya da eğime karşı vurularak gider.
- **Engel ve eğim:** kulenin kavisli duvarı; yan eğim (dışa doğru; oranı DENEME, delik yapılırken botla önerilir).
- **Ölçü (DENEME):** iç yarıçap ≈ 2,85 m, dış ≈ 4,15 m (en 1,3 m); ≈ 100°; orta çizgide ≈ 6 m.
- **Kod parçaları:** 16'daki `dilim()` (kulenin çevresinde dilim kutular; `egim` ile eğik yüz; burada eğim yarıçap yönünde, kutu
  90° çevrilerek), kulenin duvarı 16'daki 40 parçalık `duvar()` halkası, dış kenar aynı yöntemle bordür.
- **Risk:** eğik dilimlerin ek yerlerinde top zıplayabilir (16'daki 4 mm bindirme burada da gerek); eğim + kavis birlikte zor, botla
  iki vuruşta giren yol olduğu doğrulanmalı.

### 12 · Bekçi evinin önü (kolay, par 2; nefes)
- **Konum:** avlunun içinde, bekçi evinin önü (108 m). Künye: bekçi fenerin yanındaki evde yaşardı; ev otomatiğe geçişten sonra
  sahil güvenliğin kullanımına geçti. Belge: evin içine girilmez. Evin tam yeri modelden ölçülür.
- **Tarif:** kısa, düz pist evin önünden geçer; engel yok. Ev yalnız görünüş.
- **Ölçü (DENEME):** ≈ 5 × 1 m.
- **Kod parçaları:** 1'in kopyası (`kutu`, dört `kenar`), başka yer ve açı.
- **Risk:** pist modeldeki evin, çalıların ya da duvarın içine düşmesin; yer 1'deki gibi modelden ölçülür.

### 13 · Avlunun yola bakan yanı (orta, par 3)
- **Konum:** avlunun doğu yanı, Sahil Yolu'na bakan açık kenar (108 m). Künye: Sahil Yolu'nun üstünde Deniz Feneri. Model: avlunun yola
  bakan yanı açık.
- **Tarif:** hafif sola kıvrılan pist; yola bakan yanı kenarsız, öbür yanında avlu duvarının ucu ve iki çalı. Çalılar topu açık
  kenara doğru sıkıştırır; delik açık kenara yakın. Avludan yola çıkan top dışarı.
- **Engel ve eğim:** iki çalı (6'daki maki gibi), duvarın ucu, açık kenar. Eğim yok.
- **Ölçü (DENEME):** ≈ 9 m, en ≈ 1,2 m.
- **Kod parçaları:** `kutu`, `kenar` (yalnız sol ve arka), `silindir` (çalı), `icerde` ile açık yandan çıkış.
- **Risk:** avlu düz olduğu için açık kenardan çıkan top uzağa gider; dışarı sınırı pistin hemen yanına konur. Çalılar modeldeki
  çalılarla örtüşmeli.

### 15 · Fenerin içi: fener odası (orta, par 3)
- **Konum:** kulenin tepesi, camlı odanın içi, galeriyle aynı kat (≈ 125 m). Karar: Kemal 5 Aralık (14–16 fenerin içinde; 15 fener odası);
  bu eşya künyede tarif edilmez, her fenerde olan genel eşya olarak kullanılır, ad yok.
- **Tarif:** halka pist lambanın kaidesinin çevresinde; dış kenarı camlı duvar. Başlangıçla deliğin arasındaki kısa yol bir kenarla
  kapalı, top halkayı uzun yoldan (üç çeyrek) dolanır. Kaidede dönen bir kol halkayı süpürür; oyuncu kol geçince vurur. Belgeye göre
  turun ilk hareketlisi; **ilk sürümde kol sabit**, hareketlisi sonra.
- **Engel ve eğim:** lambanın kaidesi, camlı duvar (`camSekme`), kapatan kenar, dönen kol. Eğim yok.
- **Ölçü (DENEME):** kaide yarıçapı ≈ 0,55 m, cam ≈ 1,86 m (modelden, 14'teki gibi); kolun boyu ≈ 1,6 m; kolun hızı soru 1.
- **Kod parçaları:** 14'teki halka (`silindir` cam, `kutu` döşeme), kaide `silindir`; kol Stadyum'un dönen kolu (`src/oyun/hareketli.ts`,
  `kol17`) ya da 18'deki `FENER_ISIK` saatine bağlı `Hareketli`; `icMekan: true`.
- **Risk:** kol ucuyla cam arasında top sıkışmamalı (ara topun birkaç katı); kolu fenerin ışığına bağlamak görsel olarak güzel ama
  8 sn'lik tur bu küçük halkada hızlı gelebilir.

### 17 · Burnun sırtı (zor, par 4)
- **Konum:** Sahil Yolu'nu geçip patika boyunca sırta çıkar (112 m). Kaynak: belge 3.4 Adım 0; patika KKM haritasında var, künyede yok.
- **Tarif:** dar bir sırt, yokuş yukarı; iki yanı yamaç, kenarsız. Ortası en dar. Sol kenarda kısa bir kuru ot şeridi kenardan düşmeden
  önce topu yavaşlatır. Güç yetmezse top geri yuvarlanır (8'deki gibi). Delik sırtın üstünde, düzlükte.
- **Engel ve eğim:** iki yanı açık (dışarı +1), kuru ot şeridi; boyuna yokuş (8'deki oran, DENEME).
- **Ölçü (DENEME):** ≈ 10,8 m; uçlarda en ≈ 1,4 m, ortada ≈ 0,9 m.
- **Kod parçaları:** 8'deki `rampa` ve geri yuvarlanma, 6'daki kenarsız yan (`icerde`/`pistte`), kuru ot, `kenar` (yalnız baş ve son),
  patikanın doğrultusu `PATIKA`'dan.
- **Risk:** geri yuvarlanan top yandan düşerse çok cezalı olur; başlangıçta arka kenar ve yokuşun dibinde geniş yer şart. 18'den önce
  ikinci zor delik; yorucu gelirse en genişletilir.

## İlk kodlanacak 2–3 delik önerisi

1. **5** (alt taş set, nefes): düzlüğü `DUZLUKLER[0]`'da hazır; yalnız `kutu`, `kenar`, `duvar()`. En kolayı.
2. **9** (üst taş set, nefes): düzlüğü `DUZLUKLER[1]`'de hazır; kavisli duvar 16'daki yöntemle.
3. **12** (bekçi evinin önü, nefes): 1'in kopyası; yalnız yeri modelden ölçülür.

Üçü de yeni parça istemiyor, turdaki üç nefes boşluğunu doldurur. Sonra 2 ve 3 (turun başı), ardından 10 ve 13, en sonra 4, 7, 11,
15 ve 17 (eğim, deniz, hareketli; bot ölçümü daha uzun).

## Kemal'e sorular

1. **Minigolf Fener 15: fener odasındaki dönen kol hangi hızla dönsün?** (Belgeye göre 15 turun ilk hareketlisi, ilk sürümde sabit.)
   - (a) Fenerin ışığıyla aynı turda (8 sn); 18'deki ışığı önceden öğretir. **(önerilen)**
   - (b) Kendi yavaş hızıyla (Stadyum 17'deki kol gibi).
   - (c) Bu turda sabit kalsın; hareketli yalnız 18.
2. **Minigolf Fener 7: kıyı kayalığındaki delik nasıl olsun?**
   - (a) Kısa yol ve uzun yol: girintinin ağzında dar kaya dili (risk) ya da kara yanından dolanmak (güvenli). **(önerilen)**
   - (b) Yalnız uzun yol, deniz bir yanda (6'ya yakın, daha sakin).
   - (c) Yalnız kaya dili (köprü gibi, daha zor).
3. **Minigolf Fener: önce hangi delikler kodlansın?**
   - (a) 5, 9, 12: üç nefes deliği; düzlükleri ya da benzeri hazır, yeni parça yok. **(önerilen)**
   - (b) 2, 3, 5: turun başından sırayla.
   - (c) 10 ve 15: finali hazırlayan kapı ve dönen kol.
