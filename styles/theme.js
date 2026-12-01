import { extendTheme } from '@chakra-ui/react';

/**
 * Palet diambil dari identitas visual Elanor Studio:
 * teks sage/hijau-abu-abu lembut di atas latar krem hangat,
 * aksen serif elegan — konsisten dengan pricelist 2026 mereka.
 */
const colors = {
  cream: '#F7F2EB',
  creamDark: '#EFE6DA',
  sand: '#E2D3BF',
  sage: {
    50: '#F2F5F1',
    100: '#E1E7DF',
    200: '#C4CFC1',
    300: '#A3B1A0',
    400: '#8B9B88',
    500: '#7F8F7D',
    600: '#6B7B69',
    700: '#5E6E5C',
    800: '#475345',
    900: '#333B32',
  },
  ink: '#38352F',
  muted: '#6E665C',
  gold: '#B08D57',
  clay: '#C08A6E',
};

const fonts = {
  heading: "'Fraunces', 'Iowan Old Style', Georgia, serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

const theme = extendTheme({
  colors,
  fonts,
  initialColorMode: 'light',
  useSystemColorMode: false,
  styles: {
    global: {
      'html, body': {
        bg: 'cream',
        color: 'ink',
        fontFamily: 'body',
        scrollBehavior: 'smooth',
      },
      '::selection': {
        bg: 'sage.200',
        color: 'ink',
      },
      '.serif': {
        fontFamily: 'heading',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 500,
        borderRadius: 'full',
      },
      variants: {
        solid: {
          bg: 'sage.700',
          color: 'cream',
          _hover: { bg: 'sage.800' },
          _active: { bg: 'sage.900' },
        },
        outline: {
          borderColor: 'sage.700',
          color: 'sage.700',
          _hover: { bg: 'sage.50' },
        },
        gold: {
          bg: 'gold',
          color: 'white',
          _hover: { bg: '#9A7A48' },
        },
        ghost: {
          color: 'ink',
          _hover: { bg: 'creamDark' },
        },
      },
    },
    Heading: {
      baseStyle: {
        fontFamily: 'heading',
        fontWeight: 400,
        letterSpacing: '-0.01em',
      },
    },
    Input: {
      variants: {
        filled: {
          field: {
            bg: 'white',
            borderRadius: 'md',
            borderColor: 'sand',
            borderWidth: '1px',
            _hover: { borderColor: 'sage.300' },
            _focus: {
              borderColor: 'sage.500',
              boxShadow: '0 0 0 1px var(--chakra-colors-sage-500)',
            },
          },
        },
      },
    },
  },
});

export default theme;
