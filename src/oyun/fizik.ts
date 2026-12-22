import { FIZIK } from './ayarlar';
import type { Zemin } from './zeminler';

// OYNANABİLİR PROTOTİP · fizik. Tek bir top için yazılmış küçük bir çözücü (hazır kütüphane değil;
// neden: tasarım belgesi 6.4). Ekrandan bağımsızdır: aynı kod oyunda ve denemede (scripts/) çalışır,
// aynı vuruş her seferinde aynı sonucu verir.
//
// Dünya: düşey eksende dönebilen kutular (zemin, basamak, bordür, direk, koltuk, ağ) ve bir delik.
// Top gerçek bir küredir: her adımda yerçekimi eklenir, top ilerler, değdiği her kutudan dışarı itilir;
// değme yönündeki hız seker (kutunun sekme katsayısı), yana doğru hız sürtünmeyle azalır. Zemindeki
// sürtünme yuvarlanma direncidir (yavaşlama = sürtünme × yerçekimi). Delik gerçek bir oyuktur: top
// kenarın üstünden döner, hızlıysa karşı kenara çarpıp atlar, yavaşsa içine düşer.

export type Kutu = {
  cx: number; // merkez (x, z)
  cz: number;
  hx: number; // yarı ölçüler (kutunun kendi ekseninde)
  hz: number;
  cos: number; // kutunun x ekseninin dünyadaki yönü
  sin: number;
  y0: number; // alt, üst
  y1: number;
  sekme: number; // değme yönünde kalan hızın oranı
  surtunme: number; // değme yüzeyinde sürtünme katsayısı
  delikli?: boolean; // üst yüzünde delik var
  kap: number; // kaba eleme için yarıçap
  // Dik silindir (top filesi, mankenin ayak tabanı): yarıçap hx; hz kullanılmaz.
  silindir?: boolean;
  // Eğik üst yüz (köprü): üst yüzün yüksekliği y1 + egim × (kutunun kendi z ekseninde merkeze uzaklık).
  // Yalnız üst yüzle değer; kenarları açıktır (yandan düşen top aşağı iner).
  egim?: number;
  // Hareketli engel (15–18; src/oyun/hareketli.ts): o anki hızı. Kutu (ox, oz) çevresinde w (radyan/sn) döner ve
  // (vx, vz) ile kayar; çarpma bu hıza göre hesaplanır (kapı topu iter, kol topa vurur).
  hiz?: { vx: number; vz: number; w: number; ox: number; oz: number };
  // Aşılabilir engel (Stadyum koltukları; Kemal, 9 Aralık 2026: tam güçte top koltukların üstünden aşsın). Yandan bu hızdan
  // (m/s) hızlı çarpan top seker yerine asmaY yüksekliğinin üstüne sıçrar (FIZIK.koltukAsmaHizi; DENEME).
  asmaHizi?: number;
  asmaY?: number;
  // Topun yuvarlandığı zeminin türü (src/oyun/zeminler.ts → zeminli; yuvarlanma sesi bunu okur). Duvarda, engelde yok.
  zemin?: Zemin;
};

// Hareketli engeller: zamana bağlı kutular. kur(zaman) kutuların yerini ve hızını o ana getirir.
export type Hareketli = {
  zaman: number; // deliğin açılışından beri geçen süre (sn)
  kutular: Kutu[]; // dunya.kutular içindeki hareketli kutular
  kur: (zaman: number) => void;
};

export type Delik = { x: number; y: number; z: number; yaricap: number; derinlik: number };

export type Dunya = {
  kutular: Kutu[];
  delik: Delik;
  topYaricap: number;
  // Topun oyun alanında olup olmadığı (uçuşta da bakılır).
  icerde: (x: number, y: number, z: number) => boolean;
  // Top durduğunda pistte mi (koltuğun üstü gibi bir yerde durduysa dışarı sayılır).
  pistte: (x: number, y: number, z: number) => boolean;
  // Dışarı çıkan top suya mı düştü (suya düşme sesi; 9 Aralık 2026). Yoksa su yok sayılır.
  suda?: (x: number, z: number) => boolean;
  hareketli?: Hareketli;
};

