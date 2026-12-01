import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import { PACKAGES, PRICE_TABLE, PRINT_FRAMES, SPACES, rupiah } from '@/lib/data';

const short = (n) =>
  n >= 1000000
    ? 'Rp' + (n / 1000000).toFixed(3).replace('.', ',').replace(/,?0+$/, '') + ' jt'
    : 'Rp' + Math.round(n / 1000) + 'k';

/** Penghematan bila ambil durasi N jam dibanding menyewa berulang pakai paket 2 jam. */
function savingFor(prices, index) {
  const repeated = prices[0] * (PRICE_TABLE.durations[index] / 2);
  const diff = repeated - prices[index];
  return diff > 0 ? { amount: diff, percent: Math.round((diff / repeated) * 100) } : null;
}

function RoomChip({ space }) {
  return (
    <Flex align="center" gap={2.5} bg="cream" border="1px" borderColor="sand" borderRadius="lg" p={1.5} pr={3}>
      <Image
        src={space.image}
        alt={space.name}
        w="42px"
        h="42px"
        borderRadius="md"
        objectFit="cover"
        flexShrink={0}
      />
      <Box minW="0">
        <Text fontSize="xs" fontWeight={600} color="ink" noOfLines={1}>
          {space.name}
        </Text>
        <Text fontSize="10px" color="muted" noOfLines={1}>
          {space.size && space.size !== 'Tema' ? space.size : space.ceiling}
        </Text>
      </Box>
    </Flex>
  );
}

function WhatYouGet({ pkg }) {
  const rooms = SPACES.filter((s) => pkg.rooms.includes(s.id));
  const facilities = SPACES.filter((s) => (pkg.facilities || []).includes(s.id));

  return (
    <GridItem>
      <Box
        h="100%"
        bg={pkg.featured ? 'sage.800' : 'white'}
        color={pkg.featured ? 'cream' : 'ink'}
        border="1px"
        borderColor={pkg.featured ? 'sage.800' : 'sand'}
        borderRadius="2xl"
        p={{ base: 6, md: 7 }}
        position="relative"
      >
        {pkg.highlight && (
          <Badge
            position="absolute"
            top="-11px"
            left={7}
            bg="gold"
            color="white"
            borderRadius="full"
            px={3}
            py={1}
            fontSize="xs"
            letterSpacing="0.12em"
            textTransform="uppercase"
          >
            {pkg.highlight}
          </Badge>
        )}

        <Text
          fontSize="xs"
          letterSpacing="0.26em"
          textTransform="uppercase"
          color={pkg.featured ? 'sand' : 'sage.700'}
          mb={1}
        >
          {pkg.chapter}
        </Text>
        <Heading as="h3" fontSize="lg" color={pkg.featured ? 'cream' : 'ink'} mb={2}>
          {pkg.name}
        </Heading>
        <Text
          fontSize="xs"
          color={pkg.featured ? 'cream' : 'muted'}
          opacity={pkg.featured ? 0.8 : 1}
          mb={5}
          lineHeight="1.7"
        >
          {rooms.length} ruangan bebas dipakai selama sesi berlangsung.
        </Text>

        <Stack spacing={2} mb={5}>
          {rooms.map((r) => (
            <RoomChip key={r.id} space={r} />
          ))}
        </Stack>

        {facilities.length > 0 && (
          <Text
            fontSize="10px"
            letterSpacing="0.06em"
            color={pkg.featured ? 'cream' : 'muted'}
            opacity={pkg.featured ? 0.7 : 1}
            mb={4}
          >
            + {facilities.map((f) => f.name).join(', ')} · wash basin · toilet
          </Text>
        )}

        {pkg.addOns && pkg.addOns.length > 0 && (
          <Box
            border="1px"
            borderStyle="dashed"
            borderColor={pkg.featured ? 'rgba(247,242,235,0.35)' : 'sand'}
            borderRadius="lg"
            p={3.5}
          >
            <Text
              fontSize="9px"
              letterSpacing="0.22em"
              textTransform="uppercase"
              color={pkg.featured ? 'sand' : 'gold'}
              mb={1.5}
              fontWeight={600}
            >
              Belum termasuk — add-on
            </Text>
            {pkg.addOns.map((a) => (
              <Flex key={a.label} justify="space-between" align="baseline" gap={3}>
                <Text fontSize="xs" color={pkg.featured ? 'cream' : 'muted'} opacity={pkg.featured ? 0.85 : 1}>
                  {a.label}
                </Text>
                <Text fontSize="xs" fontWeight={600} whiteSpace="nowrap" color={pkg.featured ? 'cream' : 'ink'}>
                  {rupiah(a.price)} {a.unit}
                </Text>
              </Flex>
            ))}
          </Box>
        )}
      </Box>
    </GridItem>
  );
}

