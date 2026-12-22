import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSolarSavings,
  formatPhoneBR,
  buildWhatsAppUrl,
  validateQuoteForm,
  buildQuoteWhatsAppMessage,
  getSparklineEndY,
} from './solarCalc';

test('calculateSolarSavings computes valid positive savings respecting minimum availability fee', () => {
  const small = calculateSolarSavings('200-300');
  assert.equal(small.currentMonthly, 250);
  assert.equal(small.withSolarMonthly, 80);
  assert.equal(small.monthlySavings, 170);
  assert.equal(small.savingsPercent, 68);
  assert.ok(small.annualSavings > 1900);

  const large = calculateSolarSavings('acima-6000');
  assert.equal(large.currentMonthly, 8000);
  assert.equal(large.withSolarMonthly, 400);
  assert.equal(large.monthlySavings, 7600);
  assert.equal(large.savingsPercent, 95);
  assert.ok(large.withSolarBarWidthPercent >= 8);
});

test('calculateSolarSavings falls back safely to default bracket when given unknown id', () => {
  const fallback = calculateSolarSavings('inexistente');
  assert.equal(fallback.bracket.id, '450-650');
  assert.ok(fallback.monthlySavings > 0);
});

test('formatPhoneBR masks 10 and 11 digit Brazilian phone numbers correctly', () => {
  assert.equal(formatPhoneBR('4391187947'), '(43) 9118-7947');
  assert.equal(formatPhoneBR('43991187947'), '(43) 99118-7947');
  assert.equal(formatPhoneBR('43'), '(43');
  assert.equal(formatPhoneBR(''), '');
});

test('buildWhatsAppUrl targets exact company number 554391187947 with encoded message', () => {
  assert.equal(buildWhatsAppUrl(), 'https://wa.me/554391187947');
  const encoded = buildWhatsAppUrl('Olá, quero orçamento de energia solar!');
  assert.ok(encoded.startsWith('https://wa.me/554391187947?text='));
  assert.ok(encoded.includes(encodeURIComponent('energia solar!')));
});

test('validateQuoteForm catches missing/invalid fields and accepts valid input', () => {
  const invalidErrors = validateQuoteForm({
    name: 'Jo',
    email: 'invalido',
    whatsapp: '123',
    city: '',
    billBracketLabel: 'R$ 450 a R$ 650',
    service: 'Energia Solar (On-Grid / Híbrida)',
    propertyType: 'Residencial',
    timeline: 'Ainda este mês',
    lgpdAccepted: false,
  });

  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.whatsapp);
  assert.ok(invalidErrors.city);
  assert.ok(invalidErrors.lgpdAccepted);

  const validErrors = validateQuoteForm({
    name: 'Carlos Eduardo Silva',
    email: 'carlos@exemplo.com.br',
    whatsapp: '(43) 99118-7947',
    city: 'Londrina - PR',
    billBracketLabel: 'R$ 1.500 a R$ 3.000',
    service: 'Carregamento de Veículos Elétricos (SAVE)',
    propertyType: 'Condomínio',
    timeline: 'Quero iniciar imediatamente',
    lgpdAccepted: true,
  });

  assert.deepEqual(validErrors, {});
});

test('buildQuoteWhatsAppMessage includes company legal name, selected service, and contact data', () => {
  const msg = buildQuoteWhatsAppMessage({
    name: 'Ana Paula',
    email: 'ana@condominio.com.br',
    whatsapp: '(43) 99999-1111',
    city: 'Londrina - PR',
    billBracketLabel: 'R$ 3.000 a R$ 6.000',
    service: 'Carregamento de Veículos Elétricos (SAVE)',
    propertyType: 'Condomínio',
    timeline: 'Nos próximos três meses',
    lgpdAccepted: true,
  });

  assert.ok(msg.includes('Hermes do Prado Nogueira - Prestação de Serviços'));
  assert.ok(msg.includes('Carregamento de Veículos Elétricos (SAVE)'));
  assert.ok(msg.includes('Condomínio'));
  assert.ok(msg.includes('R$ 3.000 a R$ 6.000'));
});

test('getSparklineEndY increases downward as savings percent grows', () => {
  assert.ok(getSparklineEndY(95) > getSparklineEndY(68));
});
