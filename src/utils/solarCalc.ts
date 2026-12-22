import { BILL_BRACKETS, COMPANY, type BillBracket } from '../data/content';

export interface SolarSimulationResult {
  bracket: BillBracket;
  currentMonthly: number;
  withSolarMonthly: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercent: number;
  withSolarBarWidthPercent: number;
}

export function getBracketById(id: string): BillBracket {
  return BILL_BRACKETS.find((item) => item.id === id) ?? BILL_BRACKETS[2];
}

export function calculateSolarSavings(bracketId: string): SolarSimulationResult {
  const bracket = getBracketById(bracketId);
  const currentMonthly = bracket.midpoint;
  const rawWithSolar = Math.round(currentMonthly * (1 - bracket.solarPercent / 100));
  const withSolarMonthly = Math.max(bracket.minAvailabilityFee, rawWithSolar);
  const monthlySavings = Math.max(0, currentMonthly - withSolarMonthly);
  // Accounting for ~95.4% effective average across seasonal irradiation fluctuations
  const annualSavings = Math.round(monthlySavings * 12 * 0.954);
  const savingsPercent = Math.round((monthlySavings / currentMonthly) * 100);
  const withSolarBarWidthPercent = Math.max(
    8,
    Math.min(100, Math.round((withSolarMonthly / currentMonthly) * 100))
  );

  return {
    bracket,
    currentMonthly,
    withSolarMonthly,
    monthlySavings,
    annualSavings,
    savingsPercent,
    withSolarBarWidthPercent,
  };
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPhoneBR(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message || message.trim().length === 0) {
    return COMPANY.whatsappBaseUrl;
  }
  return `${COMPANY.whatsappBaseUrl}?text=${encodeURIComponent(message.trim())}`;
}

export interface QuoteFormData {
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  billBracketLabel: string;
  service: string;
  propertyType: string;
  timeline: string;
  lgpdAccepted: boolean;
  honeypot?: string;
}

export interface QuoteFormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  city?: string;
  lgpdAccepted?: string;
}

export function validateQuoteForm(data: QuoteFormData): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 3) {
    errors.name = 'Informe seu nome completo (mínimo de 3 caracteres).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  const phoneDigits = data.whatsapp.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD.';
  }

  if (!data.city.trim() || data.city.trim().length < 2) {
    errors.city = 'Informe sua cidade ou região.';
  }

  if (!data.lgpdAccepted) {
    errors.lgpdAccepted = 'Aceite a Política de Privacidade (LGPD) para prosseguir.';
  }

  return errors;
}

export function buildQuoteWhatsAppMessage(data: QuoteFormData): string {
  return [
    `Olá! Gostaria de solicitar um orçamento com a *${COMPANY.legalName}*.`,
    '',
    `*Nome:* ${data.name.trim()}`,
    `*E-mail:* ${data.email.trim()}`,
    `*WhatsApp:* ${data.whatsapp.trim()}`,
    `*Cidade/Região:* ${data.city.trim()}`,
    `*Serviço de interesse:* ${data.service}`,
    `*Perfil do imóvel:* ${data.propertyType}`,
    `*Média mensal da conta:* ${data.billBracketLabel}`,
    `*Prazo desejado:* ${data.timeline}`,
  ].join('\n');
}

export function buildSparklinePoints(savingsPercent: number): string {
  const endY = Math.round(14 + (savingsPercent / 100) * 44);
  const p1 = 14;
  const p2 = Math.round(14 + (endY - 14) * 0.12);
  const p3 = Math.round(14 + (endY - 14) * 0.34);
  const p4 = Math.round(14 + (endY - 14) * 0.62);
  const p5 = Math.round(14 + (endY - 14) * 0.85);
  return `M0,${p1} L48,${p2} L96,${p3} L144,${p4} L192,${p5} L240,${endY}`;
}

export function getSparklineEndY(savingsPercent: number): number {
  return Math.round(14 + (savingsPercent / 100) * 44);
}
