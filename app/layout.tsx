import type { Metadata } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CookieConsent from '@/components/CookieConsent';
import ContactPopup from '@/components/ContactPopup';
import VisualEnhancements from '@/components/VisualEnhancements';
export const metadata: Metadata = {metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://www.tejedoraslarrinzar.com'),title:{default:'Jmetik Balamil | Tejedoras de Larráinzar',template:'%s | Jmetik Balamil'},description:'Conoce el trabajo y la historia de Jmetik Balamil, mujeres tejedoras de San Andrés Larráinzar, Chiapas.',icons:{icon:'/jmetik-icon.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body><SiteHeader/><div className="page-content">{children}</div><SiteFooter/><ContactPopup/><CookieConsent/><VisualEnhancements/></body></html>}