export type Top = {
  x: number; // topun merkezi
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  duruyor: boolean;
  delikte: boolean;
  disarida: boolean;
  sakin: number; // kaç saniyedir çok yavaş
  sure: number; // bu vuruş kaç saniyedir sürüyor
  carpma: number; // bu vuruşta duvara, eşyaya çarpma sayısı
  enHizliCarpma: number; // son adımdaki en sert çarpmanın hızı (çarpma titreşimi ve sesi okur: Sahne → src/ses/ses.ts)
  itildi: boolean; // duran top hareketli bir engelin çarpmasıyla yola çıktı (vuruş değil)
  asiyor: boolean; // top bir koltuğun üstünden sıçradı, henüz yere inmedi (aşılabilir engellerin yanları yok sayılır)
  yerde: boolean; // son adımda zemine değdi (yuvarlanma sesi okur: src/ses/yuvarlanma.ts; havadaki top sessiz)
  zemin: Zemin | null; // en son değdiği zeminin türü (zeminler.ts; yuvarlanma sesi bununla zemini seçer; delik ağzı sayılmaz)
  // Son duvar değmesi (9 Aralık 2026, mühendislik taraması): ne zaman (bu vuruşun saniyesi) ve duvarın yönü (yatay birim). Kavisli
  // duvar boyunca kayan top her kısa parçada yeniden sekmesin diye (degme → kayma).
  duvarSure: number;
  duvarNx: number;
  duvarNz: number;
  // Son duvar değmesinde topun yeri (10 Aralık 2026, dar aralık): karşı yüze değince arada ne kadar yol aldığına bakılır.
  duvarX: number;
  duvarZ: number;
  darSayac: number; // art arda kaç kez karşı yüzlerin arasında gidip geldi (dar aralık)
};

export const yeniTop = (x: number, y: number, z: number): Top => ({
  x, y, z, vx: 0, vy: 0, vz: 0, duruyor: true, delikte: false, disarida: false, sakin: 0, sure: 0, carpma: 0, enHizliCarpma: 0, itildi: false, asiyor: false, yerde: false, zemin: null, duvarSure: -1, duvarNx: 0, duvarNz: 0, duvarX: 0, duvarZ: 0, darSayac: 0,
});

// a → b arasında, verilen ende ve yükseklikte duvar.
export function duvar(a: [number, number], b: [number, number], y0: number, y1: number, en: number, sekme: number, surtunme: number): Kutu {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const boy = Math.hypot(dx, dz) || 1e-9;
  const hx = boy / 2 + en / 2;
  const hz = en / 2;
  return { cx: (a[0] + b[0]) / 2, cz: (a[1] + b[1]) / 2, hx, hz, cos: dx / boy, sin: dz / boy, y0, y1, sekme, surtunme, kap: Math.hypot(hx, hz) };
}

// Eksenlere paralel kutu.
export function kutu(x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, sekme: number, surtunme: number, delikli = false): Kutu {
  const hx = (x1 - x0) / 2;
  const hz = (z1 - z0) / 2;
  return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx, hz, cos: 1, sin: 0, y0, y1, sekme, surtunme, delikli, kap: Math.hypot(hx, hz) };
}

// Dik silindir: merkez (x, z), yarıçap, alt ve üst.
export function silindir(x: number, z: number, r: number, y0: number, y1: number, sekme: number, surtunme: number): Kutu {
  return { cx: x, cz: z, hx: r, hz: r, cos: 1, sin: 0, y0, y1, sekme, surtunme, kap: r * Math.SQRT2, silindir: true };
}

// Bir noktanın altındaki en üst zeminin türü (vuruş sesi zemine göre seçilir; duran topun son değdiği tür başlangıçta boştur).
export function alttakiZemin(d: Dunya, x: number, z: number): Zemin | null {
  let enUst = -Infinity;
  let tur: Zemin | null = null;
  for (const k of d.kutular) {
    if (!k.zemin || k.y1 <= enUst) continue;
    const dx = x - k.cx;
    const dz = z - k.cz;
    if (Math.abs(dx * k.cos + dz * k.sin) > k.hx || Math.abs(-dx * k.sin + dz * k.cos) > k.hz) continue;
    enUst = k.y1;
    tur = k.zemin;
  }
  return tur;
}

