import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Digi InFusion',
    short_name: 'Digi InFusion',
    description: 'Creative technology and digital growth agency.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFEFA',
    theme_color: '#183B32',
  };
}
