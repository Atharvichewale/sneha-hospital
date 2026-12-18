/**
 * Tailwind CSS configuration — brand colours and fonts from PROMPT.md section 2.
 *
 * Contrast notes (WCAG AA, 4.5:1 for normal text):
 *   white on brand (#A3185A) ............ 7.4:1  ✓
 *   white on plum (#3B1F4A) ............. 13:1   ✓
 *   white on emergency (#D32F2F) ........ 5.0:1  ✓
 *   white on leaf.dark (#4A7A1C) ........ 5.1:1  ✓
 *   plum on leaf (#7CB342) .............. 5.7:1  ✓  ← use this for the 24-hour badge
 *   white on leaf (#7CB342) ............. 2.5:1  ✗  ← do NOT use for text
 */
export default {
  content: ['./src/**/*.{html,js}', './chatbot/**/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#A3185A', // primary magenta / plum
          dark: '#7E1145', // hover / pressed
          light: '#C2477F', // decorative only (not for text on white)
        },
        plum: {
          DEFAULT: '#3B1F4A', // deep purple — footer, dark headings
          light: '#5A3A6B',
        },
        lavender: '#F3E5F5', // soft backgrounds
        blush: '#FCE4EC', // pink tint — cards, hover
        leaf: {
          DEFAULT: '#7CB342', // 24-hour badge, success (with dark text)
          dark: '#4A7A1C', // green with white text
        },
        emergency: {
          DEFAULT: '#D32F2F',
          dark: '#B71C1C',
        },
        ink: '#2D2D2D', // body text
      },
      fontFamily: {
        sans: ['Poppins', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        marathi: ['Noto Sans Devanagari', 'Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1.25rem', // 20px — within the 16–24px range in the brief
      },
      boxShadow: {
        soft: '0 8px 24px -8px rgba(59, 31, 74, 0.18)',
        lift: '0 16px 32px -12px rgba(163, 24, 90, 0.30)',
      },
      maxWidth: {
        site: '72rem',
      },
    },
  },
  plugins: [],
};
