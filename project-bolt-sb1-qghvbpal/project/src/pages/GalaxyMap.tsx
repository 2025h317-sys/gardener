import { useState } from 'react';
import { projects } from '@/data';
import { ArrowRightIcon } from '@/components/Icons';
import type { PageId } from '@/types';

type GalaxyMapProps = {
  onNavigate: (p: PageId, projectId?: number) => void;
};

type Node = {
  id: string;
  x: number;
  y: number;
  name: string;
  size: number;
  color: string;
  textColor: string;
  topic: string;
};

const nodes: Node[] = [
  { id: 'biz', x: 120, y: 240, name: '경영', size: 56, color: '#75e4d2', textColor: '#113649', topic: '기후변화' },
  { id: 'ai', x: 400, y: 180, name: 'AI공학', size: 64, color: '#a7c7ff', textColor: '#173f78', topic: 'AI 윤리' },
  { id: 'design', x: 600, y: 110, name: '시각디자인', size: 52, color: '#f4c26b', textColor: '#5b3e14', topic: '기후변화' },
  { id: 'env', x: 580, y: 290, name: '환경공학', size: 52, color: '#93e6a9', textColor: '#155531', topic: '기후변화' },
  { id: 'edu', x: 250, y: 330, name: '교육', size: 48, color: '#f0b986', textColor: '#5b3e14', topic: '교육 격차' },
  { id: 'social', x: 470, y: 360, name: '사회학', size: 46, color: '#c4b5fd', textColor: '#3b1d6e', topic: 'AI 윤리' },
  { id: 'law', x: 680, y: 220, name: '법학', size: 44, color: '#fda4af', textColor: '#7f1d1d', topic: 'AI 윤리' },
  { id: 'arch', x: 150, y: 110, name: '건축', size: 46, color: '#a8e6cf', textColor: '#155531', topic: '교육 격차' },
];

const links: [string, string, number][] = [
  ['biz', 'ai', 85],
  ['biz', 'design', 92],
  ['biz', 'env', 88],
  ['ai', 'law', 80],
  ['ai', 'social', 75],
  ['design', 'env', 70],
  ['edu', 'arch', 78],
  ['edu', 'biz', 65],
  ['env', 'social', 72],
];

export function GalaxyMap({ onNavigate }: GalaxyMapProps) {
  const [active, setActive] = useState<string | null>(null);
  const [nudge, setNudge] = useState<string | null>('biz');

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const activeNode = active ? nodeMap[active] : null;
  const connectedLinks = active
    ? links.filter(([a, b]) => a === active || b === active)
    : links;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-teal-700">EXPLORE</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">학술 은하수 지도</h1>
          <p className="mt-1 max-w-xl text-sm text-slate-500">
            점은 학문, 선은 융합 시너지입니다. 노드를 눌러 이종 학문과의 연결을 살펴보세요.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal" />
          높은 시너지
          <span className="ml-3 inline-block h-2.5 w-2.5 rounded-full bg-amber" />
          30% 새로움
        </div>
      </div>

      <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
        <div className="galaxy-grid relative h-[440px] w-full overflow-hidden sm:h-[560px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 800 440"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {connectedLinks.map(([a, b, syn], i) => {
              const na = nodeMap[a];
              const nb = nodeMap[b];
              const isActive = active && (a === active || b === active);
              return (
                <g key={i}>
                  <path
                    d={`M${na.x} ${na.y} Q ${(na.x + nb.x) / 2} ${Math.min(na.y, nb.y) - 40} ${nb.x} ${nb.y}`}
                    fill="none"
                    stroke={isActive ? 'rgba(117,228,210,.85)' : 'rgba(147,197,253,.3)'}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    strokeDasharray={isActive ? '0' : '6 8'}
                  />
                  {isActive && (
                    <text
                      x={(na.x + nb.x) / 2}
                      y={Math.min(na.y, nb.y) - 30}
                      fill="#82ead9"
                      fontSize="13"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {syn}% 시너지
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {nodes.map((node) => (
            <button
              key={node.id}
              onClick={() => {
                setActive(node.id);
                setNudge(node.id);
              }}
              style={{
                left: `${(node.x / 800) * 100}%`,
                top: `${(node.y / 440) * 100}%`,
                width: node.size,
                height: node.size,
                backgroundColor: node.color,
                color: node.textColor,
              }}
              className={`star-pulse absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white/25 text-center text-[11px] font-black leading-tight shadow-[0_0_0_8px_rgba(255,255,255,.06)] transition hover:scale-110 ${
                active === node.id ? 'ring-4 ring-teal-300/60' : ''
              }`}
            >
              {node.name}
            </button>
          ))}

          {nudge && activeNode && (
            <div className="absolute bottom-5 left-5 right-5 max-w-sm rounded-2xl border border-teal-200/40 bg-slate-950/70 p-4 text-white backdrop-blur-md sm:left-auto sm:right-5 sm:w-80">
              <p className="text-[10px] font-bold tracking-[0.18em] text-teal-soft">NAVIGATION NUDGE</p>
              <p className="mt-2 text-sm font-bold leading-6">
                ‘{activeNode.name}’ 관점에서 ‘{activeNode.topic}’를 다르게 보면?
              </p>
              <p className="mt-1.5 text-xs leading-5 text-slate-300">
                지금 {activeNode.name} 팀이 올린 프로젝트와 85% 융합 시너지가 예상돼요. 낯선 관점이 탐구의 답을
                바꿀 수 있어요.
              </p>
              <button
                onClick={() => {
                  const matched = projects.find((p) => p.disciplines.some((d) => d.includes(activeNode.name)));
                  onNavigate('detail', matched ? matched.id : 1);
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-teal py-2.5 text-xs font-black text-teal-ink transition hover:bg-teal-soft"
              >
                해당 프로젝트 보기 <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="absolute right-5 top-5 rounded-xl border border-white/15 bg-slate-950/35 px-3 py-2 text-xs text-slate-100 backdrop-blur">
            {active ? `${activeNode?.name} · ${connectedLinks.length}개 연결` : '노드를 선택해 보세요'}
          </div>
        </div>
      </section>

      <section>
        <p className="text-xs font-bold tracking-[0.16em] text-teal-700">PROJECTS ON MAP</p>
        <h2 className="mt-1 text-xl font-black tracking-tight">은하수 위의 탐구 프로젝트</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="rise-in rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                  {p.topic}
                </span>
                <span className="text-sm font-black text-teal-700">{p.synergy}%</span>
              </div>
              <h3 className="mt-4 text-base font-black leading-6 text-slate-900">{p.title}</h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.disciplines.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-500"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onNavigate('detail', p.id)}
                className="mt-5 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
              >
                자세히 보기
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
