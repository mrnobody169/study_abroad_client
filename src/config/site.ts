export const siteConfig = {
  name: 'Du học Lê Lợi',
  shortName: 'Lê Lợi',
  description:
    'Trung tâm tư vấn du học Hàn Quốc uy tín - Hỗ trợ visa, chọn trường, học bổng, chứng minh tài chính cho du học sinh Việt Nam.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://duhochanquoc.vn',
  ogImage: '/og-default.jpg',
  locale: 'vi_VN',
  language: 'vi',
  creator: 'Du học Lê Lợi Team',
  phone: '0123-456-789',
  email: 'info@duhochanquoc.vn',
  address: 'Hà Nội, Việt Nam',
  socials: {
    facebook: 'https://facebook.com/duhochanquoc',
    youtube: 'https://youtube.com/@duhochanquoc',
    zalo: 'https://zalo.me/duhochanquoc',
  },
} as const;

export const strapiConfig = {
  apiUrl: process.env.STRAPI_API_URL || 'http://localhost:1337',
  apiToken: process.env.STRAPI_API_TOKEN || '',
} as const;
