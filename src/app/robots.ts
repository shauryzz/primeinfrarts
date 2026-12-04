import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots {const live=Boolean(process.env.NEXT_PUBLIC_SITE_URL&&!process.env.NEXT_PUBLIC_SITE_URL.includes('.example'));return {rules:{userAgent:'*',...(live?{allow:'/'}:{disallow:'/'})},...(live?{sitemap:`${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`}:{})}}
