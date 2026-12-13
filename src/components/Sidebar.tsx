/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import {
  Clover,
  ExternalLink,
  Film,
  Home,
  Menu,
  Music,
  Search,
  Star,
  Tv,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';

import { useSite } from './SiteProvider';

interface SidebarContextType {
  isCollapsed: boolean;
}

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: false,
});

export const useSidebar = () => useContext(SidebarContext);

const Logo = () => {
  const { siteName } = useSite();
  return (
    <Link
      href='/'
      className='flex items-center justify-start gap-2.5 h-16 px-3 select-none hover:opacity-90 transition-opacity duration-200 min-w-0'
    >
      <span className='w-8 h-8 rounded-full bg-gradient-to-br from-[#ffcf3a] to-[#f5b301] text-[#062036] flex items-center justify-center shadow-[0_3px_10px_rgba(255,207,58,0.35)] ring-2 ring-[#ffcf3a]/30 flex-shrink-0'>
        <Film className='w-4 h-4' />
      </span>
      <div className='min-w-0 flex flex-col leading-tight'>
        <span className='text-[15px] font-bold text-[#062036] dark:text-white tracking-tight truncate'>
          {siteName}
        </span>
        <span className='text-[10px] font-semibold tracking-wider text-[#0a5ca8] dark:text-[#78d5ff] uppercase'>
          HD VIDEO HUB
        </span>
      </div>
    </Link>
  );
};

interface SidebarProps {
  onToggle?: (collapsed: boolean) => void;
  activePath?: string;
}

declare global {
  interface Window {
    __sidebarCollapsed?: boolean;
  }
}

