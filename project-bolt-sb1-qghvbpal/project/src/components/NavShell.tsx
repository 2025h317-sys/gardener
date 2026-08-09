import { useEffect, useState } from 'react';
import { SparkleMark, NavIcon } from '@/components/Icons';
import type { PageId } from '@/types';

type NavShellProps = {
  active: PageId;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
  profileInitial?: string;
  profileName?: string;
  mileage?: number;
};

const navItems: { id: PageId; label: string; icon: string }[] = [
  { id: 'home', label: '홈', icon: 'home' },
  { id: 'map', label: '학술 은하수 지도', icon: 'map' },
  { id: 'team', label: '내 융합 팀', icon: 'team' },
  { id: 'plan', label: '탐구 계획서', icon: 'plan' },
  { id: 'mileage', label: '학업 마일리지', icon: 'fund' },
];

export function NavShell({
  active,
  onNavigate,
  children,
  profileInitial = '경',
  profileName = '이경영',
  mileage = 0,
}: NavShellProps) {
  const [mobileKey, setMobileKey] = useState(0);
  useEffect(() => {
    setMobileKey((k) => k + 1);
  }, [active]);

  return (
    <main className="min-h-screen bg-mist text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[228px] shrink-0 flex-col bg-deep p-5 text-slate-100 lg:flex">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 px-2 pt-2 text-left"
          >
            <div className="text-teal">
              <SparkleMark className="h-9 w-9" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-teal-200">CAMPUS LAB</p>
              <h1 className="text-xl font-black tracking-tight">Think-Tank</h1>
            </div>
          </button>

          <nav className="mt-12 space-y-2" aria-label="주요 메뉴">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                  active === item.id
                    ? 'bg-teal-300 text-teal-ink'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <NavIcon kind={item.icon} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-bold text-teal-200">이번 주 탐색 리워드</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[65%] rounded-full bg-amber" />
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-300">
              이종 학문 프로젝트 1개를 더 탐색하면{' '}
              <strong className="text-amber">+30 마일리지</strong>
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-20 lg:pb-0">
          <header className="sticky top-0 z-30 flex min-h-[74px] items-center justify-between border-b border-slate-200/80 bg-white/80 px-5 backdrop-blur sm:px-8">
            <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-left">
              <div className="text-teal lg:hidden">
                <SparkleMark className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-teal-700">
                  GOOD AFTERNOON, {profileName}
                </p>
                <p className="mt-0.5 hidden text-sm text-slate-500 sm:block">
                  오늘은 당신의 관점을 넓힐 주제를 만나보세요.
                </p>
              </div>
            </button>
            <div className="flex items-center gap-3">
              <div className="hidden rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 sm:block">
                마일리지 {mileage}M
              </div>
              <button
                aria-label="알림"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
              >
                <NavIcon kind="bell" />
              </button>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-amber-soft text-sm font-black text-[#5c3c16]">
                {profileInitial}
              </div>
            </div>
          </header>

          <div key={mobileKey} className="rise-in p-5 sm:p-8 xl:p-10">
            {children}
          </div>
        </div>
      </div>

      <nav
        className="fixed bottom-0 left-0 right-0 z-20 flex border-t border-slate-200 bg-white/95 p-2 backdrop-blur lg:hidden"
        aria-label="모바일 메뉴"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-[10px] font-bold ${
              active === item.id ? 'text-teal-700' : 'text-slate-500'
            }`}
          >
            <NavIcon kind={item.icon} className="h-5 w-5" />
            {item.label.split(' ')[0]}
          </button>
        ))}
      </nav>
    </main>
  );
}
