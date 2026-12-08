import type { Metadata } from 'next';
// @ts-expect-error CSS imports are handled by Next.js at build time.
import './globals.css';

const siteAddress = process.env.NEXT_PUBLIC_SITE_URL
  || process.env.VERCEL_PROJECT_PRODUCTION_URL
  || process.env.VERCEL_URL;
const metadataBase = siteAddress
  ? new URL(siteAddress.startsWith('http') ? siteAddress : `https://${siteAddress}`)
  : undefined;

export const metadata: Metadata = {
  metadataBase,
  title: 'Emad Ahmed — Full-stack developer & Co-founder',
  description: 'Emad Ahmed is a full-stack web developer and co-founder at Proventu AI, building responsive websites and modern web applications.',
  alternates: metadataBase ? {canonical:'/'} : undefined,
  icons: {icon:'/images/avatar.jpg',apple:'/images/avatar.jpg'},
  applicationName: 'Emad Ahmed Portfolio',
  keywords: ['Emad Ahmed','full-stack developer','web developer','Next.js developer','React developer','Pakistan'],
  authors: [{name:'Emad Ahmed'}],
  creator: 'Emad Ahmed',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Emad Ahmed',
    title: 'Emad Ahmed — Full-stack developer & Co-founder',
    description: 'Full-stack developer building responsive websites and modern web applications.',
    ...(metadataBase ? {images:[{url:'/images/hero.png',alt:'Illustrated portrait of Emad Ahmed'}]} : {})
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emad Ahmed — Full-stack developer & Co-founder',
    description: 'Full-stack developer building responsive websites and modern web applications.',
    ...(metadataBase ? {images:['/images/hero.png']} : {})
  },
  robots: {index:true,follow:true}
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
