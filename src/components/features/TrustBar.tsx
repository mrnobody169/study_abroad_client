import { Container } from '@/components/layouts/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const trustItems = [
  {
    icon: '🏫',
    title: 'Đối tác chính thức',
    description: 'Liên kết trực tiếp với 50+ trường đại học và học viện ngôn ngữ uy tín tại Hàn Quốc.',
  },
  {
    icon: '📋',
    title: 'Tỷ lệ đậu Visa 98%',
    description: 'Quy trình chuẩn bị hồ sơ chặt chẽ, được kiểm duyệt bởi chuyên gia nhiều năm kinh nghiệm.',
  },
  {
    icon: '👨‍🏫',
    title: 'Đội ngũ TOPIK 5-6',
    description: 'Tư vấn viên đều là cựu du học sinh Hàn Quốc, am hiểu thực tế đời sống và quy trình.',
  },
  {
    icon: '💰',
    title: 'Minh bạch chi phí',
    description: 'Cam kết báo giá rõ ràng từ đầu, không phát sinh phí ẩn trong suốt quá trình.',
  },
];

export function TrustBar() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50">
      <Container>
        <SectionHeading
          title="Vì sao chọn chúng tôi?"
          subtitle="Cam kết đồng hành cùng bạn từ bước đầu tiên đến khi nhập học thành công"
        />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="text-center p-6 bg-white rounded-xl border border-slate-200 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
