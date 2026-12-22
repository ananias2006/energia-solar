import { ArrowRight, ArrowUp, MessageSquare, Phone } from 'lucide-react';
import { COMPANY } from '../data/content';
import { buildWhatsAppUrl } from '../utils/solarCalc';
import { BrandLogo } from './BrandLogo';
import { RevealText } from './RevealText';

interface FinalCtaAndFooterProps {
  onSimulateClick: () => void;
  onOpenPrivacy: () => void;
}

export function FinalCtaAndFooter({
  onSimulateClick,
  onOpenPrivacy,
}: FinalCtaAndFooterProps) {
  const defaultWhatsAppUrl = buildWhatsAppUrl(
    `Olá! Gostaria de solicitar um orçamento com a ${COMPANY.legalName}.`
  );
  const solarWhatsAppUrl = buildWhatsAppUrl(
    `Olá! Tenho interesse em um projeto de Energia Solar (On-Grid ou Híbrido) com a ${COMPANY.legalName}.`
  );
  const evWhatsAppUrl = buildWhatsAppUrl(
    `Olá! Gostaria de um orçamento para Carregamento de Veículos Elétricos (SAVE) com a ${COMPANY.legalName}.`
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Closing Call To Action */}
      <section
        className="relative overflow-x-clip min-h-[82svh] flex items-center bg-transparent text-white py-28 sm:py-36 px-6"
        style={{ zIndex: 17 }}
      >
        <div className="mx-auto max-w-[1240px] w-full text-left">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-sky-300 mb-6">
              Próximo Passo · Hermes do Prado Nogueira
            </p>
            <h2 className="font-display text-[clamp(2.15rem,4.5vw,4.15rem)] font-bold tracking-tight text-white leading-[1.06] text-balance">
              <RevealText text="SEU PROJETO MERECE ENERGIA INTELIGENTE, SEGURA E ECONÔMICA." />
            </h2>
            <p className="mt-7 text-base sm:text-xl text-white/85 max-w-2xl leading-relaxed">
              Conte com especialistas em energia solar On-Grid e híbrida, gerenciamento elétrico, estudos de demanda e carregamento de veículos elétricos (SAVE).
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onSimulateClick}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-white px-7 py-4 text-sm font-bold tracking-wide text-[#083B8A] transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer whitespace-nowrap"
              >
                <span>SIMULAR MINHA ECONOMIA</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/30 bg-white/10 backdrop-blur-md px-7 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>CONVERSAR NO WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer className="relative z-[18] bg-[#030712]/90 backdrop-blur-md text-white py-16 sm:py-20 px-6 border-t border-white/10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo size="lg" />
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                {COMPANY.legalName} — Projetos e execução em energia solar On-Grid e híbrida, gerenciamento de energia elétrica, estudos de demanda com laudos técnicos e sistemas SAVE para veículos elétricos.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm text-white/75">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300 mb-3">
                Contato Institucional
              </h3>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">{COMPANY.phoneDisplay}</span>
              </a>
              <p className="text-xs text-white/60 leading-relaxed pt-1">
                Atendimento para residências, comércios e condomínios. Solicite seu orçamento diretamente pelo WhatsApp.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col items-start gap-3 text-sm text-white/75">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300 mb-1">
                Acesso Rápido
              </h3>
              <a
                href={solarWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Energia Solar On-Grid &amp; Híbrida
              </a>
              <a
                href={evWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Veículos Elétricos (SAVE)
              </a>
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Política de Privacidade
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voltar ao topo</span>
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>© 2026 {COMPANY.legalName}. Todos os direitos reservados.</p>
            <p>Energia solar, eficiência energética e mobilidade elétrica.</p>
          </div>
        </div>
      </footer>

      {/* Direct Floating WhatsApp Action (replaces AI chatbot with real WhatsApp link) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
        <a
          href={defaultWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conversar no WhatsApp com ${COMPANY.legalName} (${COMPANY.phoneDisplay})`}
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B5ED7] pl-4 pr-5 py-3 text-white shadow-[0_12px_32px_rgba(11,94,215,0.48)] transition-all duration-200 hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040A16]"
        >
          <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="font-display text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