// Eksenlere paralel, z boyunca eğik üst yüzlü döşeme: z0'da üst yüz yA, z1'de yB. Kalınlık aşağıya doğru.
export function rampa(x0: number, x1: number, z0: number, z1: number, yA: number, yB: number, kalinlik: number, sekme: number, surtunme: number, delikli = false): Kutu {
  const hx = (x1 - x0) / 2;
  const hz = (z1 - z0) / 2;
  const orta = (yA + yB) / 2;
  return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx, hz, cos: 1, sin: 0, y0: Math.min(yA, yB) - kalinlik, y1: orta, sekme, surtunme, delikli, kap: Math.hypot(hx, hz), egim: (yB - yA) / (z1 - z0) };
}

// Topu değme noktasından dışarı iter, hızını düzeltir. (nx, ny, nz): yüzeyden topa doğru birim yön.
// (sx, sz): yüzeyin o noktadaki yatay hızı (hareketli engel; sabit yüzeyde 0). Hesap yüzeye göre yapılır.
function degme(t: Top, nx: number, ny: number, nz: number, girme: number, sekme: number, surtunme: number, sx = 0, sz = 0): void {
  t.x += nx * girme;
  t.y += ny * girme;
  t.z += nz * girme;
  if (sx !== 0 || sz !== 0) {
    t.vx -= sx;
    t.vz -= sz;
    degme(t, nx, ny, nz, 0, sekme, surtunme);
    t.vx += sx;
    t.vz += sz;
    return;
  }
  const vn = t.vx * nx + t.vy * ny + t.vz * nz;
  if (vn >= 0) return;
  let e = -vn > FIZIK.sekmeEsigi ? sekme : 0;
  if (ny < 0.7) {
    // Kayma (9 Aralık 2026, mühendislik taraması: "duvarlar titreyerek sekiyor"): kavisli duvar (kulenin duvarı, merdiven, set
    // duvarı) kısa düz parçalardan kurulu; boyunca kayan top her parçanın ekinde küçük bir açıyla yeniden çarpıp sekiyordu (saniyede
    // birkaç kez). Top az önce aynı yöne bakan bir duvara değdiyse ve bu değme sığ açılıysa sekmez, duvar boyunca kayar.
    const yatay = Math.hypot(nx, nz) || 1;
    const dnx = nx / yatay;
    const dnz = nz / yatay;
    const teget = Math.sqrt(Math.max(0, t.vx * t.vx + t.vy * t.vy + t.vz * t.vz - vn * vn));
    const yakinda = t.duvarSure >= 0 && t.sure - t.duvarSure < FIZIK.kaymaSuresi;
    const benzerlik = dnx * t.duvarNx + dnz * t.duvarNz;
    if (e > 0 && yakinda && benzerlik > FIZIK.kaymaBenzerlik && -vn < FIZIK.kaymaOrani * teget) e = 0;
    // Dar aralık (10 Aralık 2026; Fener 6 ve 13'te maki / çalı ile kenar, Stadyum 13'te bank ile duvar, 16'da blok ile duvar): her
    // değme ayrı bir sekme olarak çözülünce top birbirine bakan iki yüzün arasında, birkaç santimde 4–6 kez gidip geliyordu (titreme).
    // Top karşı yüze bakan bir yüzeyden az önce ve az ötede (darAralik) sekmişse bu bir gidip gelmedir; ikinci gidip gelmede (aralık
    // çok darsa, darSiki, ilkinde) artık sekmez, yüze dayanır (yana hızı sürtünmeyle kalır). İki engelin arasından bir kez sekip geçen
    // top ve geniş aralık eskisi gibi.
    const ara = Math.hypot(t.x - t.duvarX, t.z - t.duvarZ);
    const gidipGelme = yakinda && benzerlik < FIZIK.darKarsi && ara < FIZIK.darAralik;
    t.darSayac = gidipGelme ? t.darSayac + 1 : 0;
    if (e > 0 && (t.darSayac >= 2 || (gidipGelme && ara < FIZIK.darSiki))) e = 0;
    t.duvarSure = t.sure;
    t.duvarNx = dnx;
    t.duvarNz = dnz;
    t.duvarX = t.x;
    t.duvarZ = t.z;
  }
  const itme = -(1 + e) * vn;
  t.vx += itme * nx;
  t.vy += itme * ny;
  t.vz += itme * nz;
  // Sürtünme: yüzeye paralel hızı, itmeyle orantılı azaltır (en çok sıfıra kadar).
  const vn2 = t.vx * nx + t.vy * ny + t.vz * nz;
  const tx = t.vx - vn2 * nx;
  const ty = t.vy - vn2 * ny;
  const tz = t.vz - vn2 * nz;
  const th = Math.hypot(tx, ty, tz);
  if (th > 1e-9) {
    const azalt = Math.min(surtunme * itme, th) / th;
    t.vx -= tx * azalt;
    t.vy -= ty * azalt;
    t.vz -= tz * azalt;
  }
  if (ny < 0.7 && e > 0) { // kayan (sekmeyen) değme çarpma sayılmaz: ses ve titreşim yok
    t.carpma += 1;
    if (-vn > t.enHizliCarpma) t.enHizliCarpma = -vn;
  }
}

