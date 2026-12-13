'use client';

import { Home } from 'lucide-react';
import Link from 'next/link';

import { BackButton } from './BackButton';
import { useSite } from './SiteProvider';
import { ThemeToggle } from './ThemeToggle';
import { UserMenu } from './UserMenu';

interface MobileHeaderProps {
  showBackButton?: boolean;
}

const MobileHeader = ({ showBackButton = false }: MobileHeaderProps) => {
  const { siteName } = useSite();
  return (
    <header className='md:hidden sticky top-0 z-40 w-full bg-[#07365f] border-b border-[#78d5ff]/25 shadow-sm text-white'>
      <div className='h-12 flex items-center justify-between px-3'>
        {/* 左侧：返回按钮或主站链接 */}
        <div className='flex items-center gap-1.5 z-10'>
          {showBackButton ? (
            <BackButton />
          ) : (
            <a
              href='https://www.cj-online.uk/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='返回主站 cj-online.uk'
              title='返回主站 cj-online.uk'
              className='w-8 h-8 rounded-md flex items-center justify-center bg-[#ffcf3a]/15 border border-[#ffcf3a]/45 text-[#ffcf3a] hover:bg-[#ffcf3a] hover:text-[#062036] transition-colors'
            >
              <Home className='w-4 h-4' />
            </a>
          )}
        </div>

        {/* 右侧按钮 */}
        <div className='flex items-center gap-1.5 z-10 [&_button]:text-white [&_button]:hover:bg-white/15'>
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>

      {/* 中间：品牌标题 */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[calc(100%-150px)]'>
        <Link
          href='/'
          className='block text-base font-bold text-white tracking-wide truncate hover:text-[#ffcf3a] transition-colors'
        >
          {siteName}
        </Link>
      </div>
    </header>
  );
};

export default MobileHeader;
