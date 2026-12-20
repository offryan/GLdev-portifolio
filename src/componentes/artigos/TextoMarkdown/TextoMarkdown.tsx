import type { ReactNode } from 'react';
import { destacarSintaxe } from '@/componentes/projetos/VisualizadorCodigo/destacarSintaxe';
import type { LinguagemCodigo } from '@/tipos/conteudo';
import styles from './TextoMarkdown.module.css';

/**
 * Mostra o texto de um artigo escrito em Markdown, sem dependências.
 * Aceita: subtítulos (##, ###), parágrafos, **negrito**, *itálico*, `código`,
 * [links](...), listas, citações, imagens, tabelas, linhas e blocos de código.
 */

type Bloco =
  | { tipo: 'titulo'; nivel: 2 | 3 | 4; texto: string }
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'lista'; ordenada: boolean; itens: string[] }
  | { tipo: 'citacao'; texto: string }
  | { tipo: 'imagem'; alt: string; src: string }
  | { tipo: 'codigo'; linguagem: string; codigo: string }
  | { tipo: 'tabela'; cabecalho: string[]; linhas: string[][] }
  | { tipo: 'linha' };

const LINGUAGENS: Record<string, LinguagemCodigo> = {
  python: 'Python',
  py: 'Python',
  sql: 'SQL',
  dax: 'DAX',
  m: 'Power Query (M)',
  powerquery: 'Power Query (M)',
  javascript: 'JavaScript',
  js: 'JavaScript',
  ts: 'JavaScript',
};

function celulas(linha: string) {
  return linha
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((celula) => celula.trim());
}