function PrintTable({ group }) {
  return (
    <Box bg="white" border="1px" borderColor="sand" borderRadius="xl" overflow="hidden">
      <Flex justify="space-between" align="baseline" px={6} py={4} bg="cream">
        <Text fontWeight={600} color="ink" fontSize="sm">
          {group.type}
        </Text>
        <Text fontSize="xs" color="muted">
          {group.note}
        </Text>
      </Flex>
      <Table size="sm">
        <Tbody>
          {group.items.map((it) => (
            <Tr key={it.size}>
              <Td color="muted" fontSize="sm" borderBottomWidth="1px" borderColor="cream" _last={{ borderBottomWidth: 0 }}>
                {it.size}
              </Td>
              <Td isNumeric color="sage.800" fontWeight={600} fontSize="sm" borderBottomWidth="1px" borderColor="cream" _last={{ borderBottomWidth: 0 }}>
                {rupiah(it.price)}
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
}

export default function Pricing() {
  return (
    <Box as="section" id="harga" py={{ base: 20, md: 28 }} bg="creamDark">
      <Container maxW="7xl">
        <Stack spacing={5} mb={12} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Paket & Harga
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Bandingkan sekali lihat,{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              tanpa menghitung sendiri
            </Text>
            .
          </Heading>
          <Text fontSize="lg" color="muted" lineHeight="1.8">
            Semua harga sudah termasuk seluruh properti yang ada di ruangan, pencahayaan studio,
            makeup room, dan akses wash basin. Cukup bawa kamera Anda.
          </Text>
        </Stack>

        {/* ===== TABEL PERBANDINGAN ===== */}
        <Box bg="white" border="1px" borderColor="sand" borderRadius="2xl" overflow="hidden" mb={6}>
          <Box overflowX="auto">
            <Table size="md" minW="640px">
              <Thead>
                <Tr bg="sage.800">
                  <Th color="cream" border="0" letterSpacing="0.12em" fontSize="xs" textTransform="uppercase">
                    Paket
                  </Th>
                  {PRICE_TABLE.durations.map((d) => (
                    <Th key={d} color="cream" border="0" isNumeric letterSpacing="0.12em" fontSize="xs" textTransform="uppercase">
                      {d} jam
                    </Th>
                  ))}
                  <Th color="cream" border="0" letterSpacing="0.12em" fontSize="xs" textTransform="uppercase">
                    Ruangan
                  </Th>
                </Tr>
              </Thead>
              <Tbody>
                {PRICE_TABLE.rows.map((row) => {
                  const pkg = PACKAGES.find((p) => p.id === row.id);
                  return (
                    <Tr key={row.id} _last={{ '& td': { borderBottomWidth: 0 } }}>
                      <Td>
                        <Text fontWeight={600} color="ink" fontSize="sm">
                          {row.label}
                        </Text>
                        <Text fontSize="xs" color="muted">
                          {row.sub}
                        </Text>
                      </Td>
                      {row.prices.map((price, i) => {
                        const saving = savingFor(row.prices, i);
                        return (
                          <Td key={i} isNumeric>
                            <Text fontWeight={600} color="sage.800" fontSize="sm" whiteSpace="nowrap">
                              {rupiah(price)}
                            </Text>
                            {saving && i > 0 && (
                              <Text fontSize="10px" color="sage.600" whiteSpace="nowrap">
                                hemat {saving.percent}%
                              </Text>
                            )}
                          </Td>
                        );
                      })}
                      <Td>
                        <Text fontSize="sm" color="ink" whiteSpace="nowrap">
                          {pkg ? pkg.rooms.length : 5} ruangan
                        </Text>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </Box>
        </Box>

        <Flex
          direction={{ base: 'column', sm: 'row' }}
          gap={4}
          align="center"
          justify="space-between"
          bg="sage.50"
          border="1px"
          borderColor="sage.100"
          borderRadius="2xl"
          px={{ base: 6, md: 8 }}
          py={5}
          mb={16}
        >
          <Text fontSize="sm" color="sage.800" lineHeight="1.7">
            <Text as="span" fontWeight={600}>
              Makin lama, makin hemat.
            </Text>{' '}
            Persentase penghematan tercantum di bawah setiap harga dibanding menyewa berulang
            dengan paket 2 jam.
          </Text>
          <Button as="a" href="#booking" variant="outline" size="sm" whiteSpace="nowrap">
            Coba booking sekarang
          </Button>
        </Flex>

        {/* ===== APA YANG ANDA DAPATKAN ===== */}
        <Stack spacing={5} mb={10} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.28em" textTransform="uppercase" color="sage.700">
            Apa yang Anda dapatkan
          </Text>
          <Heading as="h3" fontSize={{ base: '1.75rem', md: '2.25rem' }} lineHeight="1.15">
            Setiap paket sudah termasuk ruangan tertentu —{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              bukan memilih satu dari banyak
            </Text>
            .
          </Heading>
          <Text fontSize="md" color="muted" lineHeight="1.8">
            Ruangan yang tercantum di kartu di bawah bebas Anda pakai selama sesi berlangsung,
            boleh berpindah-pindah tanpa biaya tambahan. Yang bertanda{' '}
            <Text as="span" fontWeight={600} color="gold">
              add-on
            </Text>{' '}
            adalah fasilitas di luar paket yang disewa terpisah.
          </Text>
        </Stack>

        <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={7} mb={16} alignItems="stretch">
          {PACKAGES.map((p) => (
            <WhatYouGet key={p.id} pkg={p} />
          ))}
        </Grid>

        {/* ===== CTA PER PAKET (membawa pilihan ke form booking) ===== */}
        <Box bg="sage.800" color="cream" borderRadius="2xl" p={{ base: 8, md: 10 }} mb={16}>
          <Stack spacing={2} mb={7}>
            <Text fontSize="xs" letterSpacing="0.28em" textTransform="uppercase" opacity="0.72">
              Siap booking
            </Text>
            <Heading as="h3" fontSize={{ base: '1.65rem', md: '2.15rem' }} color="cream">
              Pilih paket Anda — pilihan akan terbawa ke form booking.
            </Heading>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            {PACKAGES.map((p) => (
              <Button
                key={p.id}
                as="a"
                href={`?paket=${p.id}#booking`}
                size="lg"
                py={7}
                bg={p.featured ? 'gold' : 'transparent'}
                color="cream"
                border="1px"
                borderColor={p.featured ? 'gold' : 'rgba(247,242,235,0.4)'}
                _hover={{ bg: p.featured ? '#9A7A48' : 'rgba(247,242,235,0.14)' }}
                whiteSpace="normal"
                textAlign="center"
                flexDir="column"
                gap={1}
              >
                <Text fontSize="md" fontWeight={600}>
                  Booking {p.chapter}
                </Text>
                <Text fontSize="xs" opacity={0.8}>
                  {p.rooms.length} ruangan · mulai {short(p.packs[0].price)}
                </Text>
              </Button>
            ))}
          </SimpleGrid>
        </Box>

        {/* ===== PRINT & FRAME ===== */}
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'baseline' }}
          gap={4}
          mb={8}
        >
          <Stack spacing={2}>
            <Text fontSize="xs" letterSpacing="0.28em" textTransform="uppercase" color="sage.700">
              Tambahan
            </Text>
            <Heading as="h3" fontSize={{ base: '1.75rem', md: '2.25rem' }}>
              Print & Frame
            </Heading>
          </Stack>
          <Text color="muted" fontSize="sm" maxW="md">
            Cetak dan bingkai foto langsung dari studio. Tersedia tiga jenis bingkai dengan
            ukuran mulai 8RP sampai 24RP.
          </Text>
        </Flex>

        <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={6}>
          {PRINT_FRAMES.map((g) => (
            <PrintTable key={g.type} group={g} />
          ))}
        </Grid>

        <Flex
          mt={14}
          direction={{ base: 'column', sm: 'row' }}
          align="center"
          justify="space-between"
          gap={5}
          bg="white"
          border="1px"
          borderColor="sand"
          borderRadius="2xl"
          p={{ base: 8, md: 9 }}
        >
          <Stack spacing={1}>
            <Text className="serif" fontSize="2xl" color="ink">
              Butuh paket dengan fotografer?
            </Text>
            <Text fontSize="sm" color="muted">
              Tersedia paket Couple, Personal, Family/Graduation/Birthday, dan Prewedding —
              termasuk Chapter I, Chapter II, atau keduanya.
            </Text>
          </Stack>
          <Button as="a" href="#kontak" variant="gold" size="lg" px={8} whiteSpace="nowrap">
            Tanya Paket Lengkap
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
