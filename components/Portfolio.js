import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import { PORTFOLIO, SPACES } from '@/lib/data';

/**
 * Portfolio / Inspiration — hasil sesi foto yang diambil di Elanor Studio.
 *
 * Sengaja dipisah dari Studio Gallery (lihat components/Spaces.js):
 * calon penyewa perlu melihat KONDISI ruangan sebelum memutuskan menyewa,
 * sedangkan portfolio hanya menunjukkan hasil akhirnya.
 */

function Card({ item }) {
  return (
    <Box
      borderRadius="2xl"
      overflow="hidden"
      position="relative"
      border="1px"
      borderColor="sand"
      h={{ base: '300px', md: '340px' }}
      transition="transform 0.35s ease, box-shadow 0.35s ease"
      _hover={{ transform: 'translateY(-5px)', boxShadow: '0 22px 48px -22px rgba(56,53,47,0.36)' }}
    >
      <Image src={item.image} alt={`${item.tag} di ${item.space}`} w="100%" h="100%" objectFit="cover" />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-t, rgba(56,53,47,0.78) 0%, rgba(56,53,47,0) 52%)"
      />
      <Stack position="absolute" bottom={4} left={4} right={4} spacing={1}>
        <Badge
          alignSelf="flex-start"
          bg="rgba(247,242,235,0.9)"
          color="sage.800"
          borderRadius="full"
          px={2.5}
          py={0.5}
          fontSize="10px"
          letterSpacing="0.12em"
          textTransform="uppercase"
        >
          {item.tag}
        </Badge>
        <Text fontSize="sm" fontWeight={600} color="cream">
          di {item.space}
        </Text>
      </Stack>
    </Box>
  );
}

export default function Portfolio() {
  return (
    <Box as="section" id="portfolio" py={{ base: 20, md: 28 }} bg="creamDark">
      <Container maxW="7xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={8}
          mb={12}
        >
          <Stack spacing={5} maxW="2xl">
            <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
              Portfolio & Inspirasi
            </Text>
            <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
              Hasil yang pernah{' '}
              <Text as="span" fontStyle="italic" color="sage.700">
                diambil di sini
              </Text>
              .
            </Heading>
            <Text fontSize="lg" color="muted" lineHeight="1.8">
              Bukan sekadar contoh. Semua foto di bawah diambil langsung di ruangan yang Anda lihat
              di galeri — supaya Anda tahu persis hasil seperti apa yang bisa diharapkan.
            </Text>
          </Stack>

          <Flex gap={2} flexWrap="wrap" maxW={{ lg: '320px' }} justifyContent={{ lg: 'flex-end' }}>
            {[...new Set(PORTFOLIO.map((p) => p.space))].map((s) => (
              <Badge
                key={s}
                bg="white"
                color="sage.800"
                border="1px"
                borderColor="sand"
                borderRadius="full"
                px={3.5}
                py={1.5}
                fontSize="xs"
                textTransform="none"
              >
                {s}
              </Badge>
            ))}
          </Flex>
        </Flex>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={5}>
          {PORTFOLIO.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </SimpleGrid>

        <Flex
          mt={12}
          direction={{ base: 'column', sm: 'row' }}
          justify="space-between"
          align="center"
          gap={5}
          bg="sage.800"
          color="cream"
          borderRadius="2xl"
          p={{ base: 8, md: 9 }}
        >
          <Stack spacing={1}>
            <Text className="serif" fontSize="2xl">
              Punya konsep sendiri?
            </Text>
            <Text fontSize="sm" opacity="0.82">
              Ruangan kami netral dan fleksibel — bawa mood board Anda, kami bantu sesuaikan
              pencahayaan dan properti yang tersedia.
            </Text>
          </Stack>
          <Button as="a" href="#booking" variant="gold" size="lg" px={8} whiteSpace="nowrap">
            Booking Ruangan
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