// Bir hesap adımı. dt sabittir (FIZIK.adim).
export function adimAt(t: Top, d: Dunya, dt: number = FIZIK.adim): void {
  if (t.duruyor || t.disarida) return;
  const R = d.topYaricap;
  t.enHizliCarpma = 0;
  t.vy -= FIZIK.yercekimi * dt;
  t.x += t.vx * dt;
  t.y += t.vy * dt;
  t.z += t.vz * dt;

  let yerde = false;
  let zemin: Zemin | null = null; // bu adımda değilen zeminin türü (yuvarlanma sesi)
  let yereIndi = false; // aşılabilir olmayan bir yüzeye üstten değdi (sıçrayan top indi)
  const c = d.delik;
  for (let i = 0; i < d.kutular.length; i++) {
    const k = d.kutular[i];
    const dx = t.x - k.cx;
    const dz = t.z - k.cz;
    const kap = k.kap + R;
    if (dx > kap || dx < -kap || dz > kap || dz < -kap) continue;
    if (t.y - R > k.y1 + (k.egim !== undefined ? Math.abs(k.egim) * k.hz : 0) || t.y + R < k.y0) continue;

    // Delik: top deliğin ağzının üstündeyse ya da içindeyse zemin yerine deliğin kenarı, duvarı ve tabanı.
    if (k.delikli) {
      const rx = t.x - c.x;
      const rz = t.z - c.z;
      const ro = Math.hypot(rx, rz);
      if (ro < c.yaricap) {
        if (ro > 1e-9) {
          // En yakın katı nokta: ağzın kenarı (top yukarıdaysa) ya da deliğin duvarı (top aşağıdaysa).
          const px = c.x + (rx / ro) * c.yaricap;
          const pz = c.z + (rz / ro) * c.yaricap;
          const py = Math.min(t.y, c.y);
          const ex = t.x - px;
          const ey = t.y - py;
          const ez = t.z - pz;
          const u2 = ex * ex + ey * ey + ez * ez;
          if (u2 < R * R && u2 > 1e-14) {
            const u = Math.sqrt(u2);
            if (ey / u > 0.7) yerde = true;
            degme(t, ex / u, ey / u, ez / u, R - u, FIZIK.delikKenarSekme, k.surtunme);
          }
        }
        const taban = c.y - c.derinlik;
        if (t.y - R < taban) {
          yerde = true;
          degme(t, 0, 1, 0, taban - (t.y - R), FIZIK.delikTabanSekme, 0.3);
        }
        if (t.y < c.y - R * 0.5) t.delikte = true;
        continue;
      }
    }

    // Eğik üst yüz: yalnız yüzün kendisiyle değer (top döşemenin üstündeyse).
    if (k.egim !== undefined) {
      const lx = dx * k.cos + dz * k.sin;
      const lz = -dx * k.sin + dz * k.cos;
      if (lx < -k.hx || lx > k.hx || lz < -k.hz || lz > k.hz) continue;
      const yuz = k.y1 + k.egim * lz;
      const ters = 1 / Math.sqrt(1 + k.egim * k.egim);
      const uzak = (t.y - yuz) * ters; // yüzden topun merkezine dik uzaklık
      if (uzak >= R || t.y < yuz - (yuz - k.y0) * 0.5) continue;
      const ez = -k.egim * ters;
      yerde = true;
      zemin = k.zemin ?? zemin;
      yereIndi = true;
      degme(t, -ez * k.sin, ters, ez * k.cos, R - uzak, k.sekme, k.surtunme);
      continue;
    }

    // Dik silindir: eksene en yakın nokta.
    if (k.silindir) {
      const ro = Math.hypot(dx, dz);
      const qy = t.y > k.y1 ? k.y1 : t.y < k.y0 ? k.y0 : t.y;
      const ic = ro <= k.hx;
      const qx = ic ? dx : (dx / ro) * k.hx;
      const qz = ic ? dz : (dz / ro) * k.hx;
      let ex = dx - qx;
      let ey = t.y - qy;
      let ez = dz - qz;
      const u2 = ex * ex + ey * ey + ez * ez;
      if (u2 >= R * R) continue;
      let girme: number;
      if (u2 > 1e-14) {
        const u = Math.sqrt(u2);
        ex /= u;
        ey /= u;
        ez /= u;
        girme = R - u;
      } else if (k.y1 - t.y < k.hx - ro) {
        ex = 0; ey = 1; ez = 0; girme = k.y1 - t.y + R;
      } else {
        const b = ro > 1e-9 ? ro : 1;
        ex = ro > 1e-9 ? dx / b : 1; ey = 0; ez = ro > 1e-9 ? dz / b : 0; girme = k.hx - ro + R;
      }
      if (ey > 0.7) {
        yerde = true;
        zemin = k.zemin ?? zemin;
      }
      degme(t, ex, ey, ez, girme, k.sekme, k.surtunme);
      continue;
    }

    // Küre ile kutu: kutunun topa en yakın noktası.
    const lx = dx * k.cos + dz * k.sin;
    const lz = -dx * k.sin + dz * k.cos;
    const qx = lx > k.hx ? k.hx : lx < -k.hx ? -k.hx : lx;
    const qz = lz > k.hz ? k.hz : lz < -k.hz ? -k.hz : lz;
    const qy = t.y > k.y1 ? k.y1 : t.y < k.y0 ? k.y0 : t.y;
    let ex = lx - qx;
    let ey = t.y - qy;
    let ez = lz - qz;
    const u2 = ex * ex + ey * ey + ez * ez;
    if (u2 >= R * R) continue;
    let girme: number;
    if (u2 > 1e-14) {
      const u = Math.sqrt(u2);
      ex /= u;
      ey /= u;
      ez /= u;
      girme = R - u;
    } else {
      // Topun merkezi kutunun içinde: en yakın yüzden çıkar.
      const px = k.hx - Math.abs(lx);
      const pz = k.hz - Math.abs(lz);
      const py = k.y1 - t.y;
      if (py <= px && py <= pz) {
        ex = 0; ey = 1; ez = 0; girme = py + R;
      } else if (px <= pz) {
        ex = lx >= 0 ? 1 : -1; ey = 0; ez = 0; girme = px + R;
      } else {
        ex = 0; ey = 0; ez = lz >= 0 ? 1 : -1; girme = pz + R;
      }
    }
    const nx = ex * k.cos - ez * k.sin;
    const nz = ex * k.sin + ez * k.cos;
    // Aşılabilir engel (koltuk): sıçrayan topun yanlarına değmesi yok sayılır; hızlı gelen top sıçrar (üstüne inen top değer).
    if (k.asmaHizi !== undefined && ey <= 0.7) {
      if (t.asiyor) continue;
      const yatay = Math.hypot(t.vx, t.vz);
      if (yatay >= k.asmaHizi && t.vx * nx + t.vz * nz < 0) {
        const yukseklik = Math.max(0, (k.asmaY ?? k.y1) + R + 0.02 - t.y);
        t.vx *= FIZIK.koltukAsmaKalan;
        t.vz *= FIZIK.koltukAsmaKalan;
        t.vy = Math.max(t.vy, Math.sqrt(2 * FIZIK.yercekimi * yukseklik));
        t.asiyor = true;
        continue;
      }
    }
    if (ey > 0.7) {
      yerde = true;
      zemin = k.zemin ?? zemin;
      if (k.asmaHizi === undefined) yereIndi = true;
    }
    if (k.hiz) {
      // Hareketli kutu: değme noktasının hızı = kayma + dönme (w × r).
      const h = k.hiz;
      const px = t.x - nx * R - h.ox;
      const pz = t.z - nz * R - h.oz;
      degme(t, nx, ey, nz, girme, k.sekme, k.surtunme, h.vx - h.w * pz, h.vz + h.w * px);
    } else {
      degme(t, nx, ey, nz, girme, k.sekme, k.surtunme);
    }
  }

  if (t.asiyor && yereIndi && t.vy <= 0.01) t.asiyor = false;
  t.yerde = yerde;
  if (zemin) t.zemin = zemin;

  if (!d.icerde(t.x, t.y, t.z)) {
    t.disarida = true;
    return;
  }

  // Durma: top yerde ve çok yavaşsa bir süre sonra durmuş sayılır.
  t.sure += dt;
  const hiz2 = t.vx * t.vx + t.vy * t.vy + t.vz * t.vz;
  if ((yerde && hiz2 < FIZIK.durmaHizi * FIZIK.durmaHizi) || t.sure > FIZIK.enUzunVurus) {
    t.sakin += dt;
    if (t.sakin >= FIZIK.durmaSuresi) {
      t.vx = 0;
      t.vy = 0;
      t.vz = 0;
      t.duruyor = true;
      if (!t.delikte && !d.pistte(t.x, t.y, t.z)) t.disarida = true;
    }
  } else {
    t.sakin = 0;
  }
}

