import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Projeto, Visualizacao } from '@/tipos/conteudo';
import { DETALHES_VISUALIZACAO, rotuloVisualizacao } from '@/utilitarios/visualizacao';
import { DiagramaFluxo } from '../DiagramaFluxo/DiagramaFluxo';
import { JanelaNavegador } from '../JanelaNavegador/JanelaNavegador';
import { Simulacao } from '../Simulacao/Simulacao';
import { VisualizadorCodigo } from '../VisualizadorCodigo/VisualizadorCodigo';
import styles from './Visualizador.module.css';

interface VisualizadorProps {
  projeto: Projeto;
}

/** Janela com abas, uma para cada forma de visualizar o projeto. */
export function Visualizador({ projeto }: VisualizadorProps) {
  const [abaAtiva, setAbaAtiva] = useState(0);
  const visualizacao = projeto.visualizacoes[abaAtiva];
  if (!visualizacao) return null;

  const linkExterno = 'url' in visualizacao ? visualizacao.url : undefined;
  const endereco = linkExterno
    ? linkExterno.replace(/^https?:\/\//, '')
    : `gldev.com.br/projetos/${projeto.slug}${'arquivo' in visualizacao ? `/${visualizacao.arquivo.split('/').pop()}` : ''}`;

  return (
    <div>
      {projeto.visualizacoes.length > 1 && (
        <div className={styles.abas} role="tablist" aria-label="Formas de visualizar o projeto">
          {projeto.visualizacoes.map((item, indice) => {
            const Icone = DETALHES_VISUALIZACAO[item.tipo].icone;
            const ativa = indice === abaAtiva;
            return (
              <button
                key={indice}
                type="button"
                role="tab"
                aria-selected={ativa}
                className={ativa ? styles.abaAtiva : undefined}
                onClick={() => setAbaAtiva(indice)}
              >
                {ativa && <motion.span layoutId="aba-visualizacao" className={styles.fundoAba} />}
                <span className={styles.rotuloAba}>
                  <Icone size={15} /> {rotuloVisualizacao(item)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <JanelaNavegador endereco={endereco} linkExterno={linkExterno}>
        <ConteudoVisualizacao key={abaAtiva} visualizacao={visualizacao} titulo={projeto.titulo} />
      </JanelaNavegador>
    </div>
  );
}

function ConteudoVisualizacao({ visualizacao, titulo }: { visualizacao: Visualizacao; titulo: string }) {
  switch (visualizacao.tipo) {
    case 'site':
      return <Incorporado url={visualizacao.url} titulo={titulo} altura={visualizacao.altura} />;
    case 'powerbi':
      return <PainelPowerBi url={visualizacao.url} urlCelular={visualizacao.urlCelular} titulo={titulo} />;
    case 'video':
      return <Incorporado url={urlVideo(visualizacao.url)} titulo={titulo} />;
    case 'galeria':
      return <Galeria imagens={visualizacao.imagens} />;
    case 'codigo':
      return <VisualizadorCodigo arquivo={visualizacao.arquivo} linguagem={visualizacao.linguagem} />;
    case 'simulacao':
      return <Simulacao titulo={titulo} etapas={visualizacao.etapas} />;
    case 'fluxo':
      return (
        <div className={styles.arquitetura}>
          <DiagramaFluxo etapas={visualizacao.etapas} />
        </div>
      );
  }
}

/** Converte links do YouTube no formato que pode ser incorporado. */
function urlVideo(url: string) {
  const id = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : url;
}

/** Largura máxima (em px) em que o painel troca para a versão vertical do celular. */
const LARGURA_CELULAR = 700;
/** O Power BI soma uma barra de ~60 px sob o painel. */
const ALTURA_RODAPE_POWER_BI = 60;
/** Proporção da página "celular" do painel: 390 × 1728. */
const PROPORCAO_CELULAR = 1728 / 390;

function useTelaPequena() {
  const consulta = `(max-width: ${LARGURA_CELULAR}px)`;
  const [pequena, setPequena] = useState(() => window.matchMedia(consulta).matches);
  useEffect(() => {
    const lista = window.matchMedia(consulta);
    const atualizar = () => setPequena(lista.matches);
    lista.addEventListener('change', atualizar);
    return () => lista.removeEventListener('change', atualizar);
  }, [consulta]);
  return pequena;
}

/**
 * Painel do Power BI. No computador mantém a proporção 16:9 (mais a barra do
 * Power BI); no celular, se houver versão vertical, usa a página "celular".
 */
function PainelPowerBi({ url, urlCelular, titulo }: { url: string; urlCelular?: string; titulo: string }) {
  const celular = useTelaPequena() && Boolean(urlCelular);
  if (!celular) {
    // Sem versão vertical, vale a proporção padrão do site
    return urlCelular ? (
      <Incorporado url={url} titulo={titulo} altura={`calc(56.25cqw + ${ALTURA_RODAPE_POWER_BI}px)`} />
    ) : (
      <Incorporado url={url} titulo={titulo} />
    );
  }
  return <Incorporado url={urlCelular as string} titulo={titulo} altura={`${PROPORCAO_CELULAR * 100}cqw`} />;
}

function Incorporado({ url, titulo, altura }: { url: string; titulo: string; altura?: number | string }) {
  const [carregou, setCarregou] = useState(false);
  return (
    <>
      {/* A caixa externa serve de referência para as medidas em cqw (largura do painel) */}
      <div className={styles.caixaPainel}>
        <div className={styles.incorporado} style={altura ? { aspectRatio: 'auto', height: altura } : undefined}>
          {!carregou && <div className={styles.carregando}>Carregando…</div>}
          <iframe
            src={url}
            title={titulo}
            loading="lazy"
            allow="fullscreen; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            onLoad={() => setCarregou(true)}
          />
        </div>
      </div>
      <p className={styles.dica}>
        Não carregou?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer">
          Abrir em uma nova aba <ExternalLink size={13} />
        </a>
      </p>
    </>
  );
}

function Galeria({ imagens }: { imagens: { src: string; legenda: string }[] }) {
  const [atual, setAtual] = useState(0);
  if (imagens.length === 0) return <div className={styles.carregando}>Nenhuma imagem cadastrada.</div>;

  const ir = (passo: number) => setAtual((i) => (i + passo + imagens.length) % imagens.length);
  const imagem = imagens[atual];

  return (
    <div className={styles.galeria}>
      <figure className={styles.imagemPrincipal}>
        <img src={imagem.src} alt={imagem.legenda} />
        <figcaption>{imagem.legenda}</figcaption>
        {imagens.length > 1 && (
          <>
            <button type="button" className={styles.anterior} onClick={() => ir(-1)} aria-label="Imagem anterior">
              <ChevronLeft />
            </button>
            <button type="button" className={styles.proxima} onClick={() => ir(1)} aria-label="Próxima imagem">
              <ChevronRight />
            </button>
          </>
        )}
      </figure>
      {imagens.length > 1 && (
        <div className={styles.miniaturas}>
          {imagens.map((img, indice) => (
            <button
              key={img.src}
              type="button"
              className={indice === atual ? styles.miniaturaAtiva : undefined}
              onClick={() => setAtual(indice)}
              aria-label={img.legenda}
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
