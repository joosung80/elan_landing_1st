import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		fontFamily: {
  			'pretendard': ['Pretendard', 'system-ui', 'sans-serif'],
  		},
  		colors: {
  			'primary-purple': '#7F1DFF',
  			'primary-blue': '#38BDF8',
  			'primary-magenta': '#D946EF',
  			neutral: {
  				50: '#FAFAFA',
  				100: '#F5F5F5',
  				200: '#E5E5E5',
  				300: '#D4D4D4',
  				400: '#A3A3A3',
  				500: '#737373',
  				600: '#525252',
  				700: '#404040',
  				800: '#262626',
  				900: '#171717',
  				950: '#0A0A0A',
  			},
  			accent: {
  				'vibrant-pink': '#EC4899',
  				'electric-blue': '#3B82F6',
  			},
  			system: {
  				success: '#22C55E',
  				warning: '#FACC15',
  				error: '#EF4444',
  				info: '#38BDF8',
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		backgroundImage: {
  			'primary-gradient': 'linear-gradient(135deg, #7F1DFF, #38BDF8)',
  			'secondary-gradient': 'linear-gradient(135deg, #D946EF, #38BDF8)',
  		},
  		screens: {
  			'mobile': '320px',
  			'tablet': '768px',
  			'desktop': '1024px',
  			'wide': '1440px',
  		},
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
