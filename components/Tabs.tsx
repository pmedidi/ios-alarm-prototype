/**
 * Tab navigation component
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

interface Tab {
  label: string;
  href: string;
}

const tabs: Tab[] = [
  { label: 'Baseline', href: '/baseline' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Smart', href: '/smart' },
  { label: 'Hybrid', href: '/hybrid' },
];

export function Tabs() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1.5 p-1.5 bg-gray-100/80 dark:bg-gray-800/80 rounded-2xl overflow-x-auto backdrop-blur-sm"
      role="tablist"
      aria-label="Alarm variants"
    >
      {tabs.map((tab) => {
        const isActive = pathname === tab.href || (pathname === '/' && tab.href === '/baseline');

        return (
          <Link
            key={tab.href}
            href={tab.href}
            role="tab"
            aria-selected={isActive}
            className={clsx(
              'flex-1 min-w-fit px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 whitespace-nowrap text-center active:scale-95',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              isActive
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-md shadow-gray-200/50 dark:shadow-gray-900/50'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/50 dark:hover:bg-gray-700/50'
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
