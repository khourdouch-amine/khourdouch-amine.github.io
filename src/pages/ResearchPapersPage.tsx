import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react'
import Reveal from '../components/animations/Reveal'
import { useLanguage } from '../context/useLanguage'
import { researchPapers } from '../data/researchPapers'
import './ResearchPapersPage.css'

const labels = {
  EN: {
    eyebrow: 'INDEPENDENT RESEARCH / SCIENTIFIC ARTICLE STUDIES',
    title: 'Scientific Article Studies',
    subtitle: 'Scientific Analysis · Critical Study · Independent Reproducibility',
    intro: 'An independent study of six published scientific papers. Each study examines the original problem, assumptions, mathematical framework, proposed methods, experimental evidence and limitations.',
    back: 'Back to portfolio',
    count: 'SCIENTIFIC ARTICLE STUDIES',
    details: 'Explore each study',
    reference: 'BIBLIOGRAPHIC REFERENCE',
    source: 'Original article',
    missing: 'Bibliographic information to be completed',
    footer: 'SCIENTIFIC RIGOUR · TRANSPARENCY · REPRODUCIBILITY',
  },
  FR: {
    eyebrow: 'RECHERCHE INDÉPENDANTE / ÉTUDES D’ARTICLES SCIENTIFIQUES',
    title: 'Scientific Article Studies',
    subtitle: 'Analyse scientifique · Étude critique · Reproductibilité indépendante',
    intro: 'Une étude indépendante de six articles scientifiques publiés. Chaque étude examine la problématique originale, les hypothèses, le cadre mathématique, les méthodes proposées, les éléments expérimentaux et les limitations.',
    back: 'Retour au portfolio',
    count: 'ÉTUDES D’ARTICLES SCIENTIFIQUES',
    details: 'Consulter chaque étude',
    reference: 'RÉFÉRENCE BIBLIOGRAPHIQUE',
    source: 'Article original',
    missing: 'Informations bibliographiques à compléter',
    footer: 'RIGUEUR SCIENTIFIQUE · TRANSPARENCE · REPRODUCTIBILITÉ',
  },
}

function ResearchPapersPage() {
  const { language, setLanguage } = useLanguage()
  const t = labels[language]

  return (
    <main className="research-papers-page">
      <header className="research-papers-header">
        <Link className="research-papers-brand" to="/">
          <span className="research-papers-brand-mark">KA<span>.</span></span>
          <span>ENGINEERING RESEARCH</span>
        </Link>

        <div className="research-papers-header-actions">
          <button
            className="research-papers-language"
            onClick={() => setLanguage(language === 'EN' ? 'FR' : 'EN')}
            aria-label="Change language"
            type="button"
          >
            {language === 'EN' ? 'FR' : 'EN'}
          </button>
          <Link className="research-papers-back" to="/">
            <ArrowLeft size={15} />
            {t.back}
          </Link>
        </div>
      </header>

      <section className="research-papers-hero">
        <div className="research-papers-hero-content">
          <Reveal>
            <div className="research-papers-eyebrow">
              <BookOpen size={15} />
              {t.eyebrow}
            </div>
            <h1>{t.title}</h1>
            <p className="research-papers-subtitle">{t.subtitle}</p>
            <p className="research-papers-intro">{t.intro}</p>
            <div className="research-papers-count">
              <strong>{String(researchPapers.length).padStart(2, '0')}</strong>
              <span>{t.count}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="research-papers-list">
        {researchPapers.map((paper, index) => (
          <Reveal key={paper.id} delay={index * 0.09}>
            <article className="research-paper-card">
              <div className="research-paper-topline">
                <span className="research-paper-number">
                  {paper.number} / 06
                </span>
                <span className="research-paper-reference">
                  {t.reference}
                </span>
              </div>

              <div className="research-paper-heading">
                <h2>{paper.title}</h2>
                <p className="research-paper-authors">
                  {paper.authors ?? t.missing}
                  {paper.year ? ` · ${paper.year}` : ''}
                </p>
              </div>

              <div className="research-paper-bottom">
                <div className="research-paper-tools">
                  <span className="research-paper-label">
                    {t.details}
                  </span>
                  <div className="research-paper-tags">
                    {paper.publication && <span>{paper.publication}</span>}
                    {paper.doi && <span>DOI: {paper.doi}</span>}
                  </div>
                </div>

                <div className="research-paper-actions">
                  {paper.sourceUrl && (
                    <a
                      className="research-paper-repo"
                      href={paper.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BookOpen size={15} />
                      {t.source}
                      <ArrowUpRight size={14} />
                    </a>
                  )}

                  <Link
                    className="research-paper-repo research-paper-details-link"
                    to={
                      paper.id === 'paper-04'
                        ? '/research/symbolic-q-learning'
                        : `/research-paper-implementations/${paper.slug}`
                    }
                  >
                    {t.details}
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <footer className="research-papers-footer">
        <Link to="/">
          <ArrowLeft size={14} />
          {t.back}
        </Link>
        <span>{t.footer}</span>
        <span>© {new Date().getFullYear()} KHOURDOUCH AMINE</span>
      </footer>
    </main>
  )
}

export default ResearchPapersPage
