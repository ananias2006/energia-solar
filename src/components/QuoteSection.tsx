import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Shield } from 'lucide-react';
import {
  BILL_BRACKETS,
  COMPANY,
  FORM_PROPERTY_OPTIONS,
  FORM_SERVICE_OPTIONS,
  FORM_TIMELINE_OPTIONS,
} from '../data/content';
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  formatPhoneBR,
  getBracketById,
  validateQuoteForm,
  type QuoteFormData,
  type QuoteFormErrors,
} from '../utils/solarCalc';
import { RevealText } from './RevealText';

interface QuoteSectionProps {
  selectedBracketId: string;
  onSelectBracketId: (id: string) => void;
  preselectedService: string;
  onOpenPrivacy: () => void;
}

export function QuoteSection({
  selectedBracketId,
  onSelectBracketId,
  preselectedService,
  onOpenPrivacy,
}: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState<string>(FORM_SERVICE_OPTIONS[0]);
  const [propertyType, setPropertyType] = useState<string>(FORM_PROPERTY_OPTIONS[0]);
  const [timeline, setTimeline] = useState<string>(FORM_TIMELINE_OPTIONS[0]);
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    data: QuoteFormData;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const currentBracket = getBracketById(selectedBracketId);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const payload: QuoteFormData = {
      name,
      email,
      whatsapp,
      city,
      billBracketLabel: currentBracket.label,
      service,
      propertyType,
      timeline,
      lgpdAccepted,
      honeypot,
    };

    const nextErrors = validateQuoteForm(payload);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = buildQuoteWhatsAppMessage(payload);
    setSubmittedPayload({
      data: payload,
      whatsappUrl: buildWhatsAppUrl(message),
    });
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
  };

  return (
    <section
      id="simulacao"
      className="relative overflow-x-clip min-h-[100svh] flex items-center bg-transparent text-white py-24 sm:py-32 px-6"
      style={{ zIndex: 16 }}
    >
      <div className="mx-auto max-w-[1240px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: context + direct contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-sky-300 mb-4">
              Solicitar Orçamento
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-tight text-white leading-[1.08] text-balance">
              <RevealText text="PLANEJE A EFICIÊNCIA ENERGÉTICA DO SEU PROJETO." />
            </h2>
            <p className="mt-5 text-base text-white/80 leading-relaxed">
              Informe os detalhes do seu imóvel, comércio ou condomínio para receber uma avaliação técnica personalizada em energia solar, gerenciamento de consumo, estudo de demanda ou carregamento de veículos elétricos (SAVE).
            </p>

            <div className="mt-8 space-y-2.5 border-t border-white/15 pt-6 text-sm text-white/80">
              <p className="font-semibold text-white">Como funciona o atendimento:</p>
              <p>1. Preencha os dados básicos do seu projeto e perfil de consumo.</p>
              <p>2. Suas informações são organizadas automaticamente em uma mensagem pronta.</p>
              <p>3. Envie direto para o WhatsApp oficial {COMPANY.phoneDisplay}.</p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-xs">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-white/15 pb-3 hover:border-sky-400 transition-colors"
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  WhatsApp / Telefone
                </span>
                <span className="mt-0.5 block font-mono font-semibold text-white tabular-nums">
                  {COMPANY.phoneDisplay}
                </span>
              </a>
              <div className="border-b border-white/15 pb-3">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Razão Social
                </span>
                <span className="mt-0.5 block font-medium text-white">
                  Hermes do Prado Nogueira
                </span>
              </div>
              <div className="border-b border-white/15 pb-3">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Destaques
                </span>
                <span className="mt-0.5 block font-medium text-white">
                  Solar On-Grid/Híbrido &amp; SAVE
                </span>
              </div>
              <div className="border-b border-white/15 pb-3">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Atendimento
                </span>
                <span className="mt-0.5 block font-medium text-white">
                  Comércios, Condomínios e Residências
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Lead Capture Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#061124]/65 backdrop-blur-xl border border-sky-400/22 p-6 sm:p-10 shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
              {submittedPayload ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="h-8 w-8 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Solicitação pronta para envio
                      </h3>
                      <p className="mt-1.5 text-sm text-white/80 leading-relaxed">
                        Obrigado, <strong className="text-white">{submittedPayload.data.name}</strong>. Clique no botão abaixo para abrir sua mensagem completa no WhatsApp oficial da {COMPANY.legalName}.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-white/12 py-5 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-sky-300 font-semibold">
                        Serviço selecionado
                      </dt>
                      <dd className="mt-1 text-white font-medium">
                        {submittedPayload.data.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-sky-300 font-semibold">
                        Perfil do imóvel
                      </dt>
                      <dd className="mt-1 text-white font-medium">
                        {submittedPayload.data.propertyType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-sky-300 font-semibold">
                        Média da conta
                      </dt>
                      <dd className="mt-1 text-white font-mono tabular-nums">
                        {submittedPayload.data.billBracketLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-sky-300 font-semibold">
                        Cidade / Região
                      </dt>
                      <dd className="mt-1 text-white font-medium">
                        {submittedPayload.data.city}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] px-6 py-4 text-sm font-semibold text-white hover:bg-[#1A6FE8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <span>Abrir no WhatsApp {COMPANY.phoneDisplay}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Editar dados</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="lead-nome" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Nome completo
                      </label>
                      <input
                        id="lead-nome"
                        type="text"
                        required
                        placeholder="Seu nome completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="lead-email" className="block text-xs font-semibold text-white/90 mb-1.5">
                        E-mail
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        required
                        placeholder="voce@empresa.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="lead-whatsapp" className="block text-xs font-semibold text-white/90 mb-1.5">
                        WhatsApp
                      </label>
                      <input
                        id="lead-whatsapp"
                        type="tel"
                        required
                        placeholder="(43) 99999-9999"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
                        aria-invalid={Boolean(errors.whatsapp)}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.whatsapp ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.whatsapp}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="lead-cidade" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Cidade / Região
                      </label>
                      <input
                        id="lead-cidade"
                        type="text"
                        required
                        placeholder="Ex: Londrina - PR"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        aria-invalid={Boolean(errors.city)}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                      />
                      {errors.city ? (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.city}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="lead-servico" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Serviço desejado
                      </label>
                      <select
                        id="lead-servico"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#051023] px-4 py-3 text-base sm:text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 cursor-pointer"
                      >
                        {FORM_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-tipo" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Perfil do imóvel
                      </label>
                      <select
                        id="lead-tipo"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#051023] px-4 py-3 text-base sm:text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 cursor-pointer"
                      >
                        {FORM_PROPERTY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="lead-conta" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Média mensal da conta de energia
                      </label>
                      <select
                        id="lead-conta"
                        value={selectedBracketId}
                        onChange={(e) => onSelectBracketId(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#051023] px-4 py-3 text-base sm:text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 cursor-pointer"
                      >
                        {BILL_BRACKETS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-prazo" className="block text-xs font-semibold text-white/90 mb-1.5">
                        Prazo desejado
                      </label>
                      <select
                        id="lead-prazo"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#051023] px-4 py-3 text-base sm:text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 cursor-pointer"
                      >
                        {FORM_TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-1">
                    <div className="flex items-start gap-3">
                      <input
                        id="lead-lgpd"
                        type="checkbox"
                        checked={lgpdAccepted}
                        onChange={(e) => setLgpdAccepted(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-white/30 bg-white/10 accent-[#0B5ED7] focus:ring-sky-400 cursor-pointer"
                      />
                      <label htmlFor="lead-lgpd" className="text-xs text-white/75 leading-relaxed">
                        Concordo com o tratamento dos meus dados para retorno comercial e elaboração de orçamento pela {COMPANY.legalName}, em conformidade com a{' '}
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="font-semibold text-sky-300 underline hover:text-sky-200 cursor-pointer"
                        >
                          Política de Privacidade (LGPD)
                        </button>
                        .
                      </label>
                    </div>
                    {errors.lgpdAccepted ? (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.lgpdAccepted}</p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] px-6 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#1A6FE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                  >
                    <span>SOLICITAR ORÇAMENTO E ENVIAR AO WHATSAPP</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-white/60">
                    <Shield className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Atendimento direto com a equipe da {COMPANY.legalName}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
