import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';

export type LegalPageType = 'termos' | 'privacidade';

interface LegalPageProps {
  page: LegalPageType;
  onBack: () => void;
}

export function LegalPage({ page, onBack }: LegalPageProps) {
  const isTerms = page === 'termos';

  return (
    <main className="min-h-screen pt-28 pb-20 px-6 lg:px-12 bg-[#050507] text-[#F5F6FA]">
      <div className="max-w-3xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:text-white hover:border-white/25 transition-colors cursor-pointer mb-10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para o site</span>
        </button>

        <div className="rounded-[24px] border border-white/[0.09] bg-[#0A0B10]/90 p-7 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] space-y-8">
          <header className="space-y-4 border-b border-white/[0.08] pb-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
              {isTerms ? (
                <FileText className="h-5 w-5 text-[#E5C158]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
              )}
            </div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#60A5FA]">
              {isTerms ? 'Termos de Compra' : 'Proteção de Dados'}
            </p>
            <h1
              className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
            >
              {isTerms ? 'Termos de Uso' : 'Política de Privacidade'}
            </h1>
            <p className="text-sm text-zinc-400">
              Última atualização: 2026 · AvalieFacil
            </p>
          </header>

          {isTerms ? (
            <div className="space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  1. Produto
                </h2>
                <p>
                  O <strong className="text-white">AvalieFacil</strong> fornece
                  cartões e plaquinhas de balcão com tecnologia NFC e QR Code
                  configurados para abrir diretamente o link público de
                  avaliações do Perfil da Empresa no Google informado pelo
                  cliente.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  2. Prazo de produção
                </h2>
                <p>
                  Após a confirmação do pedido e o recebimento do link correto
                  do Perfil da Empresa no Google, o prazo de produção e
                  configuração do produto é de{' '}
                  <strong className="text-white">24 horas úteis</strong>.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  3. Entrega e frete grátis
                </h2>
                <p>
                  O envio é realizado pelos{' '}
                  <strong className="text-white">Correios</strong> para todo o
                  Brasil, com <strong className="text-white">frete grátis</strong>{' '}
                  nas ofertas divulgadas nesta página. O prazo de transporte
                  varia conforme o CEP de destino e a modalidade dos Correios.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  4. Uso responsável e políticas do Google
                </h2>
                <p>
                  O AvalieFacil facilita o acesso à tela de avaliação do Google
                  para coleta de opiniões honestas e espontâneas. Não garantimos
                  nota específica nem posicionamento nos resultados de busca, e
                  é responsabilidade da empresa seguir as diretrizes do Google,
                  sem oferecer recompensas em troca de avaliações.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  5. Atendimento e contato
                </h2>
                <p>
                  Em caso de dúvidas sobre pedidos, produção ou entrega, entre
                  em contato pelo e-mail{' '}
                  <a
                    href="mailto:startmktlocal@gmail.com"
                    className="text-[#60A5FA] hover:underline"
                  >
                    startmktlocal@gmail.com
                  </a>{' '}
                  ou pelo WhatsApp{' '}
                  <a
                    href="https://wa.me/5567993174612"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E5C158] hover:underline"
                  >
                    (67) 99317-4612
                  </a>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  1. Coleta de informações
                </h2>
                <p>
                  Ao preencher o formulário de solicitação no site do{' '}
                  <strong className="text-white">AvalieFacil</strong>,
                  solicitamos apenas os dados básicos necessários para
                  atendimento comercial, como nome da empresa, nome do
                  responsável, e-mail, acabamento desejado e quantidade.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  2. Uso exclusivo dos dados
                </h2>
                <p>
                  As informações fornecidas no formulário são utilizadas{' '}
                  <strong className="text-white">
                    exclusivamente para entrar em contato sobre o seu pedido
                  </strong>
                  , confirmar os detalhes de personalização, configurar o link
                  de avaliações do Google e combinar o envio.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  3. Compartilhamento de dados
                </h2>
                <p>
                  Não vendemos nem compartilhamos seus dados pessoais com
                  terceiros para fins de propaganda. Os pagamentos realizados
                  via link InfinitePay ocorrem diretamente no ambiente seguro da
                  plataforma de pagamento.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-[#F5F6FA]">
                  4. Solicitação de atualização ou exclusão
                </h2>
                <p>
                  Caso deseje corrigir ou solicitar a remoção dos seus dados de
                  contato, envie uma mensagem para{' '}
                  <a
                    href="mailto:startmktlocal@gmail.com"
                    className="text-[#60A5FA] hover:underline"
                  >
                    startmktlocal@gmail.com
                  </a>{' '}
                  ou pelo WhatsApp{' '}
                  <a
                    href="https://wa.me/5567993174612"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E5C158] hover:underline"
                  >
                    (67) 99317-4612
                  </a>
                  .
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
