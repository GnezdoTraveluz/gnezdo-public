import type { Config } from 'tailwindcss';

const config: Config = {
    content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/containers/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {},
        fontFamily: {
            inter: ['Inter', 'sans-serif']
        },
        fontSize: {
            '2xl': ['1.75rem', { lineHeight: '2rem' }],
            xl: ['1.375rem', { lineHeight: '1.75rem' }],
            lg: ['1.125rem', { lineHeight: '1.75rem' }],
            md: ['1rem', { lineHeight: '1.5rem' }],
            sm: ['0.875rem', { lineHeight: '1.25rem' }],
            xs: ['0.75rem', { lineHeight: '1.125rem' }],
            '2xs': ['0.625rem', { lineHeight: '1.125rem' }]
        }
    },
    plugins: []
};
export default config;
