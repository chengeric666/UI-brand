'use client';

import Link from 'next/link';
import { Category } from '@/types';
import { categories } from '@/data/articles';

interface BreadcrumbProps {
  category?: Category;
}

export default function Breadcrumb({ category }: BreadcrumbProps) {
  const categoryInfo = category
    ? categories.find((c) => c.id === category)
    : null;

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
      <Link href="/discover" className="hover:text-gray-700 transition-colors">
        发现
      </Link>
      {categoryInfo && (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-700 font-medium">{categoryInfo.label}</span>
        </>
      )}
    </nav>
  );
}