const Sidebar = ({ onToggle, activePath = '/' }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.__sidebarCollapsed === 'boolean'
    ) {
      return window.__sidebarCollapsed;
    }
    return false;
  });

  useLayoutEffect(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved !== null) {
      const val = JSON.parse(saved);
      setIsCollapsed(val);
      window.__sidebarCollapsed = val;
    }
  }, []);

  useLayoutEffect(() => {
    if (typeof document !== 'undefined') {
      if (isCollapsed) {
        document.documentElement.dataset.sidebarCollapsed = 'true';
      } else {
        delete document.documentElement.dataset.sidebarCollapsed;
      }
    }
  }, [isCollapsed]);

  const [active, setActive] = useState(activePath);

  useEffect(() => {
    if (activePath) {
      setActive(activePath);
    } else {
      const getCurrentFullPath = () => {
        const queryString = searchParams.toString();
        return queryString ? `${pathname}?${queryString}` : pathname;
      };
      setActive(getCurrentFullPath());
    }
  }, [activePath, pathname, searchParams]);

  const handleToggle = useCallback(() => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newState));
    if (typeof window !== 'undefined') {
      window.__sidebarCollapsed = newState;
    }
    onToggle?.(newState);
  }, [isCollapsed, onToggle]);

  const handleSearchClick = useCallback(() => {
    router.push('/search');
  }, [router]);

  const contextValue = {
    isCollapsed,
  };

  const [menuItems, setMenuItems] = useState([
    {
      icon: Film,
      label: '电影',
      href: '/douban?type=movie',
    },
    {
      icon: Tv,
      label: '剧集',
      href: '/douban?type=tv',
    },
    {
      icon: Clover,
      label: '综艺',
      href: '/douban?type=show',
    },
  ]);

  useEffect(() => {
    const runtimeConfig = (window as any).RUNTIME_CONFIG;
    if (runtimeConfig?.CUSTOM_CATEGORIES?.length > 0) {
      setMenuItems((prevItems) => [
        ...prevItems,
        {
          icon: Star,
          label: '自定义',
          href: '/douban?type=custom',
        },
      ]);
    }
  }, []);

  const navLinkClass = `group flex items-center rounded-md px-3 py-2 text-sm text-[#23374d] hover:bg-[#edf6ff] hover:text-[#0a5ca8] data-[active=true]:bg-[#e6f3ff] data-[active=true]:text-[#0a5ca8] data-[active=true]:ring-1 data-[active=true]:ring-[#a3d2f3] font-semibold transition-colors duration-200 min-h-[40px] dark:text-[#c9d8e6] dark:hover:bg-[#28b7ff]/10 dark:hover:text-[#78d5ff] dark:data-[active=true]:bg-[#28b7ff]/20 dark:data-[active=true]:text-[#78d5ff] dark:data-[active=true]:ring-[#28b7ff]/45 gap-3 ${
    isCollapsed ? 'justify-center px-0' : 'justify-start'
  }`;

  return (
    <SidebarContext.Provider value={contextValue}>
      <div className='hidden md:flex'>
        <aside
          data-sidebar
          className={`fixed top-9 left-0 h-[calc(100vh-2.25rem)] bg-white/95 backdrop-blur-md transition-all duration-300 border-r border-[#dbe5ee] z-10 shadow-sm dark:bg-[#08263f]/95 dark:border-[#78d5ff]/20 ${
            isCollapsed ? 'w-16' : 'w-64'
          }`}
        >
          <div className='flex h-full flex-col'>
            {/* 顶部 Logo 区域 */}
            <div className='relative h-16 border-b border-[#edf1f5] dark:border-[#78d5ff]/15 flex items-center'>
              <div
                className={`flex-1 min-w-0 pr-9 transition-opacity duration-200 ${
                  isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                {!isCollapsed && <Logo />}
              </div>
              <button
                onClick={handleToggle}
                aria-label='折叠/展开侧边栏'
                className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-md text-[#5a6c7f] hover:text-[#0a5ca8] hover:bg-[#e6f3ff] transition-colors duration-200 z-10 dark:text-[#9fb8cf] dark:hover:text-[#78d5ff] dark:hover:bg-[#28b7ff]/15 ${
                  isCollapsed ? 'left-1/2 -translate-x-1/2' : 'right-2'
                }`}
              >
                <Menu className='h-4 w-4' />
              </button>
            </div>

            {/* 首页和搜索导航 */}
            <nav className='px-2.5 mt-4 space-y-1'>
              <Link
                href='/'
                onClick={() => setActive('/')}
                data-active={active === '/'}
                className={navLinkClass}
              >
                <div className='w-4 h-4 flex items-center justify-center flex-shrink-0'>
                  <Home className='h-4 w-4' />
                </div>
                {!isCollapsed && (
                  <span className='whitespace-nowrap'>首页</span>
                )}
              </Link>
              <Link
                href='/search'
                onClick={(e) => {
                  e.preventDefault();
                  handleSearchClick();
                  setActive('/search');
                }}
                data-active={active === '/search'}
                className={navLinkClass}
              >
                <div className='w-4 h-4 flex items-center justify-center flex-shrink-0'>
                  <Search className='h-4 w-4' />
                </div>
                {!isCollapsed && (
                  <span className='whitespace-nowrap'>搜索</span>
                )}
              </Link>
            </nav>

            {/* 菜单项 */}
            <div className='flex-1 overflow-y-auto px-2.5 pt-3'>
              <div className='space-y-1'>
                {menuItems.map((item) => {
                  const typeMatch = item.href.match(/type=([^&]+)/)?.[1];
                  const decodedActive = decodeURIComponent(active);
                  const decodedItemHref = decodeURIComponent(item.href);

                  const isActive =
                    decodedActive === decodedItemHref ||
                    (decodedActive.startsWith('/douban') &&
                      decodedActive.includes(`type=${typeMatch}`));
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setActive(item.href)}
                      data-active={isActive}
                      className={navLinkClass}
                    >
                      <div className='w-4 h-4 flex items-center justify-center flex-shrink-0'>
                        <Icon className='h-4 w-4' />
                      </div>
                      {!isCollapsed && (
                        <span className='whitespace-nowrap'>{item.label}</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* 底部站点矩阵快捷链接 */}
            {!isCollapsed && (
              <div className='p-3 border-t border-[#edf1f5] dark:border-[#78d5ff]/15 space-y-1.5'>
                <a
                  href='https://music.cj-online.uk/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold text-[#0a5ca8] bg-[#f4f8fb] hover:bg-[#e6f3ff] border border-[#dbe5ee] transition-colors dark:bg-[#062036]/70 dark:text-[#78d5ff] dark:border-[#78d5ff]/20 dark:hover:bg-[#28b7ff]/15'
                >
                  <span className='inline-flex items-center gap-2'>
                    <Music className='w-3.5 h-3.5' />
                    <span>浮世青衫的音乐空间</span>
                  </span>
                  <ExternalLink className='w-3 h-3 opacity-70' />
                </a>
                <a
                  href='https://www.cj-online.uk/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold text-[#062036] bg-[#ffcf3a]/90 hover:bg-[#ffe27a] transition-colors'
                >
                  <span className='inline-flex items-center gap-2'>
                    <Home className='w-3.5 h-3.5' />
                    <span>返回主站 cj-online.uk</span>
                  </span>
                  <ExternalLink className='w-3 h-3 opacity-80' />
                </a>
              </div>
            )}
          </div>
        </aside>
        <div
          className={`transition-all duration-300 sidebar-offset ${
            isCollapsed ? 'w-16' : 'w-64'
          }`}
        ></div>
      </div>
    </SidebarContext.Provider>
  );
};

export default Sidebar;
