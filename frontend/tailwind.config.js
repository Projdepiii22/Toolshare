/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDF8F2',
          soft: '#FBF8F3',
          warm: '#F7F1E9',
        },
        sand: {
          DEFAULT: '#F5F0EA',
          light: '#F4EBE4',
          pill: '#EFE7DC',
          border: '#EAE2D9',
          divider: '#E6DDD2',
          muted: '#D5CCC2',
          hover: '#DDD4CA',
        },
        tan: {
          DEFAULT: '#D7C4A3',
          light: '#DFCDAF',
          deep: '#C8AE84',
          text: '#8C5E35',
          pale: '#E5C9A3',
        },
        brown: {
          DEFAULT: '#473328',
          dark: '#3D2B1F',
          darker: '#2E2017',
          band: '#473528',
        },
        ink: {
          DEFAULT: '#2B211B',
          body: '#5C4E44',
          muted: '#7D7065',
          subtle: '#8C7F73',
        },
        coral: {
          DEFAULT: '#DF6A42',
          soft: '#F28B66',
        },
        line: '#F1EBE3',
        oat: '#F5EFE7',
        edge: '#E9E0D3',
        paper: '#FAF6F0',
        linen: '#F7F3ED',
        parchment: '#F2ECE3',
        espresso: '#241810',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        search: '0 8px 30px rgba(43, 33, 27, 0.06)',
        card: '0 2px 10px rgba(43, 33, 27, 0.03)',
        'card-hover': '0 10px 28px rgba(43, 33, 27, 0.07)',
        hero: '0 16px 40px rgba(43, 33, 27, 0.09)',
        earn: '0 14px 40px rgba(71, 53, 40, 0.09)',
        panel: '0 10px 30px rgba(43, 33, 27, 0.1)',
        popover: '0 20px 50px rgba(43, 33, 27, 0.14)',
        float: '0 20px 50px rgba(43, 33, 27, 0.08)',
      },
    },
  },
  plugins: [],
};
