import type { Artigo } from '@/tipos/conteudo';

/**
 * Leitura dos arquivos .md dos artigos. Sem dependências do navegador, para
 * poder ser usada também no build (plugins/paginasEstaticas.ts).
 *
 * Formato do arquivo:
 *
 *   ---
 *   titulo: Título do artigo
 *   data: 2026-12-20
 *   resumo: Duas linhas que aparecem na lista de artigos.
 *   tags: dbt, Power BI
 *   capa: /artigos/nome-do-artigo/capa.webp   (opcional)
 *   ---
 *   Texto do artigo em Markdown...
 */

const PALAVRAS_POR_MINUTO = 200;

/** Separa o cabeçalho (entre ---) do texto. */
function separarCabecalho(conteudo: string) {
  const texto = conteudo.replace(/\r\n/g, '\n').replace(/^\uFEFF/, '');
  const achado = texto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!achado) return { campos: {} as Record<string, string>, corpo: texto };

  const campos: Record<string, string> = {};
  for (const linha of achado[1].split('\n')) {
    const separador = linha.indexOf(':');
    if (separador < 1) continue;
    const valor = linha
      .slice(separador + 1)
      .trim()
      .replace(/^(["'])(.*)\1$/, '$2');
    campos[linha.slice(0, separador).trim().toLowerCase()] = valor;
  }
  return { campos, corpo: achado[2].trim() };
}

/** Converte o conteúdo de um .md em Artigo. Devolve undefined se faltar título ou data válida. */
export function lerArtigo(slug: string, conteudo: string): Artigo | undefined {
  const { campos, corpo } = separarCabecalho(conteudo);
  const { titulo, data, resumo, capa } = campos;
  if (!titulo || !/^\d{4}-\d{2}-\d{2}$/.test(data ?? '')) return undefined;

  const palavras = corpo.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    titulo,
    data,
    resumo: resumo ?? '',
    tags: (campos.tags ?? '')
      .replace(/^\[|\]$/g, '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
    capa: capa || undefined,
    texto: corpo,
    minutos: Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO)),
  };
}

/** Do mais novo para o mais antigo. */
export function ordenarArtigos(artigos: Artigo[]) {
  return [...artigos].sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo));
}

/** "20 de dezembro de 2026" */
export function formatarData(data: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${data}T00:00:00Z`),
  );
}
