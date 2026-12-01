import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  HStack,
  IconButton,
  Input,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';
import { SPACES, PACKAGES, OPEN_HOUR, CLOSE_HOUR, BUSINESS, rupiah } from '@/lib/data';
import { useBookings, isoDate } from '@/lib/useBookings';

const SESSION_TYPES = [
  'Personal / Portrait',
  'Couple / Prewedding',
  'Family',
  'Graduation',
  'Birthday',
  'Maternity',
  'Commercial / Brand',
];

const DURATIONS = [2, 4, 6, 8];

const HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i);
const fmtHour = (h) => `${String(h).padStart(2, '0')}.00`;

/** Nama bulan & hari dalam Bahasa Indonesia (Senin pertama, konvensi lokal). */
const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

/** Booking dibuka sampai N bulan ke depan dari bulan berjalan. Ubah di sini bila perlu. */
const MAX_MONTHS_AHEAD = 6;

/** Potong jam ke tengah malam supaya perbandingan tanggal tidak salah karena waktu. */
const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

/**
 * Susun kalender satu bulan (Senin pertama). Sel kosong di awal/akhir bulan
 * diisi null supaya posisi tanggal selalu benar di bawah nama harinya.
 */
function buildMonthGrid(viewMonth) {
  const y = viewMonth.getFullYear();
  const m = viewMonth.getMonth();
  const firstWeekday = (new Date(y, m, 1).getDay() + 6) % 7; // Sen = 0 ... Min = 6
  const daysInMonth = new Date(y, m + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(startOfDay(new Date(y, m, d)));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function BookingForm() {
  const { bookings, ready, isBooked, book, reseed, reset } = useBookings();
  const toast = useToast();

  const [spaceId, setSpaceId] = useState('tropical');
  const [date, setDate] = useState(isoDate(new Date()));
  const [startHour, setStartHour] = useState(null);
  const [duration, setDuration] = useState(2);
  const [form, setForm] = useState({ name: '', phone: '', type: SESSION_TYPES[0], note: '' });
  const [confirmation, setConfirmation] = useState(null);

  /* --- Paket terbawa dari CTA (query ?paket=<id>) --- */
  const [packageId, setPackageId] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const q = new URLSearchParams(window.location.search).get('paket');
    if (q && PACKAGES.some((p) => p.id === q)) {
      setPackageId(q);
      // Sasarkan tampilan ke form booking bila dibuka lewat CTA.
      const el = document.getElementById('booking');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const selectedPackage = PACKAGES.find((p) => p.id === packageId) || null;

  // Ruangan yang boleh dipilih: hanya ruangan di dalam paket terpilih.
  // Tanpa paket terpilih, semua ruangan boleh dipilih.
  const allowedSpaces = useMemo(() => {
    if (!selectedPackage) return SPACES;
    return SPACES.filter(
      (s) => selectedPackage.rooms.includes(s.id) || (selectedPackage.facilities || []).includes(s.id)
    );
  }, [selectedPackage]);

  const space = SPACES.find((s) => s.id === spaceId);

  /* --- Navigasi bulan --- */
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const monthGrid = useMemo(() => buildMonthGrid(viewMonth), [viewMonth]);

  const minMonthTime = new Date(today.getFullYear(), today.getMonth(), 1).getTime();
  const maxMonthTime = new Date(today.getFullYear(), today.getMonth() + MAX_MONTHS_AHEAD, 1).getTime();
  const canGoPrev = viewMonth.getTime() > minMonthTime;
  const canGoNext = viewMonth.getTime() < maxMonthTime;

  const changeMonth = (delta) => {
    const next = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1);
    if (next.getTime() < minMonthTime || next.getTime() > maxMonthTime) return;
    setViewMonth(next);
  };

  // Jumlah booking pada bulan yang sedang ditampilkan.
  const bookedInMonth = useMemo(() => {
    const y = viewMonth.getFullYear();
    const m = viewMonth.getMonth();
    return bookings.filter((b) => {
      const d = new Date(b.date + 'T00:00:00');
      return d.getFullYear() === y && d.getMonth() === m;
    }).length;
  }, [bookings, viewMonth]);

  /**
   * Estimasi harga.
   * Bila paket dipilih, ambil harga paket untuk durasi tersebut (harga asli
   * pricelist, bukan tarif per jam dikalikan durasi). Tanpa paket, pakai tarif
   * per jam ruangan yang sedang dipilih.
   */
  const estimatePrice = useMemo(() => {
    if (selectedPackage) {
      const hit = selectedPackage.packs.find((p) => p.hours === duration);
      return hit ? hit.price : Math.round(selectedPackage.hourly * duration);
    }
    const roomRate = space?.chapter === 'Chapter II' ? 225000 : 275000;
    return roomRate * duration;
  }, [selectedPackage, duration, space]);

  const slots = useMemo(() => {
    return HOURS.map((h) => {
      const conflict = Array.from({ length: duration }).some((_, k) =>
        isBooked(spaceId, date, h + k)
      );
      const outOfRange = h + duration > CLOSE_HOUR;
      return { hour: h, available: !conflict && !outOfRange, conflict, outOfRange };
    });
  }, [spaceId, date, duration, isBooked, bookings]);

  const availableCount = slots.filter((s) => s.available).length;

  const handleBook = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      toast({
        title: 'Data belum lengkap',
        description: 'Mohon isi nama dan nomor WhatsApp.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    if (startHour === null) {
      toast({
        title: 'Pilih jam terlebih dahulu',
        description: 'Klik salah satu waktu yang masih tersedia.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Semua slot dalam durasi harus bebas — dicek ulang sebelum terkunci.
    const taken = Array.from({ length: duration }).some((_, k) => isBooked(spaceId, date, startHour + k));
    if (taken) {
      toast({
        title: 'Waktu itu baru saja diambil orang lain',
        description: 'Silakan pilih jam lain. Waktu yang sudah terisi tidak dapat dipesan dua kali.',
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
      setStartHour(null);
      return;
    }

    const rec = book({
      spaceId,
      date,
      hour: startHour,
      name: form.name,
      phone: form.phone,
      type: form.type,
      note: form.note,
      duration,
    });

    if (!rec) {
      toast({
        title: 'Waktu sudah terisi',
        description: 'Ada pemesanan lain yang masuk lebih dulu. Silakan pilih jam berbeda.',
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
      return;
    }

    // Kunci seluruh slot dalam durasi
    for (let k = 1; k < duration; k++) {
      book({ spaceId, date, hour: startHour + k, name: form.name, phone: form.phone, type: '(lanjutan)' });
    }

    setConfirmation({
      ...rec,
      spaceName: space.name,
      endHour: startHour + duration,
    });
    setStartHour(null);

    toast({
      title: 'Pemesanan berhasil',
      description: 'Waktu tersebut kini menjadi milik Anda.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box as="section" id="booking" py={{ base: 20, md: 28 }} bg="cream">
      <Container maxW="7xl">
        <Stack spacing={5} mb={12} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Pilih Jadwal
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Waktu Anda,{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              untuk Anda sendiri
            </Text>
            .
          </Heading>
          <Text fontSize="lg" color="muted" lineHeight="1.8">
            Pilih ruang dan jam yang Anda inginkan. Begitu ditentukan, waktu itu hanya milik
            Anda — tanpa perlu menunggu balasan chat, tanpa khawatir berbenturan dengan sesi lain.
          </Text>
        </Stack>

        {selectedPackage && (
          <Flex
            align="center"
            justify="space-between"
            gap={5}
            direction={{ base: 'column', sm: 'row' }}
            bg="sage.50"
            border="1px"
            borderColor="sage.200"
            borderRadius="2xl"
            px={{ base: 6, md: 8 }}
            py={5}
            mb={10}
          >
            <Flex align="center" gap={3}>
              <Badge bg="sage.700" color="cream" borderRadius="full" px={3} py={1} fontSize="xs">
                Paket terpilih
              </Badge>
              <Stack spacing={0}>
                <Text fontWeight={600} color="ink" fontSize="sm">
                  {selectedPackage.chapter} — {selectedPackage.name}
                </Text>
                <Text fontSize="xs" color="muted">
                  {selectedPackage.rooms.length} ruangan bebas dipakai · mulai{' '}
                  {rupiah(selectedPackage.packs[0].price)}
                </Text>
              </Stack>
            </Flex>
            <HStack spacing={2}>
              <Button
                as="a"
                href={`?paket=${selectedPackage.id}#harga`}
                size="sm"
                variant="ghost"
                color="sage.700"
                fontWeight={400}
              >
                Lihat detail
              </Button>
              <Button size="sm" variant="outline" borderColor="sage.700" color="sage.700" onClick={() => setPackageId(null)}>
                Ganti paket
              </Button>
            </HStack>
          </Flex>
        )}

        <Grid templateColumns={{ base: '1fr', lg: '1.15fr 0.85fr' }} gap={10} alignItems="start">
          {/* ---- FORM ---- */}
          <GridItem>
            <Box bg="white" border="1px" borderColor="sand" borderRadius="2xl" p={{ base: 6, md: 9 }}>
              <Stack spacing={6}>
                <FormControl>
                  <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase">
                    1 · Pilih Ruangan
                  </FormLabel>
                  <Select
                    value={spaceId}
                    onChange={(e) => {
                      setSpaceId(e.target.value);
                      setStartHour(null);
                    }}
                    variant="filled"
                    size="lg"
                    bg="cream"
                  >
                    {allowedSpaces.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.chapter}
                      </option>
                    ))}
                  </Select>
                  {selectedPackage && (
                    <Text fontSize="xs" color="sage.700" mt={2} lineHeight="1.6">
                      Hanya ruangan di dalam{' '}
                      <Text as="span" fontWeight={600}>
                        {selectedPackage.chapter}
                      </Text>{' '}
                      yang ditampilkan. Ingin ruangan lain?{' '}
                      <Text
                        as="button"
                        textDecoration="underline"
                        onClick={() => setPackageId(null)}
                        color="sage.800"
                      >
                        Hapus pilihan paket
                      </Text>
                    </Text>
                  )}
                </FormControl>

                <FormControl>
                  <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase">
                    2 · Pilih Tanggal
                  </FormLabel>

                  <Box border="1px" borderColor="sand" borderRadius="lg" overflow="hidden" bg="cream">
                    {/* Header bulan + navigasi */}
                    <Flex
                      justify="space-between"
                      align="center"
                      px={3}
                      py={2}
                      borderBottom="1px"
                      borderColor="sand"
                    >
                      <Text
                        fontSize="xs"
                        letterSpacing="0.16em"
                        textTransform="uppercase"
                        color="sage.700"
                        fontWeight={500}
                      >
                        {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                      </Text>
                      <HStack spacing={1}>
                        <IconButton
                          aria-label="Bulan sebelumnya"
                          icon={<ChevronLeftIcon boxSize={5} />}
                          size="sm"
                          variant="ghost"
                          borderRadius="md"
                          color="sage.800"
                          isDisabled={!canGoPrev}
                          onClick={() => changeMonth(-1)}
                        />
                        <IconButton
                          aria-label="Bulan berikutnya"
                          icon={<ChevronRightIcon boxSize={5} />}
                          size="sm"
                          variant="ghost"
                          borderRadius="md"
                          color="sage.800"
                          isDisabled={!canGoNext}
                          onClick={() => changeMonth(1)}
                        />
                      </HStack>
                    </Flex>

                    {/* Nama hari */}
                    <SimpleGrid columns={7} spacing={0}>
                      {WEEKDAYS.map((w) => (
                        <Box
                          key={w}
                          py={2}
                          textAlign="center"
                          borderRight="1px"
                          borderBottom="1px"
                          borderColor="sand"
                        >
                          <Text fontSize="10px" letterSpacing="0.08em" textTransform="uppercase" color="muted" lineHeight="1">
                            {w}
                          </Text>
                        </Box>
                      ))}
                    </SimpleGrid>

                    {/* Tanggal */}
                    <SimpleGrid columns={7} spacing={0}>
                      {monthGrid.map((d, i) => {
                        if (!d) {
                          return (
                            <Box
                              key={`blank-${i}`}
                              minH="52px"
                              bg="cream"
                              borderRight="1px"
                              borderBottom="1px"
                              borderColor="sand"
                            />
                          );
                        }

                        const value = isoDate(d);
                        const active = value === date;
                        const isPast = d.getTime() < today.getTime();
                        const isToday = d.getTime() === today.getTime();

                        return (
                          <Box
                            as="button"
                            key={value}
                            type="button"
                            disabled={isPast}
                            onClick={() => {
                              if (isPast) return;
                              setDate(value);
                              setStartHour(null);
                            }}
                            py={2}
                            minH="52px"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            bg={active ? 'sage.700' : isPast ? 'creamDark' : 'transparent'}
                            color={active ? 'cream' : isPast ? 'muted' : 'ink'}
                            borderRight="1px"
                            borderBottom="1px"
                            borderColor="sand"
                            cursor={isPast ? 'not-allowed' : 'pointer'}
                            opacity={isPast ? 0.45 : 1}
                            _hover={isPast ? {} : { bg: active ? 'sage.800' : 'creamDark' }}
                            transition="background-color 0.15s ease"
                            position="relative"
                          >
                            <Text fontSize="13px" fontWeight={active || isToday ? 600 : 400} lineHeight="1">
                              {d.getDate()}
                            </Text>
                            {isToday && !active && (
                              <Box
                                position="absolute"
                                bottom="7px"
                                w="4px"
                                h="4px"
                                borderRadius="full"
                                bg="sage.600"
                              />
                            )}
                          </Box>
                        );
                      })}
                    </SimpleGrid>

                    {/* Keterangan */}
                    <Flex justify="space-between" align="center" px={4} py={2}>
                      <Text fontSize="10px" color="muted" letterSpacing="0.06em">
                        Titik = hari ini · pudar = sudah lewat
                      </Text>
                      <Text fontSize="10px" color="sage.700" letterSpacing="0.06em">
                        {bookedInMonth} booking bulan ini
                      </Text>
                    </Flex>
                  </Box>
                </FormControl>

                <FormControl>
                  <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase">
                    3 · Durasi Sesi
                  </FormLabel>
                  <HStack spacing={3} flexWrap="wrap">
                    {DURATIONS.map((d) => (
                      <Button
                        key={d}
                        size="sm"
                        onClick={() => {
                          setDuration(d);
                          setStartHour(null);
                        }}
                        bg={d === duration ? 'sage.700' : 'cream'}
                        color={d === duration ? 'cream' : 'ink'}
                        border="1px"
                        borderColor={d === duration ? 'sage.700' : 'sand'}
                        _hover={{ bg: d === duration ? 'sage.800' : 'creamDark' }}
                      >
                        {d} jam
                      </Button>
                    ))}
                  </HStack>
                </FormControl>

                <FormControl>
                  <Flex justify="space-between" align="baseline" mb={3}>
                    <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase" mb={0}>
                      4 · Jam Mulai
                    </FormLabel>
                    <Text fontSize="xs" color="sage.700">
                      {availableCount} waktu tersedia
                    </Text>
                  </Flex>

                  <SimpleGrid columns={{ base: 3, sm: 4, md: 6 }} spacing={2}>
                    {slots.map((s) => {
                      const active = startHour === s.hour;
                      return (
                        <Box
                          as="button"
                          key={s.hour}
                          type="button"
                          isDisabled={!s.available}
                          disabled={!s.available}
                          onClick={() => setStartHour(s.hour)}
                          px={1}
                          py={2.5}
                          minH="56px"
                          display="flex"
                          flexDirection="column"
                          alignItems="center"
                          justifyContent="center"
                          gap={0.5}
                          borderRadius="lg"
                          bg={active ? 'sage.700' : s.available ? 'cream' : 'sand'}
                          color={active ? 'cream' : s.available ? 'ink' : 'sage.900'}
                          border="1px"
                          borderColor={active ? 'sage.700' : s.available ? 'sand' : 'sage.200'}
                          cursor={s.available ? 'pointer' : 'not-allowed'}
                          opacity={s.available ? 1 : 0.75}
                          _hover={s.available ? { bg: active ? 'sage.800' : 'creamDark' } : {}}
                          transition="background-color 0.15s ease"
                        >
                          <Text fontSize="13px" fontWeight={600} lineHeight="1.1" whiteSpace="nowrap">
                            {fmtHour(s.hour)}
                          </Text>
                          <Text
                            fontSize="8.5px"
                            letterSpacing="0.08em"
                            textTransform="uppercase"
                            opacity={0.85}
                            whiteSpace="nowrap"
                            lineHeight="1"
                          >
                            {s.available ? 'tersedia' : s.conflict ? 'terisi' : '—'}
                          </Text>
                        </Box>
                      );
                    })}
                  </SimpleGrid>
                </FormControl>

                <Divider borderColor="sand" />

                <FormControl>
                  <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase">
                    5 · Data Pemesan
                  </FormLabel>
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                    <Input
                      placeholder="Nama lengkap"
                      variant="filled"
                      size="lg"
                      bg="cream"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <Input
                      placeholder="Nomor WhatsApp"
                      variant="filled"
                      size="lg"
                      bg="cream"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    <Select
                      variant="filled"
                      size="lg"
                      bg="cream"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                    >
                      {SESSION_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </Select>
                    <Input
                      placeholder="Catatan (opsional)"
                      variant="filled"
                      size="lg"
                      bg="cream"
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                    />
                  </SimpleGrid>
                </FormControl>

                <Button size="lg" w="100%" onClick={handleBook} py={7} fontSize="md">
                  Konfirmasi Jadwal
                </Button>

                <Text fontSize="xs" color="muted" textAlign="center">
                  Dengan melanjutkan Anda setuju dihubungi melalui WhatsApp untuk konfirmasi
                  booking.
                </Text>
              </Stack>
            </Box>
          </GridItem>

          {/* ---- RINGKASAN & STATUS ---- */}
          <GridItem>
            <Stack spacing={6} position={{ lg: 'sticky' }} top={{ lg: '120px' }}>
              <Box bg="sage.800" color="cream" borderRadius="2xl" p={{ base: 6, md: 8 }}>
                <Text fontSize="xs" letterSpacing="0.28em" textTransform="uppercase" opacity="0.72">
                  Ringkasan Pemesanan
                </Text>
                <Stack spacing={3} mt={5}>
                  <Flex justify="space-between" align="baseline" gap={3}>
                    <Text opacity="0.72" fontSize="sm" whiteSpace="nowrap">
                      Paket
                    </Text>
                    <Text fontWeight={500} textAlign="right">
                      {selectedPackage ? selectedPackage.chapter : 'Belum dipilih'}
                    </Text>
                  </Flex>
                  <Flex justify="space-between" align="baseline" gap={3}>
                    <Text opacity="0.72" fontSize="sm" whiteSpace="nowrap">
                      Ruangan
                    </Text>
                    <Text fontWeight={500} textAlign="right">{space?.name}</Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text opacity="0.72" fontSize="sm">
                      Tanggal
                    </Text>
                    <Text fontWeight={500}>
                      {new Date(date).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text opacity="0.72" fontSize="sm">
                      Jam
                    </Text>
                    <Text fontWeight={500}>
                      {startHour !== null
                        ? `${fmtHour(startHour)} – ${fmtHour(startHour + duration)}`
                        : 'Belum dipilih'}
                    </Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text opacity="0.72" fontSize="sm">
                      Durasi
                    </Text>
                    <Text fontWeight={500}>{duration} jam</Text>
                  </Flex>
                </Stack>

                <Divider my={5} borderColor="rgba(247,242,235,0.22)" />

                <Flex justify="space-between" align="baseline" gap={3}>
                  <Text opacity="0.72" fontSize="sm">
                    Estimasi
                  </Text>
                  <Text className="serif" fontSize="2xl">
                    {startHour !== null ? rupiah(estimatePrice) : '—'}
                  </Text>
                </Flex>
                {startHour !== null && selectedPackage && (
                  <Text fontSize="10px" opacity="0.62" textAlign="right" mt={1}>
                    Harga paket {selectedPackage.chapter} untuk {duration} jam
                  </Text>
                )}
              </Box>

              {confirmation && (
                <Alert status="success" borderRadius="xl" bg="sage.50" border="1px" borderColor="sage.200">
                  <AlertIcon color="sage.700" />
                  <Box>
                    <Text fontWeight={600} color="sage.800" fontSize="sm">
                      Jadwal Anda sudah disiapkan untuk {confirmation.name}
                    </Text>
                    <Text fontSize="xs" color="muted" mt={1}>
                      {confirmation.spaceName} · {fmtHour(confirmation.hour)}–
                      {fmtHour(confirmation.endHour)} · {confirmation.type}
                    </Text>
                  </Box>
                </Alert>
              )}

              <Box bg="white" border="1px" borderColor="sand" borderRadius="2xl" p={{ base: 6, md: 7 }}>
                <Flex justify="space-between" align="center" mb={4}>
                  <Text fontSize="sm" fontWeight={600} color="ink">
                    Waktu tersedia — {space?.name}
                  </Text>
                  <Badge colorScheme="green" borderRadius="full" px={3}>
                    {availableCount} tersedia
                  </Badge>
                </Flex>

                <Text fontSize="xs" color="muted" lineHeight="1.7" mb={5}>
                  Warna pudar menandakan waktu sudah dipesan orang lain dan tidak dapat dipilih
                  lagi. Jadwal Anda aman sejak awal.
                </Text>

                <Flex gap={2} flexWrap="wrap">
                  {slots.map((s) => (
                    <Box
                      key={s.hour}
                      w="52px"
                      h="30px"
                      borderRadius="md"
                      bg={s.available ? 'sage.100' : 'creamDark'}
                      border="1px"
                      borderColor={s.available ? 'sage.200' : 'sand'}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize="10px"
                      color={s.available ? 'sage.800' : 'muted'}
                    >
                      {fmtHour(s.hour)}
                    </Box>
                  ))}
                </Flex>

                <Flex justify="space-between" align="center" mt={6} pt={5} borderTop="1px" borderColor="sand">
                  <Text fontSize="xs" color="muted">
                    {bookings.length} waktu sudah dipesan
                  </Text>
                  <HStack spacing={2}>
                    <Button size="xs" variant="ghost" color="muted" onClick={reseed} fontWeight={400}>
                      Isi data contoh
                    </Button>
                    <Button size="xs" variant="ghost" color="muted" onClick={reset} fontWeight={400}>
                      Reset
                    </Button>
                  </HStack>
                </Flex>
              </Box>

              <Box bg="creamDark" borderRadius="2xl" p={{ base: 6, md: 7 }}>
                <Text fontSize="sm" fontWeight={600} color="ink" mb={2}>
                  Butuh bantuan memilih ruangan?
                </Text>
                <Text fontSize="sm" color="muted" lineHeight="1.8" mb={5}>
                  Tim kami siap membantu Anda memilih ruangan yang paling cocok dengan konsep foto
                  Anda, atau menyesuaikan jam jika jadwal yang diinginkan penuh.
                </Text>
                <Button
                  as="a"
                  href={`https://wa.me/${BUSINESS.phoneRaw}`}
                  isExternal
                  size="sm"
                  variant="outline"
                  borderColor="sage.700"
                  color="sage.700"
                  w="100%"
                >
                  Chat kami di WhatsApp
                </Button>
              </Box>
            </Stack>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
