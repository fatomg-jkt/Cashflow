import type { Metadata } from 'next'; import { Inter } from 'next/font/google'; import './globals.css';
const inter=Inter({subsets:['latin'],variable:'--font-inter'});
export const metadata:Metadata={title:'Cashflow Management',description:'Executive cashflow dashboard'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body className={inter.variable}>{children}</body></html>}
