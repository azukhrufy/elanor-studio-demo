import {
  Box,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Stack,
  Text,
} from '@chakra-ui/react';

/**
 * Bagian "Masalah & Solusi Sistem Booking".
 *
 * Konten ini ditujukan untuk PEMILIK bisnis saat presentasi — menjelaskan kenapa
 * mereka butuh sistem booking. Bukan untuk dikonsumsi pelanggan mereka.
 *
 * Karena itu TIDAK dirender di web publik (lihat pages/index.js). Komponen ini
 * disimpan agar bisa dipakai ulang di deck penawaran atau halaman "kenapa kami".
 */

const PROBLEMS = [
  {
    title: 'Jadwal tidak pasti',
    text: 'Calon penyewa harus menunggu balasan chat untuk tahu apakah ruang masih kosong.',
  },
  {
    title: 'Double booking',
    text: 'Dua admin bisa menerima chat di waktu yang sama untuk satu slot yang sama.',
  },
  {
    title: 'Verifikasi manual',
    text: 'Pembayaran dicek dan dicatat satu per satu, tanpa catatan slot yang terpusat.',
  },
];

const SOLUTIONS = [
  {
    title: 'Ketersediaan real-time',
    text: 'Slot kosong dan slot terisi langsung terlihat sebelum calon penyewa menghubungi Anda.',
  },
  {
    title: 'Slot terkunci di database',
    text: 'Satu slot hanya bisa dipesan satu kali. Penguncian dilakukan di tingkat database, bukan di tampilan.',
  },
  {
    title: 'Catatan otomatis',
    text: 'Setiap booking tersimpan rapi: siapa, ruangan mana, jam berapa, dan tipe sesinya.',
  },
];

export default function PainPoints() {
  return (
    <Box as="section" id="kenapa-sistem-booking" py={{ base: 20, md: 28 }} bg="creamDark">
      <Container maxW="7xl">
        <Stack spacing={5} mb={14} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Kenapa Sistem Booking
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Masalah yang muncul{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              setiap hari
            </Text>
            .
          </Heading>
        </Stack>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={12}>
          <GridItem>
            <Stack spacing={8}>
              {PROBLEMS.map((p, i) => (
                <Flex key={p.title} gap={5}>
                  <Text className="serif" fontSize="2.5rem" lineHeight="1" color="sand">
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                  <Box>
                    <Heading as="h3" fontSize="xl" mb={2} color="ink">
                      {p.title}
                    </Heading>
                    <Text color="muted" lineHeight="1.8">
                      {p.text}
                    </Text>
                  </Box>
                </Flex>
              ))}
            </Stack>
          </GridItem>

          <GridItem>
            <Box bg="sage.800" color="cream" borderRadius="2xl" p={{ base: 8, md: 10 }} h="100%">
              <Text fontSize="xs" letterSpacing="0.28em" textTransform="uppercase" opacity="0.72" mb={8}>
                Yang berubah dengan sistem booking
              </Text>
              <Stack spacing={9}>
                {SOLUTIONS.map((s) => (
                  <Box key={s.title}>
                    <Heading as="h3" fontSize="xl" mb={2} color="cream">
                      {s.title}
                    </Heading>
                    <Text opacity="0.8" lineHeight="1.85">
                      {s.text}
                    </Text>
                  </Box>
                ))}
              </Stack>
            </Box>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
