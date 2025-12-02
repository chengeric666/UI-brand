'use client';

import { useState, useMemo } from 'react';
import {
  LeftSidebar,
  RightSidebar,
  CategoryNav,
  ArticleList,
  Breadcrumb,
} from '@/components';
import { articles } from '@/data/articles';
import { Category } from '@/types';

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('for-you');

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'for-you' || activeCategory === 'top') {
      return articles;
    }
    return articles.filter((article) => article.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <LeftSidebar currentPath="/discover" />

      <main className="flex-1 ml-56">
        <div className="flex">
          {/* Main Content Area */}
          <div className="flex-1 min-w-0 px-6 py-6">
            {/* Breadcrumb */}
            <Breadcrumb
              category={
                activeCategory !== 'for-you' && activeCategory !== 'top'
                  ? activeCategory
                  : undefined
              }
            />

            {/* Page Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Discover</h1>

            {/* Category Navigation */}
            <CategoryNav
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {/* Article List */}
            <ArticleList articles={filteredArticles} />

            {/* Load More */}
            <div className="flex justify-center py-8">
              <button className="px-6 py-2.5 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                加载更多
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <RightSidebar />
        </div>
      </main>
    </div>
  );
}
