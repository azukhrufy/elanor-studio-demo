import {
  Box,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  Wrap,
  WrapItem,
  Badge,
} from '@chakra-ui/react';
import { BUSINESS, TESTIMONIALS, REVIEW_TAGS } from '@/lib/data';

function Quote({ t }) {
  return (
    <Box
      bg="white"
      border="1px"
      borderColor="sand"
      borderRadius="2xl"
      p={{ base: 7, md: 8 }}
      h="100%"
      transition="transform 0.35s ease, box-shadow 0.35s ease"
      _hover={{ transform: 'translateY(-5px)', boxShadow: '0 20px 44px -22px rgba(56,53,47,0.3)' }}
    >
      <Text className="serif" fontSize="3xl" color="sand" lineHeight="1" mb={3}>
        “
      </Text>
      <Text color="ink" fontSize="md" lineHeight="1.85" mb={6}>
        {t.text}
      </Text>
      <Stack spacing={0}>
        <Text fontWeight={600} fontSize="sm" color="sage.800">
          {t.name}
        </Text>
        <Text fontSize="xs" color="muted" letterSpacing="0.1em" textTransform="uppercase">
          {t.role}
        </Text>
      </Stack>
    </Box>
  );
}

export default function Testimonials() {
  return (
    <Box as="section" id="testimoni" py={{ base: 20, md: 28 }} bg="creamDark">
      <Container maxW="7xl">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={10}
          mb={14}
        >
          <Stack spacing={5} maxW="2xl">
            <Text fontSize="xs" letterSpacing="0.32em" textTransform="uppercase" color="sage.700">
              Testimoni
            </Text>
            <Heading as="h2" fontSize={{ base: '2.25rem', md: '3.25rem' }} lineHeight="1.1">
              Dipercaya{' '}
              <Text as="span" fontStyle="italic" color="sage.700">
                103 reviewer
              </Text>{' '}
              di Google.
            </Heading>
            <Text fontSize="lg" color="muted" lineHeight="1.8">
              Rating sempurna {BUSINESS.rating} dari {BUSINESS.reviewCount} review — didapat dari
              konsistensi kebersihan ruangan, kelengkapan properti, dan keramahan tim.
            </Text>
          </Stack>

          <Box
            bg="sage.800"
            color="cream"
            borderRadius="2xl"
            px={{ base: 8, md: 10 }}
            py={{ base: 7, md: 8 }}
            minW={{ lg: '240px' }}
            textAlign="center"
          >
            <Text className="serif" fontSize="5xl" lineHeight="1">
              5,0
            </Text>
            <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" opacity="0.75" mt={2}>
              dari {BUSINESS.reviewCount} review Google
            </Text>
          </Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={7}>
          {TESTIMONIALS.map((t) => (
            <Quote key={t.name} t={t} />
          ))}
        </SimpleGrid>

        <Box mt={14}>
          <Text fontSize="sm" color="muted" mb={4} letterSpacing="0.14em" textTransform="uppercase">
            Paling sering disebut di review
          </Text>
          <Wrap spacing={3}>
            {REVIEW_TAGS.map((tag) => (
              <WrapItem key={tag}>
                <Badge
                  bg="white"
                  color="sage.800"
                  border="1px"
                  borderColor="sand"
                  borderRadius="full"
                  px={4}
                  py={2}
                  fontSize="xs"
                  fontWeight={500}
                  textTransform="none"
                  letterSpacing="0.02em"
                >
                  {tag}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>
        </Box>
      </Container>
    </Box>
  );
}
