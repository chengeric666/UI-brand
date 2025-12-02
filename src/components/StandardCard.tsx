'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types';

interface StandardCardProps {
  article: Article;
}

export default function StandardCard({ article }: StandardCardProps) {
  const [liked, setLiked] = useState(article.liked || false);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <Link
      href={`/article/${article.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover cursor-pointer h-full"
    >
      {/* Image */}
      <div className="aspect-video relative">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-[#20B2AA] transition-colors leading-snug">
          {article.title}
        </h3>

        {/* Bottom Section */}
        <div className="flex items-center justify-between">
          {/* Sources */}
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {article.sources.slice(0, 2).map((source, index) => (
                <div
                  key={source.id}
                  className="w-4 h-4 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[7px] font-bold text-gray-500"
                  style={{ zIndex: 2 - index }}
                >
                  {source.name.substring(0, 1)}
                </div>
              ))}
            </div>
            <span className="text-xs text-gray-500">
              {article.sourceCount} 来源
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-0.5" onClick={(e) => e.preventDefault()}>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setLiked(!liked);
              }}
              className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors ${
                liked ? 'text-red-500' : 'text-gray-400'
              }`}
            >
              <svg
                className={`w-4 h-4 ${liked ? 'heart-liked fill-current' : ''}`}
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
                className="p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="6" r="1.5" />
                  <circle cx="12" cy="12" r="1.5" />
                  <circle cx="12" cy="18" r="1.5" />
                </svg>
              </button>
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <button className="w-full px-3 py-1.5 text-left text-sm text-gray-700 hover:bg-gray-50">
                    保存
                  </button>
                  <button className="w-full px-3 py-1.5 text-left text-sm text-gray-700 hover:bg-gray-50">
                    复制链接
                  </button>
                  <button className="w-full px-3 py-1.5 text-left text-sm text-gray-700 hover:bg-gray-50">
                    分享
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
