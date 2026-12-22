import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COMPANY, GALLERY_ITEMS, type GalleryItem } from '../data/content';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#071429] border border-sky-400/25 p-6 sm:p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
              LGPD · Lei nº 13.709/2018
            </p>
            <h2 id="privacy-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
              Política de Privacidade
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Política de Privacidade"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-white/80 leading-relaxed">
          <p>
            A <strong className="text-white">{COMPANY.legalName}</strong> respeita a sua privacidade e trata os dados fornecidos neste site com transparência e segurança, em conformidade com a Lei Geral de Proteção de Dados (LGPD).
          </p>
          <p>
            <strong className="text-white">Finalidade da coleta:</strong> As informações preenchidas no formulário de orçamento (nome, e-mail, WhatsApp, cidade/região, perfil do imóvel e serviço de interesse) são utilizadas exclusivamente para preparar a mensagem de contato direto pelo WhatsApp {COMPANY.phoneDisplay} e subsidiar o atendimento técnico solicitado.
          </p>
          <p>
            <strong className="text-white">Armazenamento e compartilhamento:</strong> Este site não vende nem compartilha seus dados com terceiros. Os dados informados são encaminhados diretamente quando você opta por iniciar a conversa no WhatsApp.
          </p>
          <p>
            <strong className="text-white">Seus direitos:</strong> Você pode solicitar informações, correção ou exclusão de dados tratados durante o atendimento a qualquer momento pelo WhatsApp oficial {COMPANY.phoneDisplay}.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-white/12 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0B5ED7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A6FE8] transition-colors cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export function LightboxModal({ item, onClose, onSelect }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const currentIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = GALLERY_ITEMS[(currentIndex + 1) % GALLERY_ITEMS.length];
        onSelect(next);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          GALLERY_ITEMS[(currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
        onSelect(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
  const goPrev = () =>
    onSelect(GALLERY_ITEMS[(currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]);
  const goNext = () =>
    onSelect(GALLERY_ITEMS[(currentIndex + 1) % GALLERY_ITEMS.length]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 text-white">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
            {item.index} · {item.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#040A16]">
          {item.fit === 'contain' ? (
            <>
              <img
                src={item.imageUrl}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-center scale-110 blur-2xl opacity-40"
              />
              <img
                src={item.imageUrl}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                className="relative z-[1] h-full w-full object-contain object-center p-3 sm:p-4"
              />
            </>
          ) : (
            <img
              src={item.imageUrl}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          )}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Imagem anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 border border-white/20 text-white hover:bg-[#0B5ED7] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próxima imagem"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 border border-white/20 text-white hover:bg-[#0B5ED7] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="text-white">
          <h3 className="font-display text-xl sm:text-2xl font-bold">{item.title}</h3>
          <p className="mt-1 text-sm text-white/80 leading-relaxed max-w-3xl">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
