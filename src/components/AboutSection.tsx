import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY, COMPANY_PILLARS } from '../data/content';
import { buildWhatsAppUrl } from '../utils/solarCalc';
import { RevealText } from './RevealText';

export function AboutSection() {
  const contactUrl = buildWhatsAppUrl(
    `Olá! Gostaria de conhecer melhor as soluções em energia solar, eficiência energética e carregamento de veículos elétricos da ${COMPANY.legalName}.`
  );

  return (
    <section
      id="quem-somos"
      className="relative overflow-x-clip bg-[#FFFFFF] text-[#0A1120] border-t border-slate-200/80"
      style={{ zIndex: 14 }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Visual */}
        <figure className="relative lg:col-span-6 min-h-[72svh] lg:min-h-[100svh] w-full overflow-hidden bg-[#061229]">
          <img
            src={COMPANY.aboutPortraitUrl}
            alt="Retrato profissional de Hermes do Prado Nogueira"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A16]/90 via-[#040A16]/25 to-transparent"
          />

          <figcaption className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:p-14 text-white">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/25 pb-4">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Hermes do Prado Nogueira
                </p>
                <p className="text-xs sm:text-sm font-semibold text-sky-300 mt-0.5">
                  Prestação de Serviços · Soluções Elétricas e Energia Solar
                </p>
              </div>
              <span className="font-mono text-xs text-white/85 tabular-nums">
                {COMPANY.phoneDisplay}
              </span>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm text-white/90">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>Energia Solar, Estudos de Demanda e SAVE</span>
              </div>
              <a
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-sky-200 transition-colors"
              >
                <Phone className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </figcaption>
        </figure>

        {/* Right Institutional Copy */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-20 sm:py-28">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0B5ED7] mb-4">
              Quem Somos · Credibilidade e Tecnologia
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-bold tracking-tight text-[#0A1120] leading-[1.06] text-balance">
              <RevealText text="INFRAESTRUTURA ELÉTRICA PARA O FUTURO." />
            </h2>
            <p className="mt-7 text-base sm:text-[17px] text-[#1E293B] leading-[1.72]">
              A <strong className="font-bold text-[#0A1120]">{COMPANY.legalName}</strong> atua com foco em soluções elétricas modernas, combinando projetos de energia solar On-Grid e híbridos, gerenciamento inteligente de consumo, estudos de demanda com laudos técnicos e implantação de Sistemas de Abastecimento de Veículos Elétricos (SAVE).
            </p>

            <div className="mt-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A1120] tracking-tight mb-5">
                Por que escolher a nossa empresa?
              </h3>
              <ul className="divide-y divide-slate-900/12 border-t border-b border-slate-900/12">
                {COMPANY_PILLARS.map((pillar) => (
                  <li key={pillar.index} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-[#0B5ED7] pt-1 tabular-nums">
                      {pillar.index}
                    </span>
                    <div className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                      <strong className="font-bold text-[#0A1120] block sm:inline sm:mr-1.5">
                        {pillar.title}
                      </strong>
                      <span>{pillar.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-base text-[#1E293B] leading-relaxed font-medium">
              Atendimento profissional para residências, comércios e condomínios que buscam economia, segurança técnica e inovação energética.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0B5ED7] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#084298] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5ED7] whitespace-nowrap shrink-0"
              >
                <span>Falar no WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="font-display text-xs font-bold tracking-wider text-[#0B5ED7] uppercase">
                {COMPANY.shortName} · Energia &amp; Eficiência
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
