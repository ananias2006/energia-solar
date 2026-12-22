import { ArrowRight, Info, Zap } from 'lucide-react';
import { BILL_BRACKETS, COMPANY } from '../data/content';
import {
  buildSparklinePoints,
  buildWhatsAppUrl,
  calculateSolarSavings,
  formatBRL,
  getSparklineEndY,
} from '../utils/solarCalc';
import { RevealText } from './RevealText';

interface EconomySimulatorSectionProps {
  selectedBracketId: string;
  onSelectBracket: (id: string) => void;
  onProceedToForm: () => void;
}

const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

export function EconomySimulatorSection({
  selectedBracketId,
  onSelectBracket,
  onProceedToForm,
}: EconomySimulatorSectionProps) {
  const sim = calculateSolarSavings(selectedBracketId);
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - sim.savingsPercent / 100);
  const sparkPath = buildSparklinePoints(sim.savingsPercent);
  const sparkArea = `M0,72 ${sparkPath.replace(/^M/, 'L')} L240,72 Z`;
  const sparkEndY = getSparklineEndY(sim.savingsPercent);

  const studyWhatsAppUrl = buildWhatsAppUrl(
    `Olá! Simulei no site uma conta na faixa ${sim.bracket.label} (economia estimada de ${formatBRL(
      sim.monthlySavings
    )}/mês) e gostaria de um estudo técnico de energia solar com a ${COMPANY.legalName}.`
  );

  return (
    <section
      id="economia"
      className="relative overflow-x-clip -mt-[6vh] min-h-[100svh] flex items-center bg-transparent text-white pt-22 pb-20 sm:pt-24 sm:pb-24 px-6"
      style={{ zIndex: 11 }}
    >
      <div className="relative z-10 mx-auto max-w-[1240px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column: Value proposition + Bill range radio grid */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-sky-300">
              <Zap className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Energia Solar &amp; Eficiência · Simulador Interativo</span>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold tracking-tight text-white leading-[1.06] text-balance">
              <RevealText text="ECONOMIZE ATÉ 95%" />
              <br />
              <span className="text-sky-400">
                <RevealText text="NA SUA CONTA DE ENERGIA." delayBase={180} />
              </span>
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              Projetos de energia solar On-Grid e híbridos, aliados ao gerenciamento inteligente de consumo para residências, comércios e condomínios.
            </p>

            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300/90 mb-2.5">
                Selecione sua faixa de consumo mensal:
              </p>
              <div
                className="grid grid-cols-1 min-[390px]:grid-cols-2 gap-x-6 border-t border-white/15"
                role="radiogroup"
                aria-label="Selecione sua faixa atual de conta de energia"
              >
                {BILL_BRACKETS.map((bracket) => {
                  const isActive = bracket.id === sim.bracket.id;
                  return (
                    <button
                      key={bracket.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => onSelectBracket(bracket.id)}
                      className={`flex items-center justify-between border-b py-3 text-left text-xs sm:text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer ${
                        isActive
                          ? 'border-sky-400 text-sky-300'
                          : 'border-white/12 text-white/75 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      <span className="whitespace-nowrap">{bracket.label}</span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-all duration-200 ${
                          isActive
                            ? 'bg-sky-400 scale-125 shadow-[0_0_10px_#38BDF8]'
                            : 'bg-white/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/15 pt-5 space-y-2">
              <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                Transforme despesa elétrica mensal em autonomia e valorização patrimonial.
              </p>
              <p className="text-sm text-white/75 leading-relaxed max-w-lg">
                Atendemos clientes residenciais, comerciais e condomínios com soluções sob medida em geração solar, controle de carga e infraestrutura para mobilidade elétrica.
              </p>
            </div>
          </div>

          {/* Right column: Glass Interactive Simulator Card */}
          <div className="lg:col-span-6">
            <div
              role="region"
              aria-label="Simulador de economia na conta de energia"
              className="backdrop-blur-xl bg-[#07152D]/68 border border-sky-400/25 rounded-2xl p-5 sm:p-6 shadow-[0_32px_90px_rgba(0,0,0,0.48)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3">
                <div className="text-xs sm:text-sm font-semibold text-sky-300">
                  Economia estimada de até {sim.savingsPercent}%
                </div>
                <span className="font-mono text-[11px] text-white/60 tabular-nums whitespace-nowrap">
                  {sim.bracket.label}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-5">
                <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0" aria-hidden="true">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={strokeDashoffset}
                      style={{
                        transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                        filter: 'drop-shadow(rgba(56, 189, 248, 0.55) 0px 0px 6px)',
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold text-white tabular-nums">
                    {sim.savingsPercent}
                    <span className="text-xs text-sky-300 ml-0.5">%</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">
                    Sua conta mensal estimada
                  </span>
                  <strong className="mt-0.5 font-mono text-3xl sm:text-[2.2rem] font-bold text-white tabular-nums">
                    {formatBRL(sim.withSolarMonthly)}
                  </strong>
                  <span className="text-xs font-medium text-sky-300">com sistema solar otimizado</span>
                </div>
              </div>

              {/* Sun + Blue Photovoltaic Panel Strip */}
              <div
                className="mt-4 flex items-center justify-between gap-4 border-y border-white/10 py-2.5"
                aria-hidden="true"
              >
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 text-amber-300 hermes-sun-spin shrink-0">
                    <svg viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="10" fill="currentColor" />
                      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2" />
                      </g>
                    </svg>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="h-4.5 w-3.5 rounded-xs border border-sky-400/50 bg-gradient-to-b from-sky-400/80 to-[#0B5ED7] shadow-[0_0_8px_rgba(56,189,248,0.45)]"
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs font-medium text-sky-200/90 whitespace-nowrap">
                  Módulos gerando energia
                </span>
              </div>

              {/* 6-month Reduction Sparkline */}
              <div className="mt-4">
                <div className="flex justify-between text-[11px] font-mono text-white/55 mb-1">
                  <span>Jan</span>
                  <span>Fev</span>
                  <span>Mar</span>
                  <span>Abr</span>
                  <span>Mai</span>
                  <span className="text-sky-300 font-semibold">Jun</span>
                </div>
                <svg
                  className="w-full h-14 overflow-visible"
                  viewBox="0 0 240 72"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="hermesSparkGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#F87171" />
                      <stop offset="50%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                    <linearGradient id="hermesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <g opacity="0.14">
                    <line x1="0" y1="18" x2="240" y2="18" stroke="#fff" strokeWidth="0.6" />
                    <line x1="0" y1="36" x2="240" y2="36" stroke="#fff" strokeWidth="0.6" />
                    <line x1="0" y1="54" x2="240" y2="54" stroke="#fff" strokeWidth="0.6" />
                  </g>
                  <path d={sparkArea} fill="url(#hermesAreaGrad)" />
                  <path
                    d={sparkPath}
                    fill="none"
                    stroke="url(#hermesSparkGrad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="240"
                    cy={sparkEndY}
                    r="4.5"
                    fill="#38BDF8"
                    stroke="#040A16"
                    strokeWidth="1.5"
                    style={{ filter: 'drop-shadow(rgb(56, 189, 248) 0px 0px 6px)' }}
                  />
                </svg>
              </div>

              {/* Comparison Bars */}
              <div className="mt-4 space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-white/70">Sem solar</span>
                    <strong className="font-mono text-sm font-semibold text-white tabular-nums">
                      {formatBRL(sim.currentMonthly)}
                    </strong>
                  </div>
                  <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-red-500/80 via-amber-400/80 to-red-400/80" />
                    <div className="hermes-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-sky-300 font-medium">Com solar</span>
                    <strong className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                      {formatBRL(sim.withSolarMonthly)}
                    </strong>
                  </div>
                  <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0B5ED7] to-[#38BDF8] transition-all duration-500 shadow-[0_0_12px_rgba(56,189,248,0.5)]"
                      style={{ width: `${sim.withSolarBarWidthPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Select synced with radio buttons */}
              <label className="mt-4 block">
                <span className="block text-xs font-medium text-white/70 mb-1">
                  Simule com o valor da sua conta
                </span>
                <select
                  aria-label="Valor atual da conta de luz"
                  value={sim.bracket.id}
                  onChange={(e) => onSelectBracket(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#040B1A]/90 px-4 py-2 text-base sm:text-sm font-medium text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30 cursor-pointer"
                >
                  {BILL_BRACKETS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>

              {/* Savings KPI summary */}
              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/12 pt-3">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-sky-200/80">
                    Economia mensal
                  </span>
                  <strong className="mt-0.5 block font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                    {formatBRL(sim.monthlySavings)}
                  </strong>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-sky-200/80">
                    Projeção anual
                  </span>
                  <strong className="mt-0.5 block font-mono text-xl sm:text-2xl font-bold text-sky-300 tabular-nums">
                    {formatBRL(sim.annualSavings)}
                  </strong>
                </div>
              </div>

              {/* Simulator Actions */}
              <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onProceedToForm}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] px-5 py-3.5 text-xs sm:text-sm font-bold tracking-wide text-white text-center transition-colors hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  <span>QUERO DESCOBRIR MINHA ECONOMIA</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={studyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-4 py-3.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
                >
                  Solicitar estudo
                </a>
              </div>

              <div className="mt-5 flex items-start gap-2 text-[11px] text-white/55 leading-relaxed">
                <Info className="h-3.5 w-3.5 shrink-0 text-sky-400 mt-0.5" aria-hidden="true" />
                <p>
                  Premissas ilustrativas: simulação estimada sobre o ponto médio da faixa escolhida considerando custo mínimo de disponibilidade da rede. O dimensionamento final é realizado pela equipe técnica da {COMPANY.legalName}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
