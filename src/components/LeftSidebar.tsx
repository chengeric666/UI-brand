'use client';

import { useState } from 'react';
import Link from 'next/link';

interface LeftSidebarProps {
  currentPath?: string;
}

export default function LeftSidebar({ currentPath = '/discover' }: LeftSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { icon: HomeIcon, label: '首页', href: '/', id: 'home' },
    { icon: DiscoverIcon, label: '发现', href: '/discover', id: 'discover' },
    { icon: SpacesIcon, label: '空间', href: '/spaces', id: 'spaces' },
    { icon: FinanceIcon, label: '财务', href: '/finance', id: 'finance' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-[#f7f7f8] border-r border-gray-200 flex flex-col transition-all duration-300 z-40 ${
        isCollapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Top section */}
      <div className="flex-1 flex flex-col">
        {/* Logo */}
        <div className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#20B2AA] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            {!isCollapsed && (
              <span className="font-semibold text-lg text-gray-900">Perplexity</span>
            )}
          </Link>
        </div>

        {/* New Topic Button */}
        <div className="px-3 mb-4">
          <button
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {!isCollapsed && <span className="text-sm text-gray-700">新主题</span>}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = currentPath === item.href ||
              (item.id === 'discover' && currentPath?.startsWith('/discover'));
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:bg-white/50'
                } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5" />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="p-3 space-y-1">
        {/* Notification */}
        <button
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-white/50 transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <NotificationIcon className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">通知</span>}
        </button>

        {/* User Account */}
        <button
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-white/50 transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <div className="relative">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-medium">
              U
            </div>
            {!isCollapsed && (
              <span className="absolute -top-1 -right-1 px-1 text-[9px] font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded">
                PRO
              </span>
            )}
          </div>
          {!isCollapsed && (
            <div className="flex-1 text-left">
              <span className="text-sm font-medium">账户</span>
            </div>
          )}
        </button>

        {/* Upgrade Button */}
        {!isCollapsed && (
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-white/50 transition-colors">
            <UpgradeIcon className="w-5 h-5" />
            <span className="text-sm font-medium">升级</span>
          </button>
        )}

        {/* Install Button */}
        {!isCollapsed && (
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-white/50 transition-colors">
            <DownloadIcon className="w-5 h-5" />
            <span className="text-sm font-medium">安装</span>
          </button>
        )}

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-white/50 transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <CollapseIcon className={`w-5 h-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
          {!isCollapsed && <span className="text-sm font-medium">收起侧边栏</span>}
        </button>
      </div>
    </aside>
  );
}

// Icon Components
function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );
}

function DiscoverIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}

function SpacesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    </svg>
  );
}

function FinanceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    </svg>
  );
}

function NotificationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  );
}

function UpgradeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}

function CollapseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
      />
    </svg>
  );
}
