'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { LeftSidebar, StandardCard } from '@/components';
import { articles, relatedArticles, sources } from '@/data/articles';
import { Article, ArticleContent, Source } from '@/types';

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState(0);
  const [showCitationPopup, setShowCitationPopup] = useState<string | null>(null);

  const article = articles.find((a) => a.id === params.id);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">文章未找到</h1>
          <button
            onClick={() => router.push('/discover')}
            className="text-[#20B2AA] hover:underline"
          >
            返回发现页面
          </button>
        </div>
      </div>
    );
  }

  // Get all headings for TOC
  const headings = article.content
    ?.filter((c) => c.type === 'heading')
    .map((c) => c.text) || [];

  return (
    <div className="flex min-h-screen bg-white">
      <LeftSidebar currentPath="/discover" />

      <main className="flex-1 ml-56 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/discover" className="hover:text-gray-700 transition-colors">
              发现
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-700">文章详情</span>
          </nav>

          <div className="flex gap-8">
            {/* Main Content */}
            <article className="flex-1 max-w-3xl">
              {/* Top Action Bar */}
              <div className="flex items-center justify-end gap-2 mb-6">
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="6" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="18" r="1.5" />
                  </svg>
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </button>
                <button className="p-2 rounded-full bg-[#20B2AA] text-white hover:bg-[#1a9d97] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#20B2AA] text-white hover:bg-[#1a9d97] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                  <span className="text-sm font-medium">分享</span>
                </button>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                {article.title}
              </h1>

              {/* Article Content */}
              <div className="prose prose-gray max-w-none">
                {article.content?.map((block, index) => (
                  <ContentBlock
                    key={index}
                    block={block}
                    index={index}
                    showCitationPopup={showCitationPopup}
                    setShowCitationPopup={setShowCitationPopup}
                  />
                )) || (
                  <p className="text-gray-700 leading-relaxed mb-6">{article.summary}</p>
                )}
              </div>

              {/* Source Cards */}
              <div className="mt-8 mb-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">来源</h3>
                <div className="source-cards-scroll">
                  {article.sources.map((source) => (
                    <SourceCard key={source.id} source={source} />
                  ))}
                  <div className="source-card w-24 h-20 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                    <span className="text-sm text-gray-600 font-medium">
                      +{article.sourceCount - article.sources.length} 来源
                    </span>
                  </div>
                </div>
              </div>

              {/* Related Articles */}
              <div className="border-t border-gray-200 pt-8 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">发现更多</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {relatedArticles.slice(0, 4).map((relatedArticle) => (
                    <StandardCard key={relatedArticle.id} article={relatedArticle} />
                  ))}
                </div>
              </div>

              {/* Follow-up Question Input */}
              <div className="mt-8 mb-8">
                <div className="followup-input rounded-xl bg-white p-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="提出后续问题"
                      className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
                    />
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        搜索
                      </button>
                      <button className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        研究
                      </button>
                      <button className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        实验室
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        模型选择
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                        </svg>
                      </button>
                      <button className="p-2 rounded-full bg-[#20B2AA] text-white hover:bg-[#1a9d97] transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Table of Contents */}
            {headings.length > 0 && (
              <aside className="w-64 flex-shrink-0 hidden lg:block">
                <div className="sticky-sidebar">
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">目录</h4>
                  <nav className="space-y-2">
                    {headings.map((heading, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          const element = document.querySelector(`[data-section="${index}"]`);
                          element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className={`toc-item block text-left text-sm py-1.5 ${
                          activeSection === index
                            ? 'active'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {heading}
                      </button>
                    ))}
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function ContentBlock({
  block,
  index,
  showCitationPopup,
  setShowCitationPopup,
}: {
  block: ArticleContent;
  index: number;
  showCitationPopup: string | null;
  setShowCitationPopup: (id: string | null) => void;
}) {
  if (block.type === 'heading') {
    return (
      <h2
        data-section={Math.floor(index / 2)}
        className="text-xl font-semibold text-gray-900 mt-8 mb-4"
      >
        {block.text}
      </h2>
    );
  }

  return (
    <p className="text-gray-700 leading-relaxed mb-4">
      {block.text}
      {block.citations?.map((citation) => (
        <span key={citation.id} className="relative inline-block ml-1">
          <button
            onMouseEnter={() => setShowCitationPopup(citation.id)}
            onMouseLeave={() => setShowCitationPopup(null)}
            className="inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-[#20B2AA] bg-[#E6F7F6] rounded hover:bg-[#D0F0EF] transition-colors"
          >
            {citation.label}
          </button>
          {showCitationPopup === citation.id && (
            <div className="citation-popup -left-2 top-full mt-2">
              <div className="text-xs font-medium text-gray-900 mb-2">来源</div>
              <div className="space-y-2">
                {citation.sources.slice(0, 3).map((source) => (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#20B2AA] transition-colors"
                  >
                    <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center text-[8px] font-bold text-gray-500">
                      {source.name.substring(0, 1)}
                    </div>
                    <span>{source.name}</span>
                  </a>
                ))}
                {citation.sources.length > 3 && (
                  <div className="text-xs text-gray-500">
                    +{citation.sources.length - 3} 更多来源
                  </div>
                )}
              </div>
            </div>
          )}
        </span>
      ))}
    </p>
  );
}

function SourceCard({ source }: { source: Source }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="source-card w-48 bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-[8px] font-bold text-gray-500">
          {source.name.substring(0, 1)}
        </div>
        <span className="text-sm font-medium text-gray-900 truncate">{source.name}</span>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2">
        {source.title || `来自 ${source.name} 的报道`}
      </p>
    </a>
  );
}
