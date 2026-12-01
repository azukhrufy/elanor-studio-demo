import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Icon,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import { BUSINESS } from '@/lib/data';

const ContactItem = ({ label, value, href }) => (
  <Box>
    <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" color="muted" mb={1}>
      {label}
    </Text>
    {href ? (
      <Link href={href} isExternal color="ink" fontWeight={500} _hover={{ color: 'sage.700', textDecoration: 'none' }}>
        {value}
      </Link>
    ) : (
      <Text color="ink" fontWeight={500}>
        {value}
      </Text>
    )}
  </Box>
);

export default function Contact() {
  return (
    <Box as="section" id="kontak" py={{ base: 20, md: 28 }} bg="cream">
      <Container maxW="7xl">
        <Stack spacing={5} mb={14} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Kontak & Lokasi
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Datang dan{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              lihat sendiri
            </Text>
            .
          </Heading>
        </Stack>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={10} alignItems="stretch">
          <GridItem>
            <Box
              borderRadius="2xl"
              overflow="hidden"
              border="1px"
              borderColor="sand"
              h={{ base: '320px', lg: '100%' }}
              minH="380px"
            >
              <Box
                as="iframe"
                src={BUSINESS.mapsEmbed}
                w="100%"
                h="100%"
                border="0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Elanor Studio"
              />
            </Box>
          </GridItem>

          <GridItem>
            <Flex direction="column" h="100%" gap={8}>
              <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={7}>
                <ContactItem label="Alamat" value={BUSINESS.address} />
                <ContactItem label="Jam Buka" value={BUSINESS.hours} />
                <ContactItem label="WhatsApp" value={BUSINESS.phone} href={`https://wa.me/${BUSINESS.phoneRaw}`} />
                <ContactItem label="Email" value={BUSINESS.email} href={`mailto:${BUSINESS.email}`} />
                <ContactItem label="Instagram" value="@elanorstudio" href={BUSINESS.instagram} />
                <ContactItem label="TikTok" value="@elanorstudio" href={BUSINESS.tiktok} />
              </SimpleGrid>

              <Box
                bg="sage.800"
                color="cream"
                borderRadius="2xl"
                p={{ base: 7, md: 8 }}
                mt="auto"
              >
                <Text className="serif" fontSize={{ base: '1.6rem', md: '2rem' }} lineHeight="1.25">
                  {BUSINESS.pitch}
                </Text>
                <Text fontSize="sm" opacity="0.8" mt={3} mb={6}>
                  {BUSINESS.hours} · {BUSINESS.address}
                </Text>

                <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3}>
                  <Button
                    as="a"
                    href={`https://wa.me/${BUSINESS.phoneRaw}`}
                    isExternal
                    variant="gold"
                    size="lg"
                    py={7}
                  >
                    Booking via WhatsApp
                  </Button>
                  <Button
                    as="a"
                    href="#booking"
                    size="lg"
                    py={7}
                    bg="transparent"
                    border="1px"
                    borderColor="cream"
                    color="cream"
                    _hover={{ bg: 'rgba(247,242,235,0.14)' }}
                  >
                    Booking Online
                  </Button>
                </SimpleGrid>
              </Box>
            </Flex>
          </GridItem>
        </Grid>

        {/* Sub-brand */}
        <Flex
          mt={16}
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="center"
          gap={6}
          borderTop="1px"
          borderColor="sand"
          pt={10}
        >
          <Stack spacing={1}>
            <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" color="muted">
              Layanan lain
            </Text>
            <Text fontWeight={600} color="ink">
              {BUSINESS.subBrand.name} — {BUSINESS.subBrand.desc}
            </Text>
          </Stack>
          <Link href={BUSINESS.subBrand.url} isExternal fontSize="sm" color="sage.700">
            Lihat {BUSINESS.subBrand.name} →
          </Link>
        </Flex>
      </Container>
    </Box>
  );
}

export function Footer() {
  return (
    <Box as="footer" bg="sage.900" color="cream" py={{ base: 12, md: 14 }}>
      <Container maxW="7xl">
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'center' }}
          gap={8}
        >
          <Stack spacing={1}>
            <Text className="serif" fontSize="3xl" lineHeight="1">
              elanor studio
            </Text>
            <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" opacity="0.6">
              {BUSINESS.tagline}
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 2, sm: 4 }} spacing={8} spacingX={{ base: 12, md: 16 }}>
            <Stack spacing={2}>
              <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" opacity="0.55">
                Studio
              </Text>
              <Link href="#ruangan" fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Ruangan
              </Link>
              <Link href="#harga" fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Harga
              </Link>
              <Link href="#booking" fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Booking
              </Link>
            </Stack>
            <Stack spacing={2}>
              <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" opacity="0.55">
                Ikuti
              </Text>
              <Link href={BUSINESS.instagram} isExternal fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Instagram
              </Link>
              <Link href={BUSINESS.tiktok} isExternal fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                TikTok
              </Link>
              <Link href={BUSINESS.facebook} isExternal fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Facebook
              </Link>
            </Stack>
            <Stack spacing={2}>
              <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" opacity="0.55">
                Kontak
              </Text>
              <Link href={`https://wa.me/${BUSINESS.phoneRaw}`} isExternal fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                WhatsApp
              </Link>
              <Link href={`mailto:${BUSINESS.email}`} fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Email
              </Link>
              <Link href={BUSINESS.mapsShort} isExternal fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                Google Maps
              </Link>
            </Stack>
          </SimpleGrid>
        </Flex>

        <Flex
          mt={12}
          pt={8}
          borderTop="1px"
          borderColor="rgba(247,242,235,0.16)"
          direction={{ base: 'column', sm: 'row' }}
          justify="space-between"
          gap={3}
        >
          <Text fontSize="xs" opacity="0.55">
            © {new Date().getFullYear()} Elanor Studio. {BUSINESS.address}
          </Text>
          <Text fontSize="xs" opacity="0.55">
            Demo booking slot — dibuat untuk keperluan presentasi.
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
