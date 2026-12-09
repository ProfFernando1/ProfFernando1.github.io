import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://proffernando1.github.io/',
      lastModified: new Date('2026-12-09'),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://proffernando1.github.io/blog/',
      lastModified: new Date('2026-10-08'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://proffernando1.github.io/enem/',
      lastModified: new Date('2026-10-08'),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://proffernando1.github.io/pss/',
      lastModified: new Date('2026-10-19'),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://proffernando1.github.io/ifmaker/index.html',
      lastModified: new Date('2026-12-09'),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ];
}
