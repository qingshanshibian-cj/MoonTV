/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import { Film } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

import { CURRENT_VERSION } from '@/lib/version';

import { useSite } from '@/components/SiteProvider';
import { ThemeToggle } from '@/components/ThemeToggle';

// 版本与主站链接组件
function VersionDisplay() {
  return (
    <a
      href='https://www.cj-online.uk/'
      target='_blank'
      rel='noopener noreferrer'
      className='absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 text-xs text-[#5a6c7f] hover:text-[#0a5ca8] dark:text-[#9fb8cf] dark:hover:text-[#78d5ff] transition-colors'
    >
      <span>浮世青衫主站 cj-online.uk</span>
      <span className='opacity-50'>·</span>
      <span className='font-mono'>v{CURRENT_VERSION}</span>
    </a>
  );
}

function LoginPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [shouldAskUsername, setShouldAskUsername] = useState(false);
  const [enableRegister, setEnableRegister] = useState(false);
  const { siteName } = useSite();

  // 在客户端挂载后设置配置
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storageType = (window as any).RUNTIME_CONFIG?.STORAGE_TYPE;
      setShouldAskUsername(storageType && storageType !== 'localstorage');
      setEnableRegister(
        Boolean((window as any).RUNTIME_CONFIG?.ENABLE_REGISTER)
      );
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!password || (shouldAskUsername && !username)) return;

    try {
      setLoading(true);
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          ...(shouldAskUsername ? { username } : {}),
        }),
      });

      if (res.ok) {
        const redirect = searchParams.get('redirect') || '/';
        router.replace(redirect);
      } else if (res.status === 401) {
        setError('密码错误');
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? '服务器错误');
      }
    } catch (error) {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  // 处理注册逻辑
  const handleRegister = async () => {
    setError(null);
    if (!password || !username) return;

    try {
      setLoading(true);
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const redirect = searchParams.get('redirect') || '/';
        router.replace(redirect);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? '服务器错误');
      }
    } catch (error) {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative min-h-screen flex items-center justify-center px-4 pt-10 overflow-hidden'>
      {/* 顶部深海蓝品牌通栏 */}
      <div className='fixed top-0 left-0 right-0 h-9 bg-[#07365f] border-b border-[#78d5ff]/25 text-white z-30 flex items-center justify-between px-4 sm:px-6 text-xs'>
        <div className='flex items-center gap-2 text-[#e5f6ff] font-medium truncate'>
          <span className='w-2 h-2 rounded-full bg-[#ffcf3a] flex-shrink-0' />
          <span>浮世青衫 · 影视空间访问验证</span>
        </div>
        <a
          href='https://www.cj-online.uk/'
          target='_blank'
          rel='noopener noreferrer'
          className='text-[#ffcf3a] hover:underline font-semibold whitespace-nowrap'
        >
          主站 cj-online.uk ↗
        </a>
      </div>

      <div className='absolute top-12 right-4 z-20'>
        <ThemeToggle />
      </div>
      <div className='relative z-10 w-full max-w-md rounded-xl bg-white/95 dark:bg-[#08263f]/95 backdrop-blur-md shadow-2xl p-8 sm:p-10 border border-[#dbe5ee] border-t-4 border-t-[#0a5ca8] dark:border-[#78d5ff]/25 dark:border-t-[#28b7ff]'>
        <div className='flex flex-col items-center mb-8'>
          <span className='w-12 h-12 rounded-full bg-gradient-to-br from-[#ffcf3a] to-[#f5b301] text-[#062036] flex items-center justify-center shadow-[0_4px_14px_rgba(255,207,58,0.4)] ring-4 ring-[#ffcf3a]/25 mb-3'>
            <Film className='w-6 h-6' />
          </span>
          <h1 className='text-[#062036] dark:text-white tracking-tight text-center text-2xl font-extrabold'>
            {siteName}
          </h1>
          <span className='mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#dff7ff] text-[#062036] border border-[#28b7ff] dark:bg-[#28b7ff]/15 dark:text-[#78d5ff] dark:border-[#78d5ff]/40'>
            CJ-ONLINE · 私人影视库
          </span>
        </div>
        <form onSubmit={handleSubmit} className='space-y-6'>
          {shouldAskUsername && (
            <div>
              <label htmlFor='username' className='sr-only'>
                用户名
              </label>
              <input
                id='username'
                type='text'
                autoComplete='username'
                className='block w-full rounded-lg border border-[#cddbe8] py-3 px-4 text-[#14212f] dark:text-white shadow-sm placeholder:text-[#7b8da0] dark:placeholder:text-[#9fb8cf] focus:border-[#0a5ca8] focus:ring-2 focus:ring-[#0a5ca8]/25 dark:focus:border-[#28b7ff] dark:focus:ring-[#28b7ff]/25 focus:outline-none sm:text-base bg-[#f7fafc] dark:bg-[#062036]/80 dark:border-[#78d5ff]/25'
                placeholder='输入用户名'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          )}

          <div>
            <label htmlFor='password' className='sr-only'>
              密码
            </label>
            <input
              id='password'
              type='password'
              autoComplete='current-password'
              className='block w-full rounded-lg border border-[#cddbe8] py-3 px-4 text-[#14212f] dark:text-white shadow-sm placeholder:text-[#7b8da0] dark:placeholder:text-[#9fb8cf] focus:border-[#0a5ca8] focus:ring-2 focus:ring-[#0a5ca8]/25 dark:focus:border-[#28b7ff] dark:focus:ring-[#28b7ff]/25 focus:outline-none sm:text-base bg-[#f7fafc] dark:bg-[#062036]/80 dark:border-[#78d5ff]/25'
              placeholder='输入访问密码'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className='text-sm text-red-600 dark:text-red-400'>{error}</p>
          )}

          {/* 登录 / 注册按钮 */}
          {shouldAskUsername && enableRegister ? (
            <div className='flex gap-3'>
              <button
                type='button'
                onClick={handleRegister}
                disabled={!password || !username || loading}
                className='flex-1 inline-flex justify-center rounded-lg bg-[#0a5ca8] py-3 text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-[#07365f] disabled:cursor-not-allowed disabled:opacity-50'
              >
                {loading ? '注册中...' : '注册'}
              </button>
              <button
                type='submit'
                disabled={
                  !password || loading || (shouldAskUsername && !username)
                }
                className='flex-1 inline-flex justify-center rounded-lg bg-[#ffcf3a] py-3 text-base font-extrabold text-[#062036] shadow-md transition-all duration-200 hover:bg-[#ffe27a] disabled:cursor-not-allowed disabled:opacity-50'
              >
                {loading ? '登录中...' : '登录'}
              </button>
            </div>
          ) : (
            <button
              type='submit'
              disabled={
                !password || loading || (shouldAskUsername && !username)
              }
              className='inline-flex w-full justify-center rounded-lg bg-[#ffcf3a] py-3 text-base font-extrabold text-[#062036] shadow-lg ring-4 ring-[#ffcf3a]/25 transition-all duration-200 hover:bg-[#ffe27a] disabled:cursor-not-allowed disabled:opacity-50'
            >
              {loading ? '登录中...' : '进入影视空间'}
            </button>
          )}
        </form>
      </div>

      {/* 版本信息显示 */}
      <VersionDisplay />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginPageClient />
    </Suspense>
  );
}
