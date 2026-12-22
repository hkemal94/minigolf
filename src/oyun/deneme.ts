// GİZLİ DENEME ANAHTARI (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla";
// seçim "gizli deneme anahtarı", dört oyunda aynı). İki aşamalı giriş (Kemal, 13 Aralık 2026: "7 kere falan basmak
// istemiyorum; ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir şifre
// olsun"): Ayarlar → Hakkında → Sürüm satırı (açılır) → "Deneme kodu" düğmesi → kod alanı ve "Aç". Doğru kod girilince bu
// telefon "deneme" olur ve telefonda hatırlanır; yanlış kodda alan sessizce kapanır. Deneme modunda turların yıldız kilidi
// açık; yıldız, tur sonucu, pul normal işler (kilit açmak ilerlemeyi doldurmaz). Delikleri henüz olmayan tur yine oynanmaz.
// Kod: src/oyun/ayarlar.ts → DENEME_KODU. Gerçek bir kilit değil: kod kaynakta ve web sürümünün dosyalarında okunabilir.
//
// Mağaza sürümünde giriş hiç yok (DK Lite'taki yöntem, docs/deneme-girisi.md): derleme ayarı VITE_DENEME_GIRISI=kapali
// (.env.magaza, `npm run build:magaza`). O derlemede Sürüm satırı yok, telefonda kayıtlı deneme modu açılmaz; kod
// ve giriş paketten çıkar. Web deneme sürümünde (GitHub Pages, `npm run build`) giriş açık.

// Derleme anında sabitlenir: mağaza derlemesinde false, girişin kodu pakete hiç girmez.
export const DENEME_GIRISI: boolean = import.meta.env.VITE_DENEME_GIRISI !== 'kapali';

// Web'de görünen "Deneme sürümü", "Deneme turu bitti", "Rozetler (deneme)" yazıları mağaza derlemesinde yok (22 Aralık 2026): ekranlar bunu sorar.
// Yazıları çizen yerlerde data-deneme="web-deneme-yazisi" durur; araclar/deneme-denetimi.mjs mağaza paketinde kalmadığını denetler.
export const WEB_DENEMESI: boolean = DENEME_GIRISI;

const ANAHTAR = 'minigolf.denemeModu';

function oku(): boolean {
  try {
    return window.localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = DENEME_GIRISI && typeof window !== 'undefined' ? oku() : false;

export const denemeAcikMi = (): boolean => DENEME_GIRISI && acik;

export function denemeAyarla(ac: boolean): void {
  if (!DENEME_GIRISI) return;
  acik = ac;
  try {
    if (ac) window.localStorage.setItem(ANAHTAR, '1');
    else window.localStorage.removeItem(ANAHTAR);
  } catch {
    // Saklanamazsa yalnız bu açılışta geçerli.
  }
}

// Girilen kod doğru mu: büyük-küçük harf ve baştaki, sondaki boşluk önemsiz. Kod, girişi çizen yerden verilir
// (src/menu/Hakkinda.tsx); böylece mağaza derlemesinde kod pakete girmez.
export function denemeKoduDogruMu(girilen: string, kod: string): boolean {
  return DENEME_GIRISI && girilen.trim().toLocaleLowerCase('tr-TR') === kod.toLocaleLowerCase('tr-TR');
}
