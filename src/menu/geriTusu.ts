import { useEffect, useRef } from 'react';
import { Capacitor } from '@capacitor/core';

// TELEFONUN GERİ TUŞU (Kemal, 8 Aralık 2026: "geri oyunu hiçbir zaman kapatmaz"). Oyun tek sayfa; eskiden tarayıcının
// geçmişinde oyuna ait kayıt yoktu, Android'in geri tuşu (ya da geri kaydırma) oyundan çıkıp bir önceki siteye dönüyordu.
// Şimdi oyun açıkken geçmişte hep tek bir "ara kayıt" durur. Geri tuşu bu kaydı alınca oyunun içindeki geri işi çalışır
// ve kayıt hemen yeniden konur (art arda hızlı geri de oyundan çıkmaz). Kurallar:
//   açık pencere → kapanır · delik → ana ekran (ilerleme korunur) · Ayarlar, Hakkında, açık metin → bir üst
//   ana ekran → "Çıkmak istiyor musun?"; Evet → tarayıcının kendi geri davranışı (tarayiciyaBirak).
// Geri işleri bir yığında durur: en son açılan (en üstteki) önce çalışır. Ekran useGeriTusu(is, aktif) der.
// Telefon uygulamasında (25 Aralık 2026) geçmiş kullanılmaz: geri tuşu doğrudan Android'den gelir (MainActivity.java → "telefonGeri"),
// "Evet" uygulamayı kapatır. Yöntem Cards Club'daki gibi.
// Kart oyunundaki (Cards Club, src/oyun/geriYigini.ts) yapının bu oyuna uyarlanmışı.

type Kayit = { no: number; is: () => void };
const yigin: Kayit[] = [];
let sira = 0;
let kuruldu = false;
let araKayit = false; // geçmişte bizim koyduğumuz ara kayıt duruyor mu
let yoksay = 0; // kendi geri almamızdan gelecek "popstate" sayısı
let birakildi = false; // Evet denince: geri tuşu tarayıcıya bırakıldı

const TELEFON = Capacitor.isNativePlatform();
const ARA = { minigolfGeri: true };

function araKoy() {
  if (TELEFON || araKayit || birakildi || yigin.length === 0) return;
  window.history.pushState(ARA, '');
  araKayit = true;
}

function geriBasildi() {
  if (yoksay > 0) {
    yoksay--;
    // Evet: ara kayıt geri alındı; şimdi asıl geri (tarayıcı ne yapıyorsa: önceki site, uygulamayı kapatma).
    if (birakildi) window.history.back();
    return;
  }
  araKayit = false; // geri tuşu ara kaydı tüketti
  if (birakildi) return;
  const ust = yigin[yigin.length - 1];
  // Kayıt hemen yeniden konur: ikinci hızlı geri de oyunda kalır.
  araKoy();
  ust?.is();
}

function kur() {
  if (kuruldu) return;
  kuruldu = true;
  if (TELEFON) {
    window.addEventListener('telefonGeri', () => yigin[yigin.length - 1]?.is());
    return;
  }
  window.addEventListener('popstate', geriBasildi);
  // Evet'ten sonra tarayıcı geri gidemediyse (önceki sayfa yok) oyun açık kalır: ilk dokunuşta geri tuşu yeniden oyunun olur.
  window.addEventListener('pointerdown', () => {
    if (!birakildi) return;
    birakildi = false;
    araKoy();
  });
}

// Bir geri işi ekler (aktif false iken eklemez). En son eklenen önce çalışır.
export function useGeriTusu(is: () => void, aktif = true) {
  const son = useRef(is);
  son.current = is;
  useEffect(() => {
    if (!aktif) return;
    kur();
    const no = ++sira;
    yigin.push({ no, is: () => son.current() });
    araKoy();
    return () => {
      const i = yigin.findIndex((x) => x.no === no);
      if (i >= 0) yigin.splice(i, 1);
    };
  }, [aktif]);
}

// "Çıkmak istiyor musun?" → Evet: ara kaydı geri alır, sonra tarayıcı kendi geri davranışını yapar.
export function tarayiciyaBirak() {
  if (TELEFON) {
    void import('@capacitor/app').then(({ App }) => App.exitApp());
    return;
  }
  birakildi = true;
  if (araKayit) {
    araKayit = false;
    yoksay++;
  }
  window.history.back();
}
