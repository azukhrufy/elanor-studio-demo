import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Heading,
  Image,
  Stack,
  Text,
} from '@chakra-ui/react';
import { BUSINESS } from '@/lib/data';

const STATS = [
  { value: '5', label: 'Ruang bertema' },
  { value: '5,0', label: `${BUSINESS.reviewCount} review Google` },
  { value: '07–21', label: 'Buka setiap hari' },
];

export default function Hero() {
  return (
    <Box
      id="top"
      position="relative"
      minH={{ base: '100svh', md: '92vh' }}
      display="flex"
      alignItems="center"
      overflow="hidden"
    >
      {/* Latar foto */}
      <Box position="absolute" inset={0}>
        <Image
          src="/images/space-tropical.jpg"
          alt="Ruang utama Elanor Studio"
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition="center"
        />
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-r, rgba(56,53,47,0.82) 0%, rgba(56,53,47,0.55) 45%, rgba(56,53,47,0.12) 100%)"
        />
      </Box>

      <Container maxW="7xl" position="relative" py={{ base: 28, md: 32 }}>
        <Stack maxW="2xl" spacing={7}>
          <HStack spacing={4} align="center">
            <Box h="1px" w="12" bg="cream" opacity="0.6" />
            <Text
              fontSize="xs"
              letterSpacing="0.32em"
              textTransform="uppercase"
              color="cream"
              opacity="0.85"
            >
              {BUSINESS.claim}
            </Text>
          </HStack>

          <Heading
            as="h1"
            fontSize={{ base: '2.6rem', md: '4.25rem', lg: '5rem' }}
            lineHeight="1.04"
            color="cream"
            fontWeight={300}
          >
            Ruang yang tepat untuk{' '}
            <Text as="span" fontStyle="italic" color="sand">
              setiap momen
            </Text>{' '}
            Anda.
          </Heading>

          <Text fontSize={{ base: 'md', md: 'lg' }} color="cream" opacity="0.9" maxW="lg">
            Studio foto rental di Bandung dengan 5 ruang berbeda — Tropical Space, Limbo White,
            Silver, Pastel, sampai Vintage. Pilih ruangan yang paling pas dengan konsep Anda, lalu
            tentukan sendiri kapan Anda ingin memotret.
          </Text>

          <Stack direction={{ base: 'column', sm: 'row' }} spacing={4} pt={2}>
            <Button as="a" href="#booking" size="lg" px={9} bg="cream" color="ink" _hover={{ bg: 'white' }}>
              Booking Studio
            </Button>
            <Button
              as="a"
              href="#ruangan"
              size="lg"
              px={9}
              variant="outline"
              color="cream"
              borderColor="cream"
              _hover={{ bg: 'rgba(247,242,235,0.12)' }}
            >
              Lihat Ruangan
            </Button>
          </Stack>

          <Flex
            gap={{ base: 8, md: 14 }}
            direction={{ base: 'column', sm: 'row' }}
            borderTop="1px"
            borderColor="rgba(247,242,235,0.22)"
            mt={2}
            pt={8}
          >
            {STATS.map((s) => (
              <Box key={s.label}>
                <Text className="serif" fontSize="3xl" color="cream" lineHeight="1">
                  {s.value}
                </Text>
                <Text fontSize="xs" letterSpacing="0.18em" textTransform="uppercase" color="cream" opacity="0.7">
                  {s.label}
                </Text>
              </Box>
            ))}
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
}
