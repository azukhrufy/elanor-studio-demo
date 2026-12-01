import Head from 'next/head';
import {
  Box,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Spaces from '@/components/Spaces';
import Pricing from '@/components/Pricing';
import BookingForm from '@/components/BookingForm';
import Testimonials from '@/components/Testimonials';
import Contact, { Footer } from '@/components/Contact';
import { BUSINESS } from '@/lib/data';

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

function PainPoints() {
  return (
    <Box as="section" py={{ base: 20, md: 28 }} bg="creamDark">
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
            <Box
              bg="sage.800"
              color="cream"
              borderRadius="2xl"
              p={{ base: 8, md: 10 }}
              h="100%"
            >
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

export default function Home() {
  return (
    <>
      <Head>
        <title>Elanor Studio — Studio Foto Rental Bandung | Booking Slot Online</title>
        <meta
          name="description"
          content="Elanor Studio — 5 ruang berbeda untuk kebutuhan visual Anda. Tropical Space, Limbo White, Silver, Pastel, dan Vintage. Booking slot langsung, tanpa double booking."
        />
        <meta property="og:title" content="Elanor Studio — Studio Foto Rental Bandung" />
        <meta
          property="og:description"
          content="5 ruang berbeda untuk kebutuhan visual Anda. Booking slot online, langsung terkunci."
        />
        <meta property="og:type" content="website" />
      </Head>

      <Navbar />
      <Box as="main">
        <Hero />
        <PainPoints />
        <Spaces />
        <Pricing />
        <BookingForm />
        <Testimonials />
        <Contact />
      </Box>
      <Footer />
    </>
  );
}
