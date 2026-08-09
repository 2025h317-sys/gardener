import { useState } from 'react';
import { SparkleMark, CheckIcon, ArrowRightIcon } from '@/components/Icons';
import { allDisciplines, socialTopics } from '@/data';
import type { Profile } from '@/types';

type OnboardingProps = {
  onComplete: (profile: Profile) => void;
};

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('이경영');
  const [grade, setGrade] = useState('고2');
  const [discipline, setDiscipline] = useState<string>('경영·경제');
  const [topics, setTopics] = useState<string[]>(['기후변화']);

  const toggleTopic = (t: string) =>
    setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t].slice(-3)));

  const finish = () => {
    onComplete({
      name: name || '이경영',
      grade: grade || '고2',
      mainDiscipline: discipline,
      topics: topics.length ? topics : ['기후변화'],
      initial: (name || '이').slice(-1),
    });
  };

  return (
    <main className="galaxy-grid relative min-h-screen overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-teal-200/15" style={{ animation: 'orbit 30s linear infinite' }} />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full border border-cyan-200/10" style={{ animation: 'orbit 22s linear infinite reverse' }} />

      <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12">
        <div className="flex items-center gap-3">
          <div className="text-teal">
            <SparkleMark className="h-10 w-10" />
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-teal-200">CAMPUS LAB</p>
            <h1 className="text-2xl font-black tracking-tight">Think-Tank</h1>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition ${
                i <= step ? 'bg-teal' : 'bg-white/15'
              }`}
            />
          ))}
        </div>

        <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur sm:p-9">
          {step === 0 && (
            <div className="rise-in">
              <p className="text-xs font-bold tracking-[0.2em] text-teal-soft">STEP 01 · 프로필</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                당신의 진로 여정을
                <br />
                시작해 볼까요?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                싱크탱크는 당신의 진로 70%를 안전기지로 삼고, 30%의 낯선 시선을 더해 탐구를 확장합니다.
                먼저 기본 프로필을 알려주세요.
              </p>

              <div className="mt-7 space-y-4">
                <div>
                  <label className="text-xs font-bold text-teal-200">이름</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="이름을 입력하세요"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-teal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-teal-200">학년</label>
                  <div className="mt-2 flex gap-2">
                    {['고1', '고2', '고3'].map((g) => (
                      <button
                        key={g}
                        onClick={() => setGrade(g)}
                        className={`flex-1 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                          grade === g
                            ? 'border-teal bg-teal text-teal-ink'
                            : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(1)}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-teal py-3.5 text-sm font-black text-teal-ink transition hover:bg-teal-soft"
              >
                다음 <ArrowRightIcon />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="rise-in">
              <p className="text-xs font-bold tracking-[0.2em] text-teal-soft">STEP 02 · 메인 진로 (70%)</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                가장 깊이 있는 학문을
                <br />
                하나 골라주세요.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                이 학문이 당신의 안정적인 탐색 기지(70%)가 됩니다. 이 위에 30%의 의외성이 더해집니다.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {allDisciplines.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDiscipline(d)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      discipline === d
                        ? 'border-teal bg-teal text-teal-ink'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {d}
                    {discipline === d && <CheckIcon className="h-4 w-4" />}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setStep(0)}
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-slate-200 transition hover:bg-white/10"
                >
                  이전
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal py-3.5 text-sm font-black text-teal-ink transition hover:bg-teal-soft"
                >
                  다음 <ArrowRightIcon />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="rise-in">
              <p className="text-xs font-bold tracking-[0.2em] text-teal-soft">STEP 03 · 관심 주제</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                마음에 닿는 사회적
                <br />
                주제를 골라주세요.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                최대 3개까지 선택할 수 있어요. 이 주제를 중심으로 이종 학문과의 연결이 추천됩니다.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {socialTopics.map((t) => {
                  const on = topics.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => toggleTopic(t)}
                      className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${
                        on
                          ? 'border-amber bg-amber text-[#5b3e14]'
                          : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {on && <span className="mr-1">✓</span>}
                      {t}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-slate-200 transition hover:bg-white/10"
                >
                  이전
                </button>
                <button
                  onClick={finish}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber py-3.5 text-sm font-black text-[#5b3e14] transition hover:brightness-105"
                >
                  싱크탱크 시작하기 <ArrowRightIcon />
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          데모 프로토타입 · 입력 데이터는 서버에 저장되지 않습니다
        </p>
      </div>
    </main>
  );
}
