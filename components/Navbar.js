import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons';

const LINKS = [
  { label: 'Ruangan', href: '#ruangan' },
  { label: 'Harga', href: '#harga' },
  { label: 'Booking', href: '#booking' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Navbar() {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <Box
      as="nav"
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="50"
      bg="rgba(247,242,235,0.88)"
      backdropFilter="blur(12px)"
      borderBottom="1px"
      borderColor="sand"
    >
      <Container maxW="7xl" py={{ base: 3, md: 4 }}>
        <Flex align="center" justify="space-between">
          <Link href="#top" _hover={{ textDecoration: 'none' }}>
            <Text className="serif" fontSize="2xl" lineHeight="1" color="sage.800">
              elanor
            </Text>
            <Text fontSize="10px" letterSpacing="0.28em" color="muted" textTransform="uppercase">
              studio bandung
            </Text>
          </Link>

          <HStack spacing={8} display={{ base: 'none', md: 'flex' }}>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                fontSize="sm"
                color="ink"
                _hover={{ color: 'sage.700', textDecoration: 'none' }}
                position="relative"
                _after={{
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  bottom: '-4px',
                  width: '0%',
                  height: '1px',
                  bg: 'sage.700',
                  transition: 'width 0.25s',
                }}
                _hoverAfter={{ width: '100%' }}
              >
                {l.label}
              </Link>
            ))}
            <Button as="a" href="#booking" size="sm" px={6}>
              Booking Studio
            </Button>
          </HStack>

          <IconButton
            display={{ base: 'flex', md: 'none' }}
            onClick={onToggle}
            icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
            variant="ghost"
            aria-label="Buka menu"
          />
        </Flex>

        {isOpen && (
          <Stack mt={4} pb={4} spacing={1} display={{ md: 'none' }}>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                py={2}
                fontSize="md"
                color="ink"
                _hover={{ textDecoration: 'none', color: 'sage.700' }}
                onClick={onToggle}
              >
                {l.label}
              </Link>
            ))}
            <Button as="a" href="#booking" mt={2} size="sm" onClick={onToggle}>
              Booking Studio
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  );
}
