import { BackButton } from './BackButton';
import MobileBottomNav from './MobileBottomNav';
import MobileHeader from './MobileHeader';
import Sidebar from './Sidebar';
import { ThemeToggle } from './ThemeToggle';
import { UserMenu } from './UserMenu';

interface PageLayoutProps {
  children: React.ReactNode;
  activePath?: string;
}

const PageLayout = ({ children, activePath = '/' }: PageLayoutProps) => {
  return (
    <div className='w-full min-h-screen flex flex-col'>
      {/* 桌面端顶部深海蓝品牌通栏（与 cj-online.uk 及 music.cj-online.uk 完全统一） */}
      <div className='hidden md:flex fixed top-0 left-0 right-0 h-9 bg-[#07365f] border-b border-[#78d5ff]/25 text-white z-[120] items-center justify-between px-5 text-xs shadow-sm'>
        <div className='flex items-center gap-2 text-[#e5f6ff] font-medium truncate'>
          <span className='w-2 h-2 rounded-full bg-[#ffcf3a] shadow-[0_0_0_3px_rgba(255,207,58,0.24)] flex-shrink-0' />
          <span>浮世青衫 · 影视空间与个人技术笔记矩阵</span>
        </div>
        <div className='flex items-center gap-2.5 flex-shrink-0'>
          <a
            href='https://music.cj-online.uk/'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-[#78d5ff]/35 bg-[#0a5ca8]/35 text-[#dff7ff] font-semibold hover:bg-[#28b7ff] hover:border-[#28b7ff] hover:text-[#062036] transition-colors'
          >
            <span>音乐空间</span>
            <span aria-hidden='true'>↗</span>
          </a>
          <a
            href='https://www.cj-online.uk/'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-[#ffcf3a]/55 bg-[#ffcf3a]/15 text-[#ffcf3a] font-semibold hover:bg-[#ffcf3a] hover:border-[#ffcf3a] hover:text-[#062036] transition-colors'
          >
            <span>访问主站 cj-online.uk</span>
            <span aria-hidden='true'>↗</span>
          </a>
        </div>
      </div>

      {/* 移动端头部 */}
      <MobileHeader showBackButton={['/play'].includes(activePath)} />

      {/* 主要布局容器 */}
      <div className='flex md:grid md:grid-cols-[auto_1fr] w-full flex-1 md:pt-9'>
        {/* 侧边栏 - 桌面端显示，移动端隐藏 */}
        <div className='hidden md:block'>
          <Sidebar activePath={activePath} />
        </div>

        {/* 主内容区域 */}
        <div className='relative min-w-0 flex-1 transition-all duration-300'>
          {/* 桌面端左上角返回按钮 */}
          {['/play'].includes(activePath) && (
            <div className='absolute top-3 left-2 z-20 hidden md:flex'>
              <BackButton />
            </div>
          )}

          {/* 桌面端顶部按钮 */}
          <div className='absolute top-3 right-5 z-20 hidden md:flex items-center gap-2'>
            <ThemeToggle />
            <UserMenu />
          </div>

          {/* 主内容 */}
          <main
            className='flex-1 md:min-h-0 mb-14 md:mb-0'
            style={{
              paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom))',
            }}
          >
            {children}
          </main>
        </div>
      </div>

      {/* 移动端底部导航 */}
      <div className='md:hidden'>
        <MobileBottomNav activePath={activePath} />
      </div>
    </div>
  );
};

export default PageLayout;
