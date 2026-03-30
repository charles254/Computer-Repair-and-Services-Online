import { MetadataRoute } from 'next';
import locations from '@/data/locations.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://techpoint.co.ke';

  // Static routes
  const staticRoutes = [
    '',
    '/locations',
    '/status',
    '/quote',
    '/contact',
    '/careers',
    '/sustainability',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Repair services routes
  const repairSlugs = [
    'screen-replacement',
    'battery-replacement',
    'keyboard-repair',
    'charging-port',
    'macbook-pro',
    'macbook-air',
    'logic-board',
    'liquid-damage',
    'ssd-upgrade',
    'ram-upgrade',
    'gpu-repair',
    'custom-pc',
    'data-recovery',
    'system-optimization',
    'laptop-repair',
    'os-install',
    'virus-removal'
  ];

  const repairRoutes = repairSlugs.map((slug) => ({
    url: `${baseUrl}/repairs/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // County-level landing pages
  const uniqueCounties = Array.from(new Set(locations.map(loc => loc.county.toLowerCase().replace(/ /g, '-'))));
  const countyRoutes = uniqueCounties.map((county) => ({
    url: `${baseUrl}/services/${county}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Location-based service routes
  const locationRoutes = locations.map((loc) => ({
    url: `${baseUrl}/services/${loc.county.toLowerCase().replace(/ /g, '-')}/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Deep links for specific services in each location
  const serviceAtLocationRoutes: any[] = [];
  const locationServiceSlugs = ['laptop-repair', 'macbook-repair', 'data-recovery', 'os-install'];
  
  locations.forEach((loc) => {
    const countySlug = loc.county.toLowerCase().replace(/ /g, '-');
    locationServiceSlugs.forEach((service) => {
      serviceAtLocationRoutes.push({
        url: `${baseUrl}/services/${countySlug}/${loc.slug}/${service}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      });
    });
  });

  return [...staticRoutes, ...repairRoutes, ...countyRoutes, ...locationRoutes, ...serviceAtLocationRoutes];
}