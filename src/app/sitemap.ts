import type { MetadataRoute } from 'next';
import { departments } from '@/data/siteData';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.gpcet.ac.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/programs', '/admissions', '/research', '/placements', '/facilities', '/news', '/contact'];
  return [
    ...routes.map((r) => ({ url: `${baseUrl}${r}`, lastModified: new Date() })),
    ...departments.map((d) => ({ url: `${baseUrl}/departments/${d.slug}`, lastModified: new Date() })),
  ];
}
