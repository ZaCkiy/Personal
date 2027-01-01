/**
 * KONFIGURASI PARALLAX (Kedalaman Normal 1.0x)
 * ============================================
 * File ini mengatur kecepatan gerak scroll (PARALLAX_LAYER_ENTRIES)
 * serta ukuran (scale) dan posisi (top, left, bottom, right) khusus untuk
 * 3 objek utama di dalam .island-rig:
 *   - house     -> Rumah
 *   - island    -> Island / Pulau Utama
 *   - waterfall -> Cliff / Tebing Air Terjun
 *
 * Cara mengubah posisi & ukuran secara manual:
 * - scale  : Pengali ukuran relatif objek (1 = ukuran standar, 1.1 = +10%, 0.9 = -10%)
 * - top    : Jarak dari sisi ATAS (.island-rig) dalam persen (%). Isi `null` jika tidak dipakai.
 * - left   : Jarak dari sisi KIRI (.island-rig) dalam persen (%). Isi `null` jika tidak dipakai.
 * - bottom : Jarak dari sisi BAWAH (.island-rig) dalam persen (%). Isi `null` jika memakai `top`.
 * - right  : Jarak dari sisi KANAN (.island-rig) dalam persen (%). Isi `null` jika memakai `left`.
 *
 * Breakpoint:
 * - desktop : lebar layar > 900px
 * - mobile  : lebar layar <= 900px
 */

export const PARALLAX_LAYER_ENTRIES = Object.freeze([
  Object.freeze({ name: "sky", speed: 0.06, group: "bg" }),
  Object.freeze({ name: "clouds", speed: 0.11, group: "bg" }),
  Object.freeze({ name: "waterfall", speed: -0.03, group: "rig" }),
  Object.freeze({ name: "house", speed: -0.05, group: "rig" }),
  Object.freeze({ name: "island", speed: -0.08, group: "rig" })
]);

export const PARALLAX_OBJECT_LAYOUT = {
  /** Rumah (House) */
  house: {
    desktop: {
      scale: 0.5,       // Ubah ukuran rumah di Desktop (contoh: 1.08 untuk memperbesar 8%)
      top: 68.1,      // Posisi ATAS (%) di Desktop
      left: 29.6,     // Posisi KIRI (%) di Desktop
      bottom: null, // Posisi BAWAH (%) — isi angka & set top: null jika ingin patokan bawah
      right: null     // Posisi KANAN (%) — isi angka & set left: null jika ingin patokan kanan
    },
    mobile: {
      scale: 1,       // Ubah ukuran rumah di HP
      top: 31.1,      // Posisi ATAS (%) di HP
      left: 29.6,     // Posisi KIRI (%) di HP
      bottom: null,   // Posisi BAWAH (%) di HP
      right: null     // Posisi KANAN (%) di HP
    }
  },

  /** Pulau Utama (Island) */
  island: {
    desktop: {
      scale: 0.5,       // Ubah ukuran pulau di Desktop
      top: 35,         // Posisi ATAS (%) di Desktop
      left: 0,        // Posisi KIRI (%) di Desktop
      bottom: null, // Posisi BAWAH (%) di Desktop
      right: null     // Posisi KANAN (%) di Desktop
    },
    mobile: {
      scale: 1,       // Ubah ukuran pulau di HP
      top: 0,         // Posisi ATAS (%) di HP
      left: 0,        // Posisi KIRI (%) di HP
      bottom: null,   // Posisi BAWAH (%) di HP
      right: null     // Posisi KANAN (%) di HP
    }
  },

  /** Tebing & Air Terjun (Cliff / Waterfall) */
  waterfall: {
    desktop: {
      scale: 0.5,       // Ubah ukuran cliff/air terjun di Desktop
      top: 59.1,      // Posisi ATAS (%) di Desktop
      left: 46.8,     // Posisi KIRI (%) di Desktop
      bottom: null,   // Posisi BAWAH (%) di Desktop
      right: null     // Posisi KANAN (%) di Desktop
    },
    mobile: {
      scale: 1,       // Ubah ukuran cliff/air terjun di HP
      top: 22.8,      // Posisi ATAS (%) di HP
      left: 46.8,     // Posisi KIRI (%) di HP
      bottom: null,   // Posisi BAWAH (%) di HP
      right: null     // Posisi KANAN (%) di HP
    }
  }
};
