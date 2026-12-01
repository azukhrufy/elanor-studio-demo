import {
  Badge,
  Box,
  Container,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import { SPACES } from '@/lib/data';

function SpaceCard({ space, index }) {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      overflow="hidden"
      border="1px"
      borderColor="sand"
      transition="transform 0.35s ease, box-shadow 0.35s ease"
      _hover={{ transform: 'translateY(-6px)', boxShadow: '0 22px 48px -22px rgba(56,53,47,0.34)' }}
    >
      <Box position="relative" h={{ base: '230px', md: '260px' }}>
        <Image src={space.image} alt={space.name} w="100%" h="100%" objectFit="cover" />
        <Badge
          position="absolute"
          top={4}
          left={4}
          bg="rgba(247,242,235,0.92)"
          color="sage.800"
          borderRadius="full"
          px={3}
          py={1}
          fontSize="xs"
          letterSpacing="0.12em"
          textTransform="uppercase"
        >
          {space.chapter}
        </Badge>
      </Box>

      <Stack spacing={3} p={6}>
        <Flex justify="space-between" align="baseline" gap={3}>
          <Heading as="h3" fontSize="xl" color="ink">
            {space.name}
          </Heading>
          <Text fontSize="xs" color="muted" whiteSpace="nowrap">
            {space.size}
          </Text>
        </Flex>

        <Text fontSize="sm" color="muted" lineHeight="1.7">
          {space.desc}
        </Text>

        <Text fontSize="xs" color="sage.700" letterSpacing="0.08em" textTransform="uppercase">
          {space.ceiling}
        </Text>
      </Stack>
    </Box>
  );
}

export default function Spaces() {
  return (
    <Box as="section" id="ruangan" py={{ base: 20, md: 28 }} bg="cream">
      <Container maxW="7xl">
        <Stack spacing={5} mb={14} maxW="2xl">
          <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
            Studio Gallery
          </Text>
          <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
            Lima ruang,{' '}
            <Text as="span" fontStyle="italic" color="sage.700">
              lima karakter
            </Text>{' '}
            yang berbeda.
          </Heading>
          <Text fontSize="lg" color="muted" lineHeight="1.8">
            Foto di bawah adalah <Text as="span" fontWeight={600} color="ink">kondisi aktual ruangan</Text> —
            dinding, lantai, furnitur, dan pencahayaannya, bukan hasil edit. Supaya Anda tahu persis
            tempat yang akan dipakai sebelum datang. Hasil foto yang pernah diambil di ruangan-ruangan
            ini ada di bagian Portfolio di bawah.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 8, md: 7 }}>
          {SPACES.map((s, i) => (
            <SpaceCard key={s.id} space={s} index={i} />
          ))}
        </SimpleGrid>

        <Flex
          mt={14}
          direction={{ base: 'column', md: 'row' }}
          align="center"
          justify="space-between"
          gap={6}
          bg="sage.50"
          border="1px"
          borderColor="sage.100"
          borderRadius="2xl"
          p={{ base: 8, md: 10 }}
        >
          <Stack spacing={2}>
            <Heading as="h3" fontSize="2xl" color="sage.800">
              Fasilitas pendukung
            </Heading>
            <Text color="muted" fontSize="md">
              Makeup room 2,8 × 2,8 m · Wash basin · Toilet · Kursi & properti tersedia · AC di
              setiap ruang
            </Text>
          </Stack>
          <Text className="serif" fontSize="md" color="sage.700" fontStyle="italic">
            “All you gotta do is bring your camera and shoot!”
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
