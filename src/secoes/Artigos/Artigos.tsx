import { ArrowUpRight, Clock, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Revelar } from '@/componentes/interface/Revelar/Revelar';
import { TituloSecao } from '@/componentes/interface/TituloSecao/TituloSecao';
import { artigos } from '@/conteudo/artigos';
import { formatarData } from '@/utilitarios/artigos';
import styles from './Artigos.module.css';

export function Artigos() {
  return (
    <section id="artigos" className={styles.artigos}>
      <div className="container">
        <TituloSecao numero="06" rotulo="Artigos / Posts" titulo="Artigos sobre" destaque="dados." />

        {artigos.length === 0 ? (
          <Revelar className={styles.embreve}>
            <PenLine size={28} aria-hidden="true" />
            <div>
              <strong>Em breve</strong>
              <p>Estou preparando os primeiros textos sobre engenharia, análise de dados e BI.</p>
            </div>
          </Revelar>
        ) : (
          <ul className={styles.lista}>
            {artigos.map((artigo, indice) => (
              <li key={artigo.slug}>
                <Revelar atraso={indice * 0.08}>
                  <Link to={`/artigos/${artigo.slug}`} className={styles.cartao}>
                    {artigo.capa && <img src={artigo.capa} alt="" loading="lazy" decoding="async" />}
                    <div className={styles.corpo}>
                      <div className={styles.meta}>
                        <time dateTime={artigo.data}>{formatarData(artigo.data)}</time>
                        <span>
                          <Clock size={13} aria-hidden="true" /> {artigo.minutos} min de leitura
                        </span>
                      </div>
                      <h3>{artigo.titulo}</h3>
                      {artigo.resumo && <p>{artigo.resumo}</p>}
                      {artigo.tags.length > 0 && (
                        <ul className={styles.tags}>
                          {artigo.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                      )}
                      <span className={styles.ler}>
                        Ler artigo <ArrowUpRight size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Revelar>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
