'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types';

interface FeaturedCardProps {
  article: Article;
}

export default function FeaturedCard({ article }: FeaturedCardProps) {
  const [liked, setLiked] = useState(article.liked || false);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <Link
      href={`/article/${article.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover cursor-pointer"
    >
      <div className="flex flex-col md:flex-row">
        {/* Content Section - 60% */}
        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
          <div>
            {/* Title */}
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[#20B2AA] transition-colors">
              {article.title}
            </h2>

            {/* Time */}
            <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{article.relativeTime}</span>
            </div>

            {/* Summary */}
            <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-3 mb-4">
              {article.summary}
            </p>
          </div>

          {/* Bottom Section */}
          <div className="flex items-center justify-between">
            {/* Sources */}
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {article.sources.slice(0, 3).map((source, index) => (
                  <div
                    key={source.id}
                    className="w-5 h-5 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-500"
                    style={{ zIndex: 3 - index }}
                  >
                    {source.name.substring(0, 1)}
                  </div>
                ))}
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {article.sourceCount} 来源
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1" onClick={(e) => e.preventDefault()}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setLiked(!liked);
                }}
                className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${
                  liked ? 'text-red-500' : 'text-gray-400'
                }`}
              >
                <svg
                  className={`w-5 h-5 ${liked ? 'heart-liked fill-current' : ''}`}
                  fill={liked ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowMenu(!showMenu);
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="6" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="18" r="1.5" />
                  </svg>
                </button>
                {showMenu && (
                  <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                      保存
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                      复制链接
                    </button>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                      分享
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Image Section - 40% */}
        <div className="md:w-[40%] aspect-video md:aspect-auto relative">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </Link>
  );
}
