import Head from 'next/head';
import dynamic from 'next/dynamic';
import { Box } from '@chakra-ui/react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Spaces from '@/components/Spaces';
import Portfolio from '@/components/Portfolio';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Contact, { Footer } from '@/components/Contact';

// Form booking berisi kalender yang bergantung pada "hari ini", jadi dimuat
// murni di sisi klien (ssr:false) supaya tanggal di server saat build tidak
// bentrok dengan tanggal di browser pengguna.
const BookingForm = dynamic(() => import('@/components/BookingForm'), { ssr: false });

// PainPoints (masalah & solusi sistem booking) TIDAK dirender di web publik.
// Kontennya ditujukan untuk pemilik Elanor saat presentasi, bukan untuk pelanggan
// mereka — dipindahkan ke deck penawaran. Komponennya tetap ada di
// components/PainPoints.js agar bisa dipakai ulang.


export default function Home() {
  return (
    <>
      <Head>
        <title>Elanor Studio — Studio Foto Rental Bandung | Booking Online</title>
        <meta
          name="description"
          content="Elanor Studio — studio foto rental di Bandung dengan 5 ruang bertema: Tropical Space, Limbo White, Silver, Pastel, dan Vintage. Pilih ruang dan waktunya langsung, tanpa perlu menunggu balasan chat."
        />
        <meta property="og:title" content="Elanor Studio — Studio Foto Rental Bandung" />
        <meta
          property="og:description"
          content="5 ruang berbeda untuk kebutuhan visual Anda. Pilih ruang dan waktunya langsung, jadwal Anda aman sejak awal."
        />
        <meta property="og:type" content="website" />
      </Head>

      <Navbar />
      <Box as="main">
        <Hero />
        <Spaces />
        <Portfolio />
        <Pricing />
        <BookingForm />
        <Testimonials />
        <Contact />
      </Box>
      <Footer />
    </>
  );
}
