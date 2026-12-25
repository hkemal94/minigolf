// Oyunda yazan sürüm Android paketinin ayarından gelir (android/app/build.gradle → versionName; vite.config.ts), ayrıca elle yazılmaz.
// Sondaki ".0" yazılmaz: 1.0.0 ekranda "1.0", 1.0.1 "1.0.1" (Cards Club'daki gibi).
export const SURUM: string = __SURUM__;
