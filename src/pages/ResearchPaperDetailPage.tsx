import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Code2,
  FileText,
  FlaskConical,
  GraduationCap,
  Sigma,
} from 'lucide-react'
import Reveal from '../components/animations/Reveal'
import { useLanguage } from '../context/useLanguage'
import { researchPapers } from '../data/researchPapers'
import './ResearchPaperDetailPage.css'
import MonotonicityDashboard from './MonotonicityDashboard'
import SymbolicQLearningDashboard from '../components/dashboards/SymbolicQLearningDashboard'

const labels = {
  EN: {
    back: 'All research papers',
    eyebrow: 'INDEPENDENT STUDY / SCIENTIFIC ARTICLE ANALYSIS',
    reference: 'BIBLIOGRAPHIC REFERENCE',
    source: 'Read original article',
    authors: 'Authors',
    year: 'Year',
    publication: 'Publication',
    doi: 'DOI',
    problem: 'SCIENTIFIC PROBLEM & OBJECTIVES',
    problemIntro: 'Research question and scientific objectives',
    problemText: 'This section will present the problem addressed by the authors, the research objectives, the scientific context and the contribution claimed in the original paper.',
    assumptions: 'ASSUMPTIONS & MATHEMATICAL FRAMEWORK',
    assumptionsIntro: 'Model assumptions and conditions',
    assumptionsText: 'This section will document the assumptions explicitly stated in the paper, including model hypotheses, operating conditions, constraints and theoretical requirements.',
    equations: 'MATHEMATICAL ANALYSIS & EQUATIONS',
    equationsText: 'Detailed explanation of the mathematical notation, equations, derivations, propositions and theoretical conditions. A dedicated PDF will be provided when prepared.',
    implementation: 'INDEPENDENT IMPLEMENTATION',
    architecture: 'Architecture and theory-to-code correspondence',
    implementationText: 'This section will describe the implementation methodology, software architecture, algorithmic choices and correspondence between the paper and the code.',
    validation: 'EXPERIMENTAL RESULTS & VALIDATION',
    validationText: 'This section will present the experimental protocol, evaluation metrics, comparison with the paper and validation evidence once the work has been carried out.',
    limitations: 'LIMITATIONS & NON-REPRODUCED ELEMENTS',
    limitationsIntro: 'Scope, restrictions and reproducibility boundaries',
    limitationsText: 'This section will identify the limitations of the original method and of the independent study, as well as any assumptions, experiments or results that have not been reproduced.',
    resources: 'RESEARCH RESOURCES',
    repository: 'GitHub repository',
    equationsPdf: 'Equation documentation (PDF)',
    simulationPdf: 'Simulation documentation (PDF)',
    implementationPdf: 'Implementation documentation (PDF)',
    unavailable: 'Not available yet',
    footer: 'SCIENTIFIC RIGOUR · TRANSPARENCY · REPRODUCIBILITY',
  },
  FR: {
    back: 'Tous les articles',
    eyebrow: 'ÉTUDE INDÉPENDANTE / ANALYSE D’ARTICLE SCIENTIFIQUE',
    reference: 'RÉFÉRENCE BIBLIOGRAPHIQUE',
    source: 'Consulter l’article original',
    authors: 'Auteurs',
    year: 'Année',
    publication: 'Publication',
    doi: 'DOI',
    problem: 'PROBLÉMATIQUE ET OBJECTIFS SCIENTIFIQUES',
    problemIntro: 'Question de recherche et objectifs scientifiques',
    problemText: 'Cette rubrique présentera le problème traité par les auteurs, les objectifs de recherche, le contexte scientifique et la contribution annoncée dans l’article original.',
    assumptions: 'HYPOTHÈSES ET CADRE MATHÉMATIQUE',
    assumptionsIntro: 'Hypothèses du modèle et conditions',
    assumptionsText: 'Cette rubrique documentera les hypothèses explicitement formulées dans l’article : hypothèses de modélisation, conditions de fonctionnement, contraintes et exigences théoriques.',
    equations: 'ANALYSE MATHÉMATIQUE ET ÉQUATIONS',
    equationsText: 'Explication détaillée des notations, équations, dérivations, propositions et conditions théoriques. Un PDF dédié sera ajouté lorsqu’il sera préparé.',
    implementation: 'IMPLÉMENTATION INDÉPENDANTE',
    architecture: 'Architecture et correspondance théorie-code',
    implementationText: 'Cette rubrique décrira la méthodologie d’implémentation, l’architecture logicielle, les choix algorithmiques et la correspondance entre l’article et le code.',
    validation: 'RÉSULTATS EXPÉRIMENTAUX ET VALIDATION',
    validationText: 'Cette rubrique présentera le protocole expérimental, les métriques d’évaluation, la comparaison avec l’article et les éléments de validation lorsque le travail aura été réalisé.',
    limitations: 'LIMITATIONS ET ÉLÉMENTS NON REPRODUITS',
    limitationsIntro: 'Périmètre, restrictions et limites de reproductibilité',
    limitationsText: 'Cette rubrique identifiera les limites de la méthode originale et de l’étude indépendante, ainsi que les hypothèses, expériences ou résultats qui n’auront pas été reproduits.',
    resources: 'RESSOURCES SCIENTIFIQUES',
    repository: 'Dépôt GitHub',
    equationsPdf: 'Documentation des équations (PDF)',
    simulationPdf: 'Documentation de simulation (PDF)',
    implementationPdf: 'Documentation de l’implémentation (PDF)',
    unavailable: 'Pas encore disponible',
    footer: 'RIGUEUR SCIENTIFIQUE · TRANSPARENCE · REPRODUCTIBILITÉ',
  },
}

