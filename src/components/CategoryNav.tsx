'use client';

import { useState } from 'react';
import { Category, CategoryInfo } from '@/types';
import { categories } from '@/data/articles';

interface CategoryNavProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryNav({ activeCategory, onCategoryChange }: CategoryNavProps) {
  const [showTopicDropdown, setShowTopicDropdown] = useState(false);

  const mainTabs: { id: Category | 'topic'; label: string }[] = [
    { id: 'for-you', label: '为您' },
    { id: 'top', label: '顶部' },
    { id: 'topic', label: '主题' },
  ];

  const topicCategories = categories.filter(
    (c) => !['for-you', 'top'].includes(c.id)
  );

  const isTopicActive = topicCategories.some((c) => c.id === activeCategory);

  const getActiveTopicLabel = () => {
    const topic = topicCategories.find((c) => c.id === activeCategory);
    return topic ? topic.label : '主题';
  };

  return (
    <div className="flex items-center gap-2 mb-6">
      {mainTabs.map((tab) => {
        if (tab.id === 'topic') {
          return (
            <div key={tab.id} className="relative">
              <button
                onClick={() => setShowTopicDropdown(!showTopicDropdown)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isTopicActive
                    ? 'bg-[#0F9D9D] text-white'
                    : 'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{isTopicActive ? getActiveTopicLabel() : tab.label}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${showTopicDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showTopicDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowTopicDropdown(false)}
                  />
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                    {topicCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          onCategoryChange(category.id);
                          setShowTopicDropdown(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                          activeCategory === category.id
                            ? 'bg-[#E6F7F6] text-[#0F9D9D]'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-base">{category.icon}</span>
                        <span>{category.label}</span>
                        {activeCategory === category.id && (
                          <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onCategoryChange(tab.id as Category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === tab.id
                ? 'bg-[#0F9D9D] text-white'
                : 'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
