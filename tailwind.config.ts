import type { Config } from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{fontFamily:{sans:['var(--font-inter)','sans-serif']},boxShadow:{card:'0 1px 3px rgba(15,23,42,.04), 0 10px 25px rgba(15,23,42,.04)'},colors:{navy:'#14213d',brand:'#246BFD'}}},plugins:[]} satisfies Config;
