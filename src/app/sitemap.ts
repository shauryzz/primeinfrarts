import type {MetadataRoute} from 'next';
export default function sitemap():MetadataRoute.Sitemap {const base=process.env.NEXT_PUBLIC_SITE_URL||'https://primeinfrarts.example';return ['','/about','/services','/work','/contact'].map(p=>({url:`${base}${p}`,changeFrequency:'monthly' as const,priority:p?0.7:1}));}
