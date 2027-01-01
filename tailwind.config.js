/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E9D8C6',
          light: '#F5E9DC',
        },
        accent: {
          DEFAULT: '#D9A7A1',
          hover: '#EBC2BC',
        },
        bg: {
          primary: '#0B0B10',
          secondary: '#12131B',
          dark: '#07070B',
          elevated: '#191A24',
        },
        text: {
          primary: '#F4F0EC',
          secondary: '#B9B4BE',
          muted: '#7E7A89',
          inverse: '#0B0B10',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif',
        ],
        serif: [
          'Cormorant Garamond',
          'Noto Serif SC',
          'Songti SC',
          'STSong',
          'Georgia',
          'serif',
        ],
        script: ['Great Vibes', 'Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['SF Mono', 'Fira Code', 'monospace'],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '24px',
        '6': '32px',
        '7': '48px',
        '8': '64px',
        '9': '96px',
      },
      borderRadius: {
        sm: '4px',
        md: '10px',
        lg: '18px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 4px 20px rgba(0, 0, 0, 0.35)',
        md: '0 10px 36px rgba(0, 0, 0, 0.45)',
        lg: '0 20px 60px rgba(0, 0, 0, 0.55)',
        xl: '0 30px 90px rgba(0, 0, 0, 0.65)',
        glow: '0 0 40px rgba(217, 167, 161, 0.14)',
      },
    },
  },
  plugins: [],
};
