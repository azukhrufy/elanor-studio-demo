import { useCallback, useEffect, useState } from 'react';

/**
 * Demo anti double-booking.
 *
 * Di produksi, kunci sebenarnya berada di database:
 *   ALTER TABLE "booking" ADD CONSTRAINT no_double_booking
 *     EXCLUDE USING gist (space_id WITH =, tstzrange(start_at, end_at) WITH &&);
 * Kunci itu yang menjamin satu slot tidak bisa dipesan dua kali, apa pun yang
 * terjadi di browser. Hook ini meniru perilakunya: cek -> kunci -> baru simpan,
 * sehingga pada demo terlihat jelas slot yang sudah diambil langsung terkunci.
 */

const STORAGE_KEY = 'elanor-demo-bookings-v1';

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function seedBookings() {
  const now = new Date();
  const inDays = (n) => {
    const d = new Date(now);
    d.setDate(d.getDate() + n);
    return isoDate(d);
  };
  // Beberapa slot sudah terisi supaya anti double-booking terlihat saat demo.
  return [
    { id: 'seed-1', spaceId: 'tropical', date: inDays(1), hour: 9, name: 'Dinda & Raka', type: 'Prewedding' },
    { id: 'seed-2', spaceId: 'tropical', date: inDays(1), hour: 13, name: 'Keluarga Wibowo', type: 'Family' },
    { id: 'seed-3', spaceId: 'limbo-white', date: inDays(2), hour: 10, name: 'Nadia P.', type: 'Personal' },
    { id: 'seed-4', spaceId: 'pastel', date: inDays(2), hour: 15, name: 'Salsa A.', type: 'Portrait' },
    { id: 'seed-5', spaceId: 'silver', date: inDays(3), hour: 11, name: 'Brand Lookbook', type: 'Commercial' },
    { id: 'seed-6', spaceId: 'vintage', date: inDays(3), hour: 14, name: 'Rangga & Ayu', type: 'Prewedding' },
  ];
}

function readStore() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedBookings();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeStore(list) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBookings(readStore());
    setReady(true);
  }, []);

  const keyOf = useCallback((spaceId, date, hour) => `${spaceId}|${date}|${hour}`, []);

  const isBooked = useCallback(
    (spaceId, date, hour) => bookings.some((b) => keyOf(b.spaceId, b.date, b.hour) === keyOf(spaceId, date, hour)),
    [bookings, keyOf]
  );

  const bookedOn = useCallback(
    (date) => bookings.filter((b) => b.date === date),
    [bookings]
  );

  /** Cek -> kunci -> simpan. Mengembalikan null kalau slot sudah diambil. */
  const book = useCallback(
    (payload) => {
      const snapshot = readStore();
      const taken = snapshot.some(
        (b) => b.spaceId === payload.spaceId && b.date === payload.date && b.hour === payload.hour
      );
      if (taken) return null;

      const record = {
        id: `bk-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      writeStore([...snapshot, record]);
      setBookings([...snapshot, record]);
      return record;
    },
    []
  );

  const reset = useCallback(() => {
    writeStore([]);
    setBookings([]);
  }, []);

  const reseed = useCallback(() => {
    const s = seedBookings();
    writeStore(s);
    setBookings(s);
  }, []);

  return { bookings, ready, isBooked, bookedOn, book, reset, reseed, keyOf };
}

export { isoDate };
