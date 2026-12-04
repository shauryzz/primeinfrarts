import type {Metadata,Viewport} from 'next';
import './globals.css';
import AtelierHeader from '@/components/AtelierHeader';
import AtelierFooter from '@/components/AtelierFooter';
import MotionEngine from '@/components/MotionEngine';
export const metadata:Metadata={title:{default:'Primeinfrarts | Construction, Infrastructure & Interiors',template:'%s | Primeinfrarts'},description:'Primeinfrarts delivers civil construction, interior execution and infrastructure works across India, informed by more than 50 years of industry legacy.',openGraph:{title:'Primeinfrarts',description:'Construction, infrastructure and interiors. Precision in every layer.',type:'website'},robots:{index:false,follow:false}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#FAFAF8'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body suppressHydrationWarning><MotionEngine/><AtelierHeader/><main id="main-content">{children}</main><AtelierFooter/></body></html>}