function ResearchPaperDetailPage() {
  const { slug } = useParams()
  const { language, setLanguage } = useLanguage()
  const t = labels[language]
  const paper = researchPapers.find((item) => item.slug === slug)

  if (!paper) return <Navigate to="/research-paper-implementations" replace />

  if (paper.id === 'paper-02') return <MonotonicityDashboard />
  if (paper.id === 'paper-04') {
    return <SymbolicQLearningDashboard backTo="/research-paper-implementations" />
  }

  const sections = [
    {
      id: 'problem',
      title: t.problem,
      icon: GraduationCap,
      intro: t.problemIntro,
      description: t.problemText,
      featured: true,
    },
    {
      id: 'assumptions',
      title: t.assumptions,
      icon: BookOpen,
      intro: t.assumptionsIntro,
      description: t.assumptionsText,
      featured: true,
    },
    {
      id: 'equations',
      title: t.equations,
      icon: Sigma,
      description: t.equationsText,
    },
    {
      id: 'implementation',
      title: t.implementation,
      icon: Code2,
      intro: t.architecture,
      description: t.implementationText,
    },
    {
      id: 'validation',
      title: t.validation,
      icon: FlaskConical,
      description: t.validationText,
    },
    {
      id: 'limitations',
      title: t.limitations,
      icon: FileText,
      intro: t.limitationsIntro,
      description: t.limitationsText,
      featured: true,
    },
  ]

  const resources = [
    { label: t.repository, url: paper.repositoryUrl, icon: Code2 },
    { label: t.equationsPdf, url: paper.equationsPdf, icon: Sigma },
    { label: t.simulationPdf, url: paper.simulationPdf, icon: FlaskConical },
    { label: t.implementationPdf, url: paper.implementationPdf, icon: FileText },
  ]

  return (
    <main className="paper-detail-page">
      <header className="paper-detail-header">
        <Link className="paper-detail-brand" to="/">
          <span className="paper-detail-brand-mark">KA<span>.</span></span>
          <span>ENGINEERING RESEARCH</span>
        </Link>
        <div className="paper-detail-actions">
          <button
            className="paper-detail-language"
            onClick={() => setLanguage(language === 'EN' ? 'FR' : 'EN')}
            aria-label="Language"
            type="button"
          >
            {language === 'EN' ? 'FR' : 'EN'}
          </button>
          <Link className="paper-detail-back" to="/research-paper-implementations">
            <ArrowLeft size={15} />
            {t.back}
          </Link>
        </div>
      </header>

      <section className="paper-detail-hero">
        <Reveal>
          <div className="paper-detail-eyebrow">
            <BookOpen size={15} />
            {t.eyebrow}
          </div>
          <div className="paper-detail-number">{paper.number} / 06</div>
          <h1>{paper.title}</h1>
        </Reveal>
      </section>

      <div className="paper-detail-layout">
        <aside className="paper-detail-index">
          <span>{language === 'FR' ? 'CONTENU' : 'CONTENTS'}</span>
          {sections.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {section.title}
            </a>
          ))}
          <a href="#resources">
            <span>07</span>
            {t.resources}
          </a>
        </aside>

        <div className="paper-detail-content">
          <Reveal>
            <section className="paper-detail-section paper-detail-reference">
              <span className="paper-detail-label">{t.reference}</span>
              <dl>
                <div><dt>{t.authors}</dt><dd>{paper.authors ?? '—'}</dd></div>
                <div><dt>{t.year}</dt><dd>{paper.year ?? '—'}</dd></div>
                <div><dt>{t.publication}</dt><dd>{paper.publication ?? '—'}</dd></div>
                <div><dt>{t.doi}</dt><dd>{paper.doi ?? '—'}</dd></div>
              </dl>
              {paper.sourceUrl && (
                <a className="paper-detail-resource" href={paper.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <BookOpen size={16} /> {t.source} <ArrowUpRight size={14} />
                </a>
              )}
            </section>
          </Reveal>

          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <Reveal key={section.id} delay={index * 0.045}>
                <section
                  className={`paper-detail-section${section.featured ? ' paper-detail-section-featured' : ''}`}
                  id={section.id}
                >
                  <span className="paper-detail-label">
                    <Icon size={15} />
                    {section.title}
                  </span>

                  {section.featured ? (
                    <Reveal className={`paper-detail-focus paper-detail-focus-${section.id}`} delay={0.08} y={14}>
                      {section.intro && <h3>{section.intro}</h3>}
                      <p>{section.description}</p>
                    </Reveal>
                  ) : (
                    <>
                      {section.intro && <h3 className="paper-detail-subheading">{section.intro}</h3>}
                      <p>{section.description}</p>
                    </>
                  )}
                </section>
              </Reveal>
            )
          })}

          <Reveal>
            <section className="paper-detail-section paper-detail-resources" id="resources">
              <span className="paper-detail-label">{t.resources}</span>
              <div className="paper-detail-resource-grid">
                {resources.map((resource) => {
                  const Icon = resource.icon
                  return (
                    <div className="paper-detail-resource-card" key={resource.label}>
                      <Icon size={18} />
                      <span>{resource.label}</span>
                      {resource.url ? (
                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                          {language === 'FR' ? 'Ouvrir' : 'Open'}
                          <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <span className="paper-detail-resource-unavailable">
                          {t.unavailable}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <footer className="paper-detail-footer">
        <Link to="/research-paper-implementations"><ArrowLeft size={14} /> {t.back}</Link>
        <span>{t.footer}</span>
        <span>© {new Date().getFullYear()} KHOURDOUCH AMINE</span>
      </footer>
    </main>
  )
}

export default ResearchPaperDetailPage
