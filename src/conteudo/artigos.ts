import type { Artigo } from '@/tipos/conteudo';
import { lerArtigo, ordenarArtigos } from '@/utilitarios/artigos';

/**
 * ✏️ ARTIGOS
 *
 * Esta lista é montada sozinha: cada arquivo .md da pasta src/conteudo/artigos
 * vira um artigo (o nome do arquivo vira o endereço). Para publicar, basta
 * adicionar o arquivo — veja o modelo em src/conteudo/artigos/_modelo.md e o
 * passo a passo em docs/COMO-EDITAR.md. Arquivos que começam com "_" são ignorados.
 */
const arquivos = import.meta.glob('./artigos/[!_]*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

export const artigos: Artigo[] = ordenarArtigos(
  Object.entries(arquivos).flatMap(([caminho, conteudo]) => {
    const slug = caminho.replace(/^.*\//, '').replace(/\.md$/, '');
    const artigo = lerArtigo(slug, conteudo);
    return artigo ? [artigo] : [];
  }),
);