const ehSeparadorTabela = (linha: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(linha);

function lerBlocos(texto: string): Bloco[] {
  const linhas = texto.replace(/\r\n/g, '\n').split('\n');
  const blocos: Bloco[] = [];
  let i = 0;

  while (i < linhas.length) {
    const linha = linhas[i];

    if (!linha.trim()) {
      i++;
      continue;
    }

    const cerca = linha.match(/^```\s*([\w+-]*)/);
    if (cerca) {
      const codigo: string[] = [];
      i++;
      while (i < linhas.length && !linhas[i].startsWith('```')) codigo.push(linhas[i++]);
      i++;
      blocos.push({ tipo: 'codigo', linguagem: cerca[1].toLowerCase(), codigo: codigo.join('\n') });
      continue;
    }

    const titulo = linha.match(/^(#{1,4})\s+(.+?)\s*#*$/);
    if (titulo) {
      // O "#" é o título do artigo, que já aparece no topo: aqui vira subtítulo
      blocos.push({ tipo: 'titulo', nivel: Math.min(4, Math.max(2, titulo[1].length)) as 2 | 3 | 4, texto: titulo[2] });
      i++;
      continue;
    }

    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(linha)) {
      blocos.push({ tipo: 'linha' });
      i++;
      continue;
    }

    const imagem = linha.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\s*$/);
    if (imagem) {
      blocos.push({ tipo: 'imagem', alt: imagem[1], src: imagem[2] });
      i++;
      continue;
    }

    if (linha.includes('|') && i + 1 < linhas.length && ehSeparadorTabela(linhas[i + 1])) {
      const cabecalho = celulas(linha);
      const corpo: string[][] = [];
      i += 2;
      while (i < linhas.length && linhas[i].includes('|') && linhas[i].trim()) corpo.push(celulas(linhas[i++]));
      blocos.push({ tipo: 'tabela', cabecalho, linhas: corpo });
      continue;
    }

    if (/^>\s?/.test(linha)) {
      const citacao: string[] = [];
      while (i < linhas.length && /^>\s?/.test(linhas[i])) citacao.push(linhas[i++].replace(/^>\s?/, ''));
      blocos.push({ tipo: 'citacao', texto: citacao.join(' ') });
      continue;
    }

    const marcador = /^\s*(?:[-*+]|\d+[.)])\s+/;
    if (marcador.test(linha)) {
      const ordenada = /^\s*\d/.test(linha);
      const itens: string[] = [];
      while (i < linhas.length && marcador.test(linhas[i])) itens.push(linhas[i++].replace(marcador, ''));
      blocos.push({ tipo: 'lista', ordenada, itens });
      continue;
    }

    // Parágrafo: junta as linhas seguidas até um espaço em branco ou outro tipo de bloco
    const paragrafo: string[] = [];
    while (
      i < linhas.length &&
      linhas[i].trim() &&
      !/^(```|#{1,4}\s|>\s?)/.test(linhas[i]) &&
      !marcador.test(linhas[i])
    ) {
      paragrafo.push(linhas[i++].trim());
    }
    blocos.push({ tipo: 'paragrafo', texto: paragrafo.join(' ') });
  }
  return blocos;
}

/** Só aceita endereços seguros (nada de "javascript:"). */
function enderecoSeguro(url: string) {
  return /^(https?:\/\/|mailto:|\/|#)/i.test(url) ? url : '#';
}

const EXTERNO = /^https?:\/\//i;

function lerInline(texto: string, chave = ''): ReactNode[] {
  const nos: ReactNode[] = [];
  const expressao = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|_([^_\s][^_]*)_/g;
  let cursor = 0;

  for (const achado of texto.matchAll(expressao)) {
    const indice = achado.index ?? 0;
    if (indice > cursor) nos.push(texto.slice(cursor, indice));
    const k = `${chave}${indice}`;

    if (achado[1] !== undefined) nos.push(<code key={k}>{achado[1]}</code>);
    else if (achado[2] !== undefined) {
      const url = enderecoSeguro(achado[3]);
      nos.push(
        <a key={k} href={url} {...(EXTERNO.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {lerInline(achado[2], `${k}-`)}
        </a>,
      );
    } else if (achado[4] !== undefined || achado[5] !== undefined)
      nos.push(<strong key={k}>{lerInline(achado[4] ?? achado[5], `${k}-`)}</strong>);
    else nos.push(<em key={k}>{lerInline(achado[6] ?? achado[7], `${k}-`)}</em>);

    cursor = indice + achado[0].length;
  }
  if (cursor < texto.length) nos.push(texto.slice(cursor));
  return nos;
}

function BlocoCodigo({ linguagem, codigo }: { linguagem: string; codigo: string }) {
  const trechos = destacarSintaxe(codigo, LINGUAGENS[linguagem] ?? 'Texto');
  return (
    <div className={styles.codigo}>
      {linguagem && <span className={styles.linguagem}>{linguagem}</span>}
      {/* Focável para que a área possa ser rolada pelo teclado */}
      <pre tabIndex={0}>
        <code>
          {trechos.map((trecho, indice) =>
            trecho.tipo === 'simples' ? (
              trecho.conteudo
            ) : (
              <span key={indice} className={styles[trecho.tipo]}>
                {trecho.conteudo}
              </span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}

export function TextoMarkdown({ texto }: { texto: string }) {
  return (
    <div className={styles.artigo}>
      {lerBlocos(texto).map((bloco, indice) => {
        switch (bloco.tipo) {
          case 'titulo': {
            const Titulo = `h${bloco.nivel}` as 'h2' | 'h3' | 'h4';
            return <Titulo key={indice}>{lerInline(bloco.texto)}</Titulo>;
          }
          case 'paragrafo':
            return <p key={indice}>{lerInline(bloco.texto)}</p>;
          case 'lista': {
            const Lista = bloco.ordenada ? 'ol' : 'ul';
            return (
              <Lista key={indice}>
                {bloco.itens.map((item, n) => (
                  <li key={n}>{lerInline(item)}</li>
                ))}
              </Lista>
            );
          }
          case 'citacao':
            return <blockquote key={indice}>{lerInline(bloco.texto)}</blockquote>;
          case 'imagem':
            return (
              <figure key={indice}>
                <img src={enderecoSeguro(bloco.src)} alt={bloco.alt} loading="lazy" decoding="async" />
                {bloco.alt && <figcaption>{bloco.alt}</figcaption>}
              </figure>
            );
          case 'codigo':
            return <BlocoCodigo key={indice} linguagem={bloco.linguagem} codigo={bloco.codigo} />;
          case 'tabela':
            return (
              <div key={indice} className={styles.tabela} tabIndex={0} role="region" aria-label="Tabela">
                <table>
                  <thead>
                    <tr>
                      {bloco.cabecalho.map((celula, n) => (
                        <th key={n}>{lerInline(celula)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bloco.linhas.map((linha, n) => (
                      <tr key={n}>
                        {linha.map((celula, m) => (
                          <td key={m}>{lerInline(celula)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'linha':
            return <hr key={indice} />;
        }
      })}
    </div>
  );
}
