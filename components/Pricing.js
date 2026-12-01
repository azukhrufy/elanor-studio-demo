import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import { PACKAGES, PRINT_FRAMES, rupiah } from '@/lib/data';

function PackageCard({ pkg }) {
  return (
    <GridItem>
      <Box
        h="100%"
        display="flex"
        flexDirection="column"
        bg={pkg.featured ? 'sage.800' : 'white'}
        color={pkg.featured ? 'cream' : 'ink'}
        border="1px"
        borderColor={pkg.featured ? 'sage.800' : 'sand'}
        borderRadius="2xl"
        p={{ base: 7, md: 8 }}
        position="relative"
        transition="transform 0.35s ease, box-shadow 0.35s ease"
        _hover={{ transform: 'translateY(-6px)', boxShadow: '0 24px 50px -24px rgba(56,53,47,0.38)' }}
      >
        {pkg.highlight && (
          <Badge
            position="absolute"
            top="-12px"
            left={8}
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

        <Stack spacing={1} mb={6}>
          <Text
            fontSize="xs"
            letterSpacing="0.28em"
            textTransform="uppercase"
            color={pkg.featured ? 'sand' : 'sage.700'}
          >
            {pkg.chapter}
          </Text>
          <Heading as="h3" fontSize="2xl" color={pkg.featured ? 'cream' : 'ink'}>
            {pkg.name}
          </Heading>
        </Stack>

        <Text
          fontSize="sm"
          lineHeight="1.75"
          color={pkg.featured ? 'cream' : 'muted'}
          opacity={pkg.featured ? 0.82 : 1}
          mb={7}
        >
          {pkg.blurb}
        </Text>

        <Flex align="baseline" gap={2} mb={6}>
          <Text className="serif" fontSize="2.4rem" lineHeight="1" color={pkg.featured ? 'cream' : 'sage.800'}>
            {rupiah(pkg.hourly)}
          </Text>
          <Text fontSize="sm" color={pkg.featured ? 'cream' : 'muted'} opacity={pkg.featured ? 0.8 : 1}>
            / jam
          </Text>
        </Flex>

        <Box
          borderRadius="lg"
          overflow="hidden"
          border="1px"
          borderColor={pkg.featured ? 'rgba(247,242,235,0.22)' : 'sand'}
          mb={6}
        >
          <Table size="sm">
            <Tbody>
              {pkg.packs.map((p) => (
                <Tr key={p.hours}>
                  <Td
                    bg={pkg.featured ? 'transparent' : 'cream'}
                    color={pkg.featured ? 'cream' : 'ink'}
                    borderBottomWidth="1px"
                    borderColor={pkg.featured ? 'rgba(247,242,235,0.16)' : 'sand'}
                    fontWeight={500}
                  >
                    {p.hours} Jam
                  </Td>
                  <Td
                    isNumeric
                    borderBottomWidth="1px"
                    borderColor={pkg.featured ? 'rgba(247,242,235,0.16)' : 'sand'}
                    color={pkg.featured ? 'cream' : 'sage.800'}
                    fontWeight={600}
                  >
                    {rupiah(p.price)}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>

        {pkg.addOn && (
          <Text
            fontSize="xs"
            mb={7}
            color={pkg.featured ? 'cream' : 'muted'}
            opacity={pkg.featured ? 0.78 : 1}
          >
            Tambah {pkg.addOn.label} — {rupiah(pkg.addOn.price)} {pkg.addOn.unit}
          </Text>
        )}

        <Button
          as="a"
          href="#booking"
          mt="auto"
          size="md"
          variant={pkg.featured ? 'gold' : 'outline'}
          color={pkg.featured ? 'white' : 'sage.700'}
          borderColor="sage.700"
        >
          Booking {pkg.chapter}
        </Button>
      </Box>
    </GridItem>
  );
}

function PrintTable({ group }) {
  return (
    <Box
      bg="white"
      border="1px"
      borderColor="sand"
      borderRadius="xl"
      overflow="hidden"
    >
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
              <Td
                color="muted"
                fontSize="sm"
                borderBottomWidth="1px"
                borderColor="cream"
                _last={{ borderBottomWidth: 0 }}
              >
                {it.size}
              </Td>
              <Td
                isNumeric
                color="sage.800"
                fontWeight={600}
                fontSize="sm"
                borderBottomWidth="1px"
                borderColor="cream"
                _last={{ borderBottomWidth: 0 }}
              >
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
        <Stack spacing={5} mb={14} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Paket & Harga
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Harga transparan,{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              tanpa biaya tersembunyi
            </Text>
            .
          </Heading>
          <Text fontSize="lg" color="muted" lineHeight="1.8">
            Semua paket sudah termasuk seluruh properti yang ada di ruangan, pencahayaan studio,
            makeup room, dan akses wash basin. Cukup bawa kamera Anda.
          </Text>
        </Stack>

        <Grid templateColumns={{ base: '1fr', lg: 'repeat(3, 1fr)' }} gap={7} alignItems="stretch">
          {PACKAGES.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </Grid>

        <Box mt={20}>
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
        </Box>

        <Flex
          mt={14}
          direction={{ base: 'column', sm: 'row' }}
          align="center"
          justify="space-between"
          gap={5}
          bg="sage.800"
          color="cream"
          borderRadius="2xl"
          p={{ base: 8, md: 9 }}
        >
          <Stack spacing={1}>
            <Text className="serif" fontSize="2xl">
              Butuh paket dengan fotografer?
            </Text>
            <Text fontSize="sm" opacity="0.82">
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
