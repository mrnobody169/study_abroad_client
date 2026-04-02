import Link from 'next/link';
import { JsonLd, breadcrumbSchema } from '@/lib/seo/schema';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [{ name: 'Trang chủ', href: '/' }, ...items];

  return (
    <>
      <JsonLd data={breadcrumbSchema(allItems)} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1">
          {allItems.map((item, idx) => (
            <li key={item.href} className="flex items-center gap-1">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {idx < allItems.length - 1 ? (
                <Link href={item.href} className="hover:text-blue-600 transition-colors">
                  {item.name}
                </Link>
              ) : (
                <span className="text-slate-800 font-medium" aria-current="page">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
