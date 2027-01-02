import type { MetadataRoute } from 'next';
import { schools } from '@/data/siteData';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.gpcet.ac.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/programs', '/admissions', '/research', '/placements', '/facilities', '/contact'];
  return [
    ...routes.map((r) => ({ url: `${baseUrl}${r}`, lastModified: new Date() })),
    ...schools.map((s) => ({ url: `${baseUrl}/departments/${s.id}`, lastModified: new Date() })),
  ];
}
