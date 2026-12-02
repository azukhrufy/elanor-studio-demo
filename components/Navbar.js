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
                _hover={{
                  color: 'sage.700',
                  textDecoration: 'none',
                  _after: { width: '100%' },
                }}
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
          <Box display={{ base: 'block', md: 'none' }} mt={3} pb={2}>
            <Stack as="nav" spacing={0} borderTop="1px" borderColor="sand">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={onToggle}
                  py={3.5}
                  px={1}
                  fontSize="md"
                  color="ink"
                  borderBottom="1px"
                  borderColor="sand"
                  _hover={{ textDecoration: 'none', color: 'sage.700', bg: 'creamDark' }}
                >
                  {l.label}
                </Link>
              ))}
              <Button as="a" href="#booking" mt={4} size="md" w="100%" py={6} onClick={onToggle}>
                Booking Studio
              </Button>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}
