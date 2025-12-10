import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ishinomaki: {
          primary: '#0066CC',
          secondary: '#00A0E9',
          accent: '#FF6B35',
          success: '#52C41A',
          warning: '#FAAD14',
          error: '#F5222D',
        }
      }
    },
  },
  plugins: [],
}
export default config