// Topa vurur: yön (x, z) birim, hız m/s.
export function vur(t: Top, yonX: number, yonZ: number, hiz: number): void {
  t.vx = yonX * hiz;
  t.vy = 0;
  t.vz = yonZ * hiz;
  t.duruyor = false;
  t.sakin = 0;
  t.sure = 0;
  t.carpma = 0;
  t.itildi = false;
  t.asiyor = false;
  t.duvarSure = -1;
}

// Hareketli engellerin zamanını ilerletir (yoksa bir şey yapmaz).
export function zamaniIlerlet(d: Dunya, dt: number = FIZIK.adim): void {
  const h = d.hareketli;
  if (!h) return;
  h.zaman += dt;
  h.kur(h.zaman);
}

// Duran top bir hareketli engelle çakışıyorsa yola çıkar (engel topu iter). Vuruş sayılmaz.
export function hareketliItme(t: Top, d: Dunya): void {
  const h = d.hareketli;
  if (!h || !t.duruyor || t.delikte || t.disarida) return;
  const R = d.topYaricap;
  for (const k of h.kutular) {
    const dx = t.x - k.cx;
    const dz = t.z - k.cz;
    if (t.y - R > k.y1 || t.y + R < k.y0) continue;
    const lx = dx * k.cos + dz * k.sin;
    const lz = -dx * k.sin + dz * k.cos;
    const qx = lx > k.hx ? k.hx : lx < -k.hx ? -k.hx : lx;
    const qz = lz > k.hz ? k.hz : lz < -k.hz ? -k.hz : lz;
    // Yalnız gerçekten içine girince (topa dayanıp duran engel her adımda topu yeniden yola çıkarmasın).
    if ((lx - qx) ** 2 + (lz - qz) ** 2 < (R * 0.98) ** 2) {
      t.duruyor = false;
      t.sakin = 0;
      t.sure = 0;
      t.itildi = true;
      return;
    }
  }
}

// Top durana, deliğe düşene ya da dışarı çıkana kadar hesaplar (deneme ve arama için). Süre sınırı saniye.
// Hareketli engeller hesap boyunca kendi zamanlarıyla döner; bitince bugünkü yerlerine geri konur.
export function durana(t: Top, d: Dunya, sinir = 30): void {
  const n = Math.ceil(sinir / FIZIK.adim);
  const h = d.hareketli;
  const z0 = h ? h.zaman : 0;
  for (let i = 0; i < n && !t.duruyor && !t.disarida; i++) {
    if (h) zamaniIlerlet(d);
    adimAt(t, d);
  }
  if (h) {
    h.zaman = z0;
    h.kur(z0);
  }
}
