import { useMemo, useState } from 'react';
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
  Input,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { SPACES, OPEN_HOUR, CLOSE_HOUR, BUSINESS, rupiah } from '@/lib/data';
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

function nextDays(n) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    out.push(d);
  }
  return out;
}

const HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i);
const fmtHour = (h) => `${String(h).padStart(2, '0')}.00`;

export default function BookingForm() {
  const { bookings, ready, isBooked, book, reseed, reset } = useBookings();
  const toast = useToast();

  const [spaceId, setSpaceId] = useState('tropical');
  const [date, setDate] = useState(isoDate(new Date()));
  const [startHour, setStartHour] = useState(null);
  const [duration, setDuration] = useState(2);
  const [form, setForm] = useState({ name: '', phone: '', type: SESSION_TYPES[0], note: '' });
  const [confirmation, setConfirmation] = useState(null);

  const space = SPACES.find((s) => s.id === spaceId);
  const days = useMemo(() => nextDays(14), []);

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
        title: 'Pilih jam mulai',
        description: 'Klik salah satu slot yang masih tersedia.',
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
        title: 'Slot baru saja diambil',
        description: 'Silakan pilih jam lain. Slot yang sudah terisi tidak bisa dipesan dua kali.',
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
        title: 'Slot sudah terisi',
        description: 'Ada booking lain yang masuk lebih dulu. Pilih jam berbeda.',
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
      title: 'Booking berhasil',
      description: 'Slot sudah terkunci untuk Anda.',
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
            Booking Slot
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Pilih ruang, pilih jam,{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              langsung terkunci
            </Text>
            .
          </Heading>
          <Text fontSize="lg" color="muted" lineHeight="1.8">
            Slot yang sudah dipesan orang lain langsung tidak bisa dipilih lagi. Tidak ada lagi
            double booking, dan tidak perlu menunggu balasan chat untuk tahu jadwal kosong.
          </Text>
        </Stack>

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
                    {SPACES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.chapter}
                      </option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel fontSize="sm" color="muted" letterSpacing="0.14em" textTransform="uppercase">
                    2 · Pilih Tanggal
                  </FormLabel>

                  <Box border="1px" borderColor="sand" borderRadius="lg" overflow="hidden" bg="cream">
                    <Flex
                      justify="space-between"
                      align="center"
                      px={4}
                      py={2.5}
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
                        {new Date(date).toLocaleDateString('id-ID', {
                          month: 'long',
                          year: 'numeric',
                        })}
                      </Text>
                      <Text fontSize="xs" color="muted">
                        14 hari ke depan
                      </Text>
                    </Flex>

                    <SimpleGrid columns={{ base: 4, sm: 7 }} spacing={0}>
                      {days.map((d) => {
                        const value = isoDate(d);
                        const active = value === date;
                        return (
                          <Box
                            as="button"
                            key={value}
                            type="button"
                            onClick={() => {
                              setDate(value);
                              setStartHour(null);
                            }}
                            px={1}
                            py={2.5}
                            minH="58px"
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            justifyContent="center"
                            gap={0.5}
                            bg={active ? 'sage.700' : 'transparent'}
                            color={active ? 'cream' : 'ink'}
                            borderRight="1px"
                            borderBottom="1px"
                            borderColor="sand"
                            cursor="pointer"
                            _hover={{ bg: active ? 'sage.800' : 'creamDark' }}
                            transition="background-color 0.15s ease"
                          >
                            <Text
                              fontSize="10px"
                              letterSpacing="0.06em"
                              textTransform="uppercase"
                              opacity={active ? 0.85 : 0.55}
                              whiteSpace="nowrap"
                              lineHeight="1"
                            >
                              {d.toLocaleDateString('id-ID', { weekday: 'short' })}
                            </Text>
                            <Text fontSize="15px" fontWeight={600} lineHeight="1.1">
                              {d.getDate()}
                            </Text>
                          </Box>
                        );
                      })}
                    </SimpleGrid>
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
                      {availableCount} slot tersedia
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
                  Kunci Slot Sekarang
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
                  Ringkasan Booking
                </Text>
                <Stack spacing={3} mt={5}>
                  <Flex justify="space-between">
                    <Text opacity="0.72" fontSize="sm">
                      Ruangan
                    </Text>
                    <Text fontWeight={500}>{space?.name}</Text>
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

                <Flex justify="space-between" align="baseline">
                  <Text opacity="0.72" fontSize="sm">
                    Estimasi
                  </Text>
                  <Text className="serif" fontSize="2xl">
                    {startHour !== null ? rupiah(Math.round((space?.chapter === 'Chapter II' ? 225000 : 275000) * duration)) : '—'}
                  </Text>
                </Flex>
              </Box>

              {confirmation && (
                <Alert status="success" borderRadius="xl" bg="sage.50" border="1px" borderColor="sage.200">
                  <AlertIcon color="sage.700" />
                  <Box>
                    <Text fontWeight={600} color="sage.800" fontSize="sm">
                      Slot terkunci untuk {confirmation.name}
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
                    Slot {space?.name}
                  </Text>
                  <Badge colorScheme="green" borderRadius="full" px={3}>
                    {availableCount} tersedia
                  </Badge>
                </Flex>

                <Text fontSize="xs" color="muted" lineHeight="1.7" mb={5}>
                  Warna gelap menandakan slot sudah dipesan orang lain dan tidak bisa dipilih.
                  Sistem menolak booking ganda secara otomatis.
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
                    {bookings.length} slot sudah dipesan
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
