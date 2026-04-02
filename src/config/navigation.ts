export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  { label: 'Trang chủ', href: '/' },
  {
    label: 'Dịch vụ',
    href: '/services',
    children: [
      { label: 'Du học tiếng Hàn (D4-1)', href: '/services/du-hoc-tieng-han-d4-1' },
      { label: 'Du học Đại học', href: '/services/du-hoc-dai-hoc' },
      { label: 'Du học Cao học', href: '/services/du-hoc-cao-hoc' },
      { label: 'Hỗ trợ Visa', href: '/services/ho-tro-visa' },
      { label: 'Chứng minh tài chính', href: '/services/chung-minh-tai-chinh' },
    ],
  },
  { label: 'Trường học', href: '/schools' },
  { label: 'Ngành học', href: '/majors' },
  {
    label: 'Cẩm nang',
    href: '/blog',
    children: [
      { label: 'Bài viết', href: '/blog' },
      { label: 'Hướng dẫn chi tiết', href: '/guides' },
      { label: 'Câu hỏi thường gặp', href: '/faq' },
    ],
  },
  { label: 'Câu chuyện thành công', href: '/success-stories' },
  { label: 'Về chúng tôi', href: '/about' },
  { label: 'Liên hệ', href: '/contact' },
];

export const footerNavigation = {
  services: [
    { label: 'Du học tiếng Hàn (D4-1)', href: '/services/du-hoc-tieng-han-d4-1' },
    { label: 'Du học Đại học', href: '/services/du-hoc-dai-hoc' },
    { label: 'Hỗ trợ Visa', href: '/services/ho-tro-visa' },
    { label: 'Chứng minh tài chính', href: '/services/chung-minh-tai-chinh' },
  ],
  resources: [
    { label: 'Cẩm nang du học', href: '/blog' },
    { label: 'Hướng dẫn chi tiết', href: '/guides' },
    { label: 'Câu hỏi thường gặp', href: '/faq' },
    { label: 'Câu chuyện thành công', href: '/success-stories' },
  ],
  company: [
    { label: 'Về chúng tôi', href: '/about' },
    { label: 'Đội ngũ tư vấn', href: '/about#team' },
    { label: 'Liên hệ', href: '/contact' },
  ],
};
