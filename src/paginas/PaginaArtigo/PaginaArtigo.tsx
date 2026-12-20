import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { TextoMarkdown } from '@/componentes/artigos/TextoMarkdown/TextoMarkdown';
import { artigos } from '@/conteudo/artigos';
import { useMetadados } from '@/ganchos/useMetadados';
import { formatarData } from '@/utilitarios/artigos';
import { PaginaNaoEncontrada } from '../PaginaNaoEncontrada/PaginaNaoEncontrada';
import styles from './PaginaArtigo.module.css';

const suave = [0.22, 1, 0.36, 1] as const;

export function PaginaArtigo() {
  const { slug } = useParams();
  const artigo = artigos.find((a) => a.slug === slug);

  useMetadados(artigo && { titulo: `${artigo.titulo} — George Lucas | gldev`, descricao: artigo.resumo || artigo.titulo });

  if (!artigo) return <PaginaNaoEncontrada />;

  return (
    <article className={styles.pagina}>
      <div className={`container ${styles.coluna}`}>
        <Link to="/#artigos" className={styles.voltar}>
          <ArrowLeft size={16} /> Todos os artigos
        </Link>

        <header className={styles.cabecalho}>
          <motion.div
            className={styles.meta}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: suave }}
          >
            <time dateTime={artigo.data}>{formatarData(artigo.data)}</time>
            <span>·</span>
            <span className={styles.leitura}>
              <Clock size={14} aria-hidden="true" /> {artigo.minutos} min de leitura
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.1, ease: suave }}
          >
            {artigo.titulo}
          </motion.h1>
          {artigo.resumo && (
            <motion.p
              className={styles.resumo}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: suave }}
            >
              {artigo.resumo}
            </motion.p>
          )}
          {artigo.tags.length > 0 && (
            <ul className={styles.tags}>
              {artigo.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </header>

        {artigo.capa && <img className={styles.capa} src={artigo.capa} alt="" decoding="async" />}

        <TextoMarkdown texto={artigo.texto} />

        <Link to="/#artigos" className={`${styles.voltar} ${styles.voltarFim}`}>
          <ArrowLeft size={16} /> Voltar para os artigos
        </Link>
      </div>
    </article>
  );
}
