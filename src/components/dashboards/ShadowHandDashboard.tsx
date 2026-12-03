import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Code2,
  Cpu,
    FlaskConical,
  Gauge,
  Hand,
  Menu,
  Network,
  ShieldCheck,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useLanguage } from '../../context/useLanguage'
import './ShadowHandDashboard.css'

const sections = [
  { id: 'sh-overview', en: 'Overview', fr: 'Vue d’ensemble' },
  { id: 'sh-geometry', en: 'Grasp geometry', fr: 'Géométrie' },
  { id: 'sh-static', en: 'Static feasibility', fr: 'Faisabilité statique' },
  { id: 'sh-control', en: 'Robust control', fr: 'Commande robuste' },
  { id: 'sh-dynamics', en: 'Dynamic tests', fr: 'Essais dynamiques' },
  { id: 'sh-analysis', en: 'Analysis', fr: 'Analyse' },
  { id: 'sh-repro', en: 'Reproducibility', fr: 'Reproductibilité' },
]

const postureData = [
  { name: 'No contacts', value: 145, color: '#71859a' },
  { name: 'Collisions', value: 223, color: '#ff8c83' },
  { name: 'Solver rejected', value: 108, color: '#f0bd72' },
  { name: 'Strict feasible', value: 24, color: '#50d9c4' },
]

const trackingData = [
  { metric: 'Position RMS', nominal: 11.0405, robust: 11.1743 },
  { metric: 'Orientation RMS', nominal: 3.0465, robust: 3.0711 },
]

const effortData = [
  { metric: 'Peak norm', nominal: 0.020214, robust: 0.018846 },
  { metric: 'RMS norm', nominal: 0.002325, robust: 0.002255 },
]

const perturbationData = [
  { delta: '−4 mm', pole: '−0.81196', source: 'robust_lmi_scenarios.csv' },
  { delta: '−2 mm', pole: '−0.81196', source: 'robust_lmi_scenarios.csv' },
  { delta: '0 mm', pole: '−0.82603', source: 'controller_summary.json / geometric_robustness.csv' },
  { delta: '+2 mm', pole: 'À vérifier', source: 'Valeur non reprise ici' },
  { delta: '+5 mm', pole: '−0.82603', source: 'controller_summary.json' },
]

function ShadowHandDashboard() {
  const { language } = useLanguage()
  const isFr = language === 'FR'
  const [menuOpen, setMenuOpen] = useState(false)
  const [comparison, setComparison] = useState<'tracking' | 'effort'>('tracking')

  const t = {
    back: isFr ? 'Retour au portfolio' : 'Back to portfolio',
    eyebrow: isFr
      ? 'ÉTUDE EXPÉRIMENTALE · ROBOTIQUE DEXTRE · 2026'
      : 'EXPERIMENTAL STUDY · DEXTEROUS ROBOTICS · 2026',
    status: isFr ? 'PROTOTYPE DE RECHERCHE' : 'RESEARCH PROTOTYPE',
    title: isFr
      ? 'Préhension dextre robuste'
      : 'Robust Dexterous Grasping',
    intro: isFr
      ? 'Étude exploratoire indépendante de la géométrie des prises, de l’équilibre statique, de la synthèse LMI d’un contrôleur planaire et de l’évaluation dynamique d’une Shadow Hand simulée.'
      : 'An independent exploratory study of grasp geometry, static equilibrium, planar LMI controller synthesis and dynamic evaluation of a simulated Shadow Hand.',
    explore: isFr ? 'Explorer les résultats' : 'Explore the results',
    repository: isFr ? 'Dépôt GitHub' : 'GitHub repository',
    platform: isFr ? 'Plateforme expérimentale' : 'Experimental platform',
    overview: isFr ? '01 / SYNTHÈSE' : '01 / OVERVIEW',
    overviewTitle: isFr ? 'De la géométrie au comportement dynamique' : 'From grasp geometry to dynamic behavior',
    overviewText: isFr
      ? 'Le travail examine plusieurs niveaux de validation qui ne doivent pas être confondus : contacts géométriques, équilibre statique, faisabilité des forces actionneurs, commande robuste d’un modèle réduit et comportement dynamique simulé.'
      : 'The study examines several validation layers that must remain distinct: geometric contacts, static equilibrium, actuator-force feasibility, robust control of a reduced model and simulated dynamic behavior.',
    findings: isFr ? 'Résultats clés' : 'Key findings',
    geometry: isFr ? '02 / GÉOMÉTRIE DE PRÉHENSION' : '02 / GRASP GEOMETRY',
    geometryTitle: isFr ? 'Carte de préhension et incertitude géométrique' : 'Grasp map and geometric uncertainty',
    geometryText: isFr
      ? 'Le modèle planaire utilise deux contacts et une carte de préhension 3 × 4. Le paramètre δ représente une perturbation géométrique du bras de levier du second contact.'
      : 'The planar model uses two contacts and a 3 × 4 grasp map. Parameter δ represents a geometric perturbation of the second contact moment arm.',
    contactModel: isFr ? 'Modèle de contacts planaires' : 'Planar contact model',
    graspMap: isFr ? 'Carte de préhension' : 'Grasp map',
    nullspace: isFr ? 'Base du noyau' : 'Null-space basis',
    forceDecomp: isFr ? 'Décomposition des forces' : 'Force decomposition',
    static: isFr ? '03 / FAISABILITÉ STATIQUE' : '03 / STATIC FEASIBILITY',
    staticTitle: isFr ? 'Filtrage de 500 configurations candidates' : 'Filtering 500 candidate configurations',
    staticText: isFr
      ? 'Un échantillonnage de postures articulaires a été suivi de tests de contact, de collision et d’équilibre statique strict. Les 24 configurations retenues ont ensuite été évaluées dynamiquement.'
      : 'Joint-posture sampling was followed by contact, collision and strict static-equilibrium checks. The 24 retained configurations were subsequently evaluated dynamically.',
    postureOutcomes: isFr ? 'Résultats de l’exploration' : 'Posture search outcomes',
    postureNote: isFr
      ? 'Répartition des 500 postures explorées avec la graine 42. Les catégories décrivent les issues enregistrées par le protocole.'
      : 'Distribution of the 500 postures explored with seed 42. Categories describe outcomes recorded by the implemented protocol.',
    control: isFr ? '04 / SYNTHÈSE DE COMMANDE' : '04 / CONTROL SYNTHESIS',
    controlTitle: isFr ? 'Retour d’état robuste par contraintes LMI' : 'Robust state feedback through LMI constraints',
    controlText: isFr
      ? 'La synthèse concerne un modèle planaire réduit à six états. Les matrices de masse et d’amortissement sont synthétiques : les résultats ne constituent donc pas une identification dynamique de la Shadow Hand.'
      : 'The synthesis concerns a six-state reduced planar model. The mass and damping matrices are synthetic; these results therefore do not constitute dynamic identification of the Shadow Hand.',
    stateModel: isFr ? 'État du système' : 'System state',
    dynamics: isFr ? 'Modèle d’état' : 'State-space model',
    controller: isFr ? 'Loi de commande' : 'Control law',
    constraints: isFr ? 'Régions de pôles et contraintes' : 'Pole regions and constraints',
    lmiStatus: isFr ? 'Synthèse numérique' : 'Numerical synthesis',
    lmiCaution: isFr
      ? 'Les fichiers de résultats disponibles présentent des valeurs de pôles différentes selon leur provenance. Elles sont donc conservées séparément ci-dessous et doivent faire l’objet d’une vérification de traçabilité avant toute conclusion comparative.'
      : 'Available result files report different pole values depending on their provenance. They are therefore kept separate below and require provenance verification before any comparative conclusion.',
    dynamicsTitle: isFr ? '05 / ÉVALUATION DYNAMIQUE MuJoCo' : '05 / MuJoCo DYNAMIC EVALUATION',
    dynamicHeading: isFr ? 'Une validation opérationnelle à horizon court' : 'Short-horizon operational evaluation',
    dynamicText: isFr
      ? 'Les 24 candidats statiquement faisables ont été simulés pendant une seconde chacun. Deux ont satisfait les critères opérationnels implémentés dans le protocole.'
      : 'All 24 statically feasible candidates were simulated for one second each. Two passed the operational criteria implemented in the protocol.',
    bestCandidate: isFr ? 'Meilleur candidat observé' : 'Best observed candidate',
    secondCandidate: isFr ? 'Second candidat retenu' : 'Second passing candidate',
    dynamicCaution: isFr
      ? 'Le terme « stable » désigne ici uniquement le passage des critères opérationnels codés pour cette expérience. Il ne constitue pas une preuve générale de stabilité ni une validation physique.'
      : 'Here, “stable” refers only to passing the operational criteria coded for this experiment. It is not a general stability proof or physical validation.',
    analysis: isFr ? '06 / ANALYSE DES RÉSULTATS' : '06 / RESULTS ANALYSIS',
    analysisTitle: isFr ? 'Suivi et effort de commande : un compromis mesuré' : 'Tracking and control effort: a measured trade-off',
    analysisText: isFr
      ? 'Pour la ligne documentée à δ = −4 mm, les métriques RMS du suivi sont légèrement supérieures avec le contrôleur robuste, tandis que les normes maximale et RMS de l’effort diminuent.'
      : 'For the documented δ = −4 mm row, RMS tracking metrics are slightly higher with the robust controller, while peak and RMS control-effort norms decrease.',
    tracking: isFr ? 'Erreur de suivi RMS' : 'RMS tracking error',
    effort: isFr ? 'Effort de commande' : 'Control effort',
    nominal: isFr ? 'Nominal' : 'Nominal',
    robust: isFr ? 'Robuste' : 'Robust',
    comparisonNote: isFr
      ? 'Les graphiques reprennent uniquement la ligne δ = −4 mm disponible dans les tableaux comparatifs. Les valeurs de position sont en mm, celles d’orientation en degrés. Les efforts sont des normes dans les unités du modèle réduit.'
      : 'Charts use only the δ = −4 mm row available in the comparison tables. Position values are in mm and orientation values in degrees. Effort values are norms in the reduced-model units.',
    limitations: isFr ? 'Limites scientifiques' : 'Scientific limitations',
    limitationsTitle: isFr ? 'Ce que cette étude ne démontre pas' : 'What this study does not establish',
    future: isFr ? 'Perspectives' : 'Future directions',
    reproducibility: isFr ? '07 / REPRODUCTIBILITÉ' : '07 / REPRODUCIBILITY',
    reproducibilityTitle: isFr ? 'Code, environnement et référence scientifique' : 'Code, environment and scientific reference',
    run: isFr ? 'Commande principale' : 'Main command',
    paper: isFr ? 'Article de référence' : 'Reference paper',
    repo: isFr ? 'Dépôt du projet' : 'Project repository',
    source: isFr ? 'Ressources et provenance' : 'Resources and provenance',
    footer: isFr
      ? 'Étude exploratoire indépendante · Shadow Hand · MuJoCo · 2026'
      : 'Independent exploratory study · Shadow Hand · MuJoCo · 2026',
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <main className="sh-dashboard" id="top">
      <div className="sh-ambient sh-ambient-a" />
      <div className="sh-ambient sh-ambient-b" />

      <header className="sh-topbar">
        <Link className="sh-brand" to="/">
          <span className="sh-brand-mark"><Hand size={17} /></span>
          <span>SHADOW<span>LAB</span></span>
          <small>RESEARCH / 016</small>
        </Link>

        <nav className={`sh-nav ${menuOpen ? 'sh-nav-open' : ''}`} aria-label={isFr ? 'Navigation du projet' : 'Project navigation'}>
          {sections.map((section) => (
            <button key={section.id} onClick={() => scrollTo(section.id)}>
              {isFr ? section.fr : section.en}
            </button>
          ))}
        </nav>

        <div className="sh-top-actions">
          <span className="sh-language-indicator">{language}</span>
          <button
            className="sh-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <div className="sh-content">
        <section className="sh-hero" id="sh-overview">
          <motion.div
            className="sh-hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/" className="sh-back"><ArrowLeft size={14} /> {t.back}</Link>
            <div className="sh-eyebrow"><span />{t.eyebrow}</div>
            <div className="sh-title-line">
              <h1>SHADOW<span>LAB</span></h1>
              <span className="sh-status"><i />{t.status}</span>
            </div>
            <h2>{t.title}</h2>
            <p className="sh-hero-intro">{t.intro}</p>
            <div className="sh-hero-actions">
              <button className="sh-primary-button" onClick={() => scrollTo('sh-static')}>
                {t.explore} <ArrowUpRight size={16} />
              </button>
              <a className="sh-secondary-button" href="https://github.com/khourdouch-amine/shadow-hand-robust-grasping-mujoco" target="_blank" rel="noreferrer">
                <Code2 size={16} /> {t.repository}
              </a>
            </div>
            <div className="sh-hero-meta">
              <span><Cpu size={14} /> MuJoCo · Shadow Hand E3M5</span>
              <span><Activity size={14} /> 24 DoF · 20 actuators</span>
              <span><FlaskConical size={14} /> Experimental study</span>
            </div>
          </motion.div>

          <motion.div
            className="sh-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <div className="sh-image-frame">
              <div className="sh-image-topline">
                <span><span className="sh-live-dot" /> {t.platform}</span>
                <span>MODEL / E3M5</span>
              </div>
              <img
                src="/projects/shadow-hand/shadow_hand.png"
                alt={isFr ? 'Modèle robotique Shadow Hand utilisé dans le projet' : 'Shadow Hand robotic model used in the project'}
              />
              <div className="sh-image-caption">
                <span>SHADOW DEXTEROUS HAND</span>
                <span>SIMULATION ASSET</span>
              </div>
            </div>
          </motion.div>

          <div className="sh-hero-metrics">
            <div><strong>500</strong><span>{isFr ? 'postures explorées' : 'postures explored'}</span><small>Seed 42</small></div>
            <div><strong>24</strong><span>{isFr ? 'candidats statiques' : 'static candidates'}</span><small>4.8% of trials</small></div>
            <div><strong>2</strong><span>{isFr ? 'critères dynamiques satisfaits' : 'dynamic operational passes'}</span><small>24 simulated</small></div>
            <div><strong>2.567 <i>mm</i></strong><span>{isFr ? 'déplacement maximal du meilleur candidat' : 'best candidate maximum displacement'}</span><small>1-second simulation</small></div>
          </div>
        </section>

        <section className="sh-section" id="sh-overview-detail">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.overview}</span><h2>{t.overviewTitle}</h2></div>
            <p>{t.overviewText}</p>
          </div>

          <div className="sh-overview-grid">
            <article className="sh-feature-card sh-feature-main">
              <span className="sh-feature-icon"><Network size={20} /></span>
              <span className="sh-card-index">01 / GEOMETRY</span>
              <h3>{isFr ? 'Contacts et équilibre' : 'Contacts and equilibrium'}</h3>
              <p>{isFr ? 'Étude d’une carte de préhension planaire, de son noyau et des conditions d’équilibre des forces et moments.' : 'Study of a planar grasp map, its null space and force-and-moment equilibrium conditions.'}</p>
            </article>
            <article className="sh-feature-card">
              <span className="sh-feature-icon"><ShieldCheck size={20} /></span>
              <span className="sh-card-index">02 / CONTROL</span>
              <h3>{isFr ? 'Commande par LMI' : 'LMI-based control'}</h3>
              <p>{isFr ? 'Synthèse d’un retour d’état sur un modèle planaire réduit avec contraintes régionales de pôles.' : 'State-feedback synthesis on a reduced planar model with regional pole constraints.'}</p>
            </article>
            <article className="sh-feature-card">
              <span className="sh-feature-icon"><Workflow size={20} /></span>
              <span className="sh-card-index">03 / DYNAMICS</span>
              <h3>{isFr ? 'Évaluation MuJoCo' : 'MuJoCo evaluation'}</h3>
              <p>{isFr ? 'Simulation à horizon court des prises statiquement faisables et mesure du déplacement de l’objet.' : 'Short-horizon simulation of statically feasible grasps and measurement of object displacement.'}</p>
            </article>
          </div>

          <div className="sh-finding-strip">
            <div><strong>4.8%</strong><span>{isFr ? 'des postures sont strictement faisables' : 'of postures are strictly feasible'}</span></div>
            <div><strong>8.33%</strong><span>{isFr ? 'des candidats statiques passent les critères dynamiques' : 'of static candidates pass dynamic criteria'}</span></div>
            <div><strong>1.0 s</strong><span>{isFr ? 'durée simulée par candidat retenu' : 'simulation duration per retained candidate'}</span></div>
          </div>
        </section>

        <section className="sh-section" id="sh-geometry">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.geometry}</span><h2>{t.geometryTitle}</h2></div>
            <p>{t.geometryText}</p>
          </div>

          <div className="sh-geometry-layout">
            <article className="sh-panel sh-contact-panel">
              <div className="sh-panel-heading"><span>{t.contactModel}</span><small>PLANAR / 2 CONTACTS</small></div>
              <svg className="sh-contact-svg" viewBox="0 0 620 330" role="img" aria-label="Planar two-contact grasp geometry diagram">
                <defs>
                  <marker id="sh-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#50d9c4" strokeWidth="1.2" /></marker>
                  <marker id="sh-arrow-amber" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#f0bd72" strokeWidth="1.2" /></marker>
                </defs>
                <line x1="70" y1="165" x2="550" y2="165" stroke="rgba(160,190,210,.22)" strokeDasharray="5 7" />
                <line x1="310" y1="35" x2="310" y2="295" stroke="rgba(160,190,210,.22)" strokeDasharray="5 7" />
                <circle cx="310" cy="165" r="94" fill="rgba(80,217,196,.045)" stroke="#50d9c4" strokeWidth="2" />
                <circle cx="310" cy="165" r="4" fill="#edf7fb" />
                <path d="M216 165 L160 165 L126 125" fill="none" stroke="#7ea8ff" strokeWidth="5" strokeLinecap="round" />
                <path d="M404 165 L460 165 L494 205" fill="none" stroke="#b39aff" strokeWidth="5" strokeLinecap="round" />
                <circle cx="216" cy="165" r="7" fill="#7ea8ff" stroke="#dceaff" strokeWidth="2" />
                <circle cx="404" cy="165" r="7" fill="#b39aff" stroke="#f0eaff" strokeWidth="2" />
                <line x1="216" y1="165" x2="216" y2="94" stroke="#50d9c4" strokeWidth="2" markerEnd="url(#sh-arrow)" />
                <line x1="404" y1="165" x2="404" y2="236" stroke="#f0bd72" strokeWidth="2" markerEnd="url(#sh-arrow-amber)" />
                <path d="M310 165 L310 70" stroke="rgba(237,247,251,.6)" strokeWidth="1.2" />
                <path d="M310 165 L405 165" stroke="rgba(237,247,251,.6)" strokeWidth="1.2" />
                <text x="310" y="52" textAnchor="middle" fill="#91a8bd" fontSize="12">y</text>
                <text x="422" y="157" fill="#91a8bd" fontSize="12">x</text>
                <text x="178" y="82" fill="#7ea8ff" fontSize="12">Contact 1</text>
                <text x="421" y="263" fill="#b39aff" fontSize="12">Contact 2</text>
                <text x="310" y="185" textAnchor="middle" fill="#edf7fb" fontSize="11">Object</text>
                <text x="310" y="312" textAnchor="middle" fill="#91a8bd" fontSize="10">Schematic planar representation · not a MuJoCo render</text>
              </svg>
              <div className="sh-legend">
                <span><i className="sh-dot-blue" /> Contact 1</span>
                <span><i className="sh-dot-violet" /> Contact 2</span>
                <span><i className="sh-dot-teal" /> Reference axes</span>
              </div>
            </article>

            <article className="sh-panel sh-equation-panel">
              <div className="sh-panel-heading"><span>{t.graspMap}</span><small>3 × 4 MATRIX</small></div>
              <div className="sh-equation-block">
                <div className="sh-equation-label">G(δ) =</div>
                <div className="sh-matrix">
                  <span>0</span><span>−1</span><span>0</span><span>1</span>
                  <span>1</span><span>0</span><span>−1</span><span>0</span>
                  <span>r₀</span><span>0</span><span>r₀</span><span>δ</span>
                </div>
              </div>
              <p className="sh-equation-explain">
                {isFr
                  ? 'r₀ = 17,5 mm ; δ ∈ [−4, +5] mm. La matrice relie les forces de contact au torseur planaire résultant.'
                  : 'r₀ = 17.5 mm; δ ∈ [−4, +5] mm. The matrix maps contact forces to the resulting planar wrench.'}
              </p>
              <div className="sh-equation-divider" />
              <span className="sh-equation-label">{t.nullspace}</span>
              <div className="sh-formula-small">
                n<sub>G</sub>(δ) = 1 / √(2δ² + 8r₀²) ·
                <span className="sh-vector">[ δ, −2r₀, δ, −2r₀ ]<sup>T</sup></span>
              </div>
              <p className="sh-equation-explain">
                {isFr
                  ? 'Le noyau décrit une direction de redistribution interne des forces qui ne modifie pas le torseur résultant.'
                  : 'The null space describes an internal force redistribution direction that does not change the resulting wrench.'}
              </p>
            </article>
          </div>

          <div className="sh-formula-banner">
            <div><span>{t.forceDecomp}</span><strong>f = G†w + λ n<sub>G</sub></strong></div>
            <p>{isFr ? 'Décomposition conceptuelle des forces de contact : une composante associée au torseur demandé et une composante interne dans le noyau.' : 'Conceptual decomposition of contact forces: a component associated with the requested wrench and an internal component in the null space.'}</p>
          </div>
        </section>

        <section className="sh-section" id="sh-static">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.static}</span><h2>{t.staticTitle}</h2></div>
            <p>{t.staticText}</p>
          </div>

          <div className="sh-protocol-row">
            <div><span>01</span><strong>500</strong><small>{isFr ? 'postures générées' : 'generated postures'}</small></div>
            <div><span>02</span><strong>24</strong><small>{isFr ? 'articulations considérées' : 'joints considered'}</small></div>
            <div><span>03</span><strong>24</strong><small>{isFr ? 'candidats statiques stricts' : 'strict static candidates'}</small></div>
            <div><span>04</span><strong>1 s</strong><small>{isFr ? 'par simulation dynamique' : 'per dynamic simulation'}</small></div>
          </div>

          <div className="sh-chart-layout">
            <article className="sh-panel sh-chart-panel">
              <div className="sh-panel-heading"><span>{t.postureOutcomes}</span><small>500 TRIALS · SEED 42</small></div>
              <div className="sh-chart">
                <ResponsiveContainer width="100%" height={290}>
                  <BarChart data={postureData} margin={{ top: 12, right: 8, left: 0, bottom: 6 }}>
                    <CartesianGrid stroke="rgba(145,168,189,.12)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#91a8bd', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#91a8bd', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#102638', border: '1px solid rgba(145,168,189,.2)', borderRadius: 9, color: '#edf5fb' }} />
                    <Bar dataKey="value" name={isFr ? 'Postures' : 'Postures'} radius={[5, 5, 0, 0]}>
                      {postureData.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="sh-chart-note">{t.postureNote}</p>
            </article>

            <article className="sh-panel sh-outcome-panel">
              <div className="sh-panel-heading"><span>{isFr ? 'Bilan du filtrage' : 'Filtering summary'}</span><small>SEARCH STATISTICS</small></div>
              <div className="sh-outcome-list">
                {postureData.map((item) => (
                  <div className="sh-outcome-row" key={item.name}>
                    <div className="sh-outcome-label"><i style={{ background: item.color }} /><span>{item.name}</span><strong>{item.value}</strong></div>
                    <div className="sh-progress-track"><span style={{ width: `${item.value / 500 * 100}%`, background: item.color }} /></div>
                    <small>{(item.value / 5).toFixed(1)}%</small>
                  </div>
                ))}
              </div>
              <div className="sh-static-conclusion">
                <CheckCircle2 size={19} />
                <div>
                  <strong>24 / 500 = 4.8%</strong>
                  <p>{isFr ? 'Configurations satisfaisant les vérifications statiques strictes implémentées.' : 'Configurations satisfying the implemented strict static checks.'}</p>
                </div>
              </div>
            </article>
          </div>

          <div className="sh-method-callout">
            <CircleAlert size={18} />
            <p>{isFr
              ? 'La faisabilité statique dépend des contacts détectés par MuJoCo et des tests numériques implémentés. Elle ne garantit ni la faisabilité des forces actionneurs dans tous les cas, ni la stabilité dynamique.'
              : 'Static feasibility depends on contacts detected by MuJoCo and the implemented numerical checks. It does not guarantee actuator-force feasibility in every case or dynamic stability.'}</p>
          </div>
        </section>

        <section className="sh-section" id="sh-control">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.control}</span><h2>{t.controlTitle}</h2></div>
            <p>{t.controlText}</p>
          </div>

          <div className="sh-model-grid">
            <article className="sh-panel sh-model-card">
              <div className="sh-panel-heading"><span>{t.stateModel}</span><small>6 STATES</small></div>
              <div className="sh-state-vector">
                x = <span>[ p<sub>x</sub>, p<sub>y</sub>, θ, v<sub>x</sub>, v<sub>y</sub>, ω ]<sup>T</sup></span>
              </div>
              <p>{isFr ? 'Position, orientation, vitesses linéaires et vitesse angulaire du corps plan.' : 'Planar body position, orientation, linear velocities and angular velocity.'}</p>
              <div className="sh-model-parameter"><span>M</span><strong>diag(0.10, 0.10, 0.002)</strong><small>{isFr ? 'Matrice de masse synthétique' : 'Synthetic mass matrix'}</small></div>
              <div className="sh-model-parameter"><span>C</span><strong>diag(0.20, 0.20, 0.004)</strong><small>{isFr ? 'Matrice d’amortissement synthétique' : 'Synthetic damping matrix'}</small></div>
            </article>

            <article className="sh-panel sh-model-card">
              <div className="sh-panel-heading"><span>{t.dynamics}</span><small>REDUCED PLANAR MODEL</small></div>
              <div className="sh-equation-math">
                A = <span className="sh-bracket-matrix">[ 0&nbsp;&nbsp; I<br />0&nbsp; −M<sup>−1</sup>C ]</span>
              </div>
              <div className="sh-equation-math">
                B(δ) = <span className="sh-bracket-matrix">[ 0<br />s M<sup>−1</sup> G(δ) G(0)<sup>†</sup> ]</span>
              </div>
              <p>{isFr ? 'Le modèle est un modèle réduit de commande et ne reproduit pas la dynamique non linéaire complète de la main et de l’objet.' : 'This is a reduced control model; it does not reproduce the complete nonlinear dynamics of the hand and object.'}</p>
            </article>

            <article className="sh-panel sh-model-card sh-controller-card">
              <div className="sh-panel-heading"><span>{t.controller}</span><small>STATE FEEDBACK</small></div>
              <div className="sh-controller-equation">u = −Kx</div>
              <div className="sh-controller-equation">K = YP<sup>−1</sup></div>
              <p>{isFr ? 'La formulation cherche une matrice commune P et une variable Y, avec reconstruction du gain K.' : 'The formulation seeks a common matrix P and variable Y, with gain reconstruction K.'}</p>
            </article>
          </div>

          <div className="sh-lmi-layout">
            <article className="sh-panel sh-lmi-panel">
              <div className="sh-panel-heading"><span>{t.constraints}</span><small>REGIONAL POLE PLACEMENT</small></div>
              <div className="sh-constraint-list">
                <div><span className="sh-constraint-symbol">ℜ(λ)</span><strong>Half-plane</strong><small>α = 0.5</small></div>
                <div><span className="sh-constraint-symbol">|λ − c|</span><strong>Disk</strong><small>Radius = 7</small></div>
                <div><span className="sh-constraint-symbol">∠λ</span><strong>Sector</strong><small>Half-angle = 30°</small></div>
              </div>
              <div className="sh-lmi-equations">
                <p><code>trace(P) = 1</code></p>
                <p><code>ε = 10⁻⁷</code></p>
                <p><code>Solver: SCS · tolerance 10⁻⁸</code></p>
              </div>
            </article>

            <article className="sh-panel sh-synthesis-panel">
              <div className="sh-panel-heading"><span>{t.lmiStatus}</span><small>CONTROLLER SUMMARY</small></div>
              <div className="sh-synthesis-status"><CheckCircle2 size={19} /><strong>Optimal</strong><span>SCS</span></div>
              <div className="sh-synthesis-metrics">
                <div><small>γ</small><strong>−0.05935</strong></div>
                <div><small>{isFr ? 'Pôles nominaux rapportés' : 'Reported nominal poles'}</small><strong>−6.090 / −0.826</strong></div>
              </div>
              <p>{isFr ? 'Valeurs issues de controller_summary.json. La faisabilité numérique du problème posé ne constitue pas une validation physique du modèle.' : 'Values reported in controller_summary.json. Numerical feasibility of the formulated problem is not physical model validation.'}</p>
            </article>
          </div>

          <div className="sh-panel sh-provenance-panel">
            <div className="sh-panel-heading"><span>{isFr ? 'Traçabilité des scénarios' : 'Scenario provenance'}</span><small>FINITE PERTURBATIONS</small></div>
            <div className="sh-table-wrap">
              <table className="sh-table">
                <thead><tr><th>δ</th><th>{isFr ? 'Pôle réel maximal rapporté' : 'Reported maximum real pole'}</th><th>{isFr ? 'Fichier source' : 'Source file'}</th></tr></thead>
                <tbody>
                  {perturbationData.map((row) => (
                    <tr key={row.delta}><td>{row.delta}</td><td>{row.pole}</td><td>{row.source}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sh-method-callout sh-warning">
              <CircleAlert size={18} />
              <p>{t.lmiCaution}</p>
            </div>
          </div>
        </section>

        <section className="sh-section" id="sh-dynamics">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.dynamicsTitle}</span><h2>{t.dynamicHeading}</h2></div>
            <p>{t.dynamicText}</p>
          </div>

          <div className="sh-dynamic-summary">
            <div className="sh-dynamic-card sh-dynamic-best">
              <span className="sh-dynamic-tag"><CheckCircle2 size={14} /> {isFr ? 'Candidat opérationnel' : 'Operational pass'}</span>
              <strong>2.567 <i>mm</i></strong>
              <span>{t.bestCandidate}</span>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Inclinaison maximale' : 'Maximum tilt'}</span><b>8.60°</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Contacts moyens objet' : 'Mean object contacts'}</span><b>6.932</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Pas simulés' : 'Simulation steps'}</span><b>500</b></div>
            </div>
            <div className="sh-dynamic-card">
              <span className="sh-dynamic-tag"><CheckCircle2 size={14} /> {isFr ? 'Candidat opérationnel' : 'Operational pass'}</span>
              <strong>9.646 <i>mm</i></strong>
              <span>{t.secondCandidate}</span>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Inclinaison maximale' : 'Maximum tilt'}</span><b>10.015°</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Durée' : 'Duration'}</span><b>1.0 s</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Pas simulés' : 'Simulation steps'}</span><b>500</b></div>
            </div>
            <div className="sh-dynamic-card sh-dynamic-context">
              <span className="sh-dynamic-tag"><Gauge size={14} /> {isFr ? 'Protocole' : 'Protocol'}</span>
              <strong>24 <i>/ 24</i></strong>
              <span>{isFr ? 'Candidats statiques simulés' : 'Static candidates simulated'}</span>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Pas de temps' : 'Time step'}</span><b>0.002 s</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Horizon' : 'Horizon'}</span><b>1.0 s</b></div>
              <div className="sh-dynamic-detail"><span>{isFr ? 'Critères satisfaits' : 'Criteria passed'}</span><b>2 / 24</b></div>
            </div>
          </div>

          <div className="sh-method-callout sh-warning">
            <CircleAlert size={18} />
            <p>{t.dynamicCaution}</p>
          </div>

          <div className="sh-dynamic-interpretation">
            <div><span className="sh-kicker">{isFr ? 'LECTURE DES RÉSULTATS' : 'READING THE RESULTS'}</span><h3>{isFr ? 'Une sélection en plusieurs étages' : 'A multi-stage selection process'}</h3></div>
            <div className="sh-stage-flow">
              <div><span>500</span><small>{isFr ? 'Postures explorées' : 'Postures explored'}</small></div>
              <i>→</i>
              <div><span>24</span><small>{isFr ? 'Équilibres statiques retenus' : 'Static equilibria retained'}</small></div>
              <i>→</i>
              <div><span>2</span><small>{isFr ? 'Critères dynamiques satisfaits' : 'Dynamic criteria passed'}</small></div>
            </div>
          </div>
        </section>

        <section className="sh-section" id="sh-analysis">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.analysis}</span><h2>{t.analysisTitle}</h2></div>
            <p>{t.analysisText}</p>
          </div>

          <div className="sh-comparison-tabs">
            <button className={comparison === 'tracking' ? 'active' : ''} onClick={() => setComparison('tracking')}>
              <Activity size={15} /> {t.tracking}
            </button>
            <button className={comparison === 'effort' ? 'active' : ''} onClick={() => setComparison('effort')}>
              <Zap size={15} /> {t.effort}
            </button>
          </div>

          <article className="sh-panel sh-comparison-panel">
            <div className="sh-panel-heading">
              <span>{comparison === 'tracking' ? t.tracking : t.effort}</span>
              <small>δ = −4 mm · NOMINAL / ROBUST</small>
            </div>
            <div className="sh-chart">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={comparison === 'tracking' ? trackingData : effortData} margin={{ top: 12, right: 12, left: 0, bottom: 6 }}>
                  <CartesianGrid stroke="rgba(145,168,189,.12)" vertical={false} />
                  <XAxis dataKey="metric" tick={{ fill: '#91a8bd', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#91a8bd', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#102638', border: '1px solid rgba(145,168,189,.2)', borderRadius: 9, color: '#edf5fb' }} />
                  <Legend />
                  <Bar dataKey="nominal" name={t.nominal} fill="#7ea8ff" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="robust" name={t.robust} fill="#50d9c4" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="sh-chart-note">{t.comparisonNote}</p>
          </article>

          <div className="sh-interpretation-grid">
            <article className="sh-interpretation-card">
              <span className="sh-kicker">{isFr ? 'SUIVI' : 'TRACKING'}</span>
              <strong>+1.21%</strong>
              <p>{isFr ? 'Augmentation de la RMS position nominale → robuste pour δ = −4 mm.' : 'Increase in position RMS from nominal to robust for δ = −4 mm.'}</p>
            </article>
            <article className="sh-interpretation-card">
              <span className="sh-kicker">{isFr ? 'EFFORT' : 'CONTROL EFFORT'}</span>
              <strong>−6.77%</strong>
              <p>{isFr ? 'Diminution de la norme maximale de l’effort de commande pour le même cas.' : 'Reduction in peak control-effort norm for the same case.'}</p>
            </article>
            <article className="sh-interpretation-card">
              <span className="sh-kicker">{isFr ? 'INTERPRÉTATION' : 'INTERPRETATION'}</span>
              <strong>{isFr ? 'Compromis' : 'Trade-off'}</strong>
              <p>{isFr ? 'Le résultat ne montre pas une amélioration uniforme : un effort plus faible accompagne ici une erreur RMS légèrement plus élevée.' : 'The result does not show uniform improvement: lower effort is accompanied here by slightly higher RMS tracking error.'}</p>
            </article>
          </div>

          <div className="sh-panel sh-tracking-details">
            <div className="sh-panel-heading"><span>{isFr ? 'Mesures temporelles documentées' : 'Documented time-domain measurements'}</span><small>δ = −4 mm</small></div>
            <div className="sh-time-metrics">
              <div><small>{isFr ? 'Temps de montée x' : 'x rise time'}</small><strong>2.7021 s</strong></div>
              <div><small>{isFr ? 'Établissement x · 2%' : 'x settling · 2%'}</small><strong>4.915 s</strong></div>
              <div><small>{isFr ? 'Temps de montée θ' : 'θ rise time'}</small><strong>2.7156 s</strong></div>
              <div><small>{isFr ? 'Établissement θ · 2%' : 'θ settling · 2%'}</small><strong>4.940 s</strong></div>
            </div>
          </div>
        </section>

        <section className="sh-section" id="sh-limitations">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{isFr ? 'VALIDITÉ SCIENTIFIQUE' : 'SCIENTIFIC VALIDITY'}</span><h2>{t.limitationsTitle}</h2></div>
            <p>{isFr ? 'Les conclusions doivent rester proportionnées aux modèles, aux données et à la durée des expériences effectivement disponibles.' : 'Conclusions must remain proportional to the models, data and experiment duration actually available.'}</p>
          </div>

          <div className="sh-limit-grid">
            {(isFr ? [
              ['Paramètres synthétiques', 'Les matrices M et C ne proviennent pas d’une identification physique de la Shadow Hand.'],
              ['Incertitude finie', 'Cinq scénarios géométriques ne prouvent pas la robustesse sur un continuum de perturbations.'],
              ['Modèle réduit', 'La synthèse LMI porte sur un modèle planaire à six états, pas sur la dynamique MuJoCo complète.'],
              ['Horizon court', 'Une simulation de 1 s ne permet pas de conclure à une stabilité de préhension à long terme.'],
              ['Pas de validation matérielle', 'Aucun essai sur une Shadow Hand physique n’est rapporté.'],
              ['Critères expérimentaux', 'Les seuils de validation dynamique sont propres au protocole implémenté.'],
              ['Optimisation géométrique', 'Les essais Differential Evolution n’ont pas convergé vers une solution validée.'],
              ['Traçabilité des pôles', 'Des sorties LMI distinctes présentent des valeurs de pôles différentes ; leur provenance doit être réconciliée.'],
            ] : [
              ['Synthetic parameters', 'Matrices M and C do not come from physical identification of the Shadow Hand.'],
              ['Finite uncertainty', 'Five geometric scenarios do not prove robustness over a continuum of perturbations.'],
              ['Reduced model', 'LMI synthesis concerns a six-state planar model, not the complete MuJoCo dynamics.'],
              ['Short horizon', 'A one-second simulation cannot establish long-term grasp stability.'],
              ['No hardware validation', 'No experiment on a physical Shadow Hand is reported.'],
              ['Operational criteria', 'Dynamic validation thresholds are specific to the implemented protocol.'],
              ['Geometric optimization', 'Differential Evolution attempts did not converge to a validated solution.'],
              ['Pole provenance', 'Separate LMI outputs report different pole values; their provenance must be reconciled.'],
            ]).map(([title, description]) => (
              <article className="sh-limit-card" key={title}>
                <CircleAlert size={17} />
                <div><strong>{title}</strong><p>{description}</p></div>
              </article>
            ))}
          </div>

          <div className="sh-future-panel">
            <div><span className="sh-kicker">{t.future}</span><h3>{isFr ? 'Étapes de consolidation' : 'Next steps for consolidation'}</h3></div>
            <ul>
              {(isFr ? [
                'Identifier les paramètres dynamiques physiques du système main-objet.',
                'Étendre l’analyse d’incertitude à des ensembles continus et justifier les garanties associées.',
                'Évaluer des perturbations externes et des horizons de simulation plus longs.',
                'Relier plus rigoureusement le modèle LMI réduit à la dynamique non linéaire MuJoCo.',
                'Préparer une validation sur matériel robotique réel.',
              ] : [
                'Identify physical dynamic parameters of the hand-object system.',
                'Extend uncertainty analysis to continuous sets and justify associated guarantees.',
                'Evaluate external disturbances and longer simulation horizons.',
                'Establish a more rigorous link between the reduced LMI model and nonlinear MuJoCo dynamics.',
                'Prepare validation on real robotic hardware.',
              ]).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="sh-section" id="sh-repro">
          <div className="sh-section-heading">
            <div><span className="sh-kicker">{t.reproducibility}</span><h2>{t.reproducibilityTitle}</h2></div>
            <p>{isFr ? 'Les ressources ci-dessous permettent de consulter l’implémentation exploratoire et le travail scientifique qui a inspiré certaines formulations.' : 'The resources below provide access to the exploratory implementation and the scientific work that inspired some of the formulations.'}</p>
          </div>

          <div className="sh-repro-grid">
            <article className="sh-resource-card">
              <span className="sh-resource-icon"><Code2 size={20} /></span>
              <span className="sh-kicker">SOURCE CODE</span>
              <h3>{t.repo}</h3>
              <p>{isFr ? 'Implémentation indépendante : recherche de postures, tests statiques, synthèse de commande et simulations MuJoCo.' : 'Independent implementation: posture search, static checks, controller synthesis and MuJoCo simulations.'}</p>
              <a href="https://github.com/khourdouch-amine/shadow-hand-robust-grasping-mujoco" target="_blank" rel="noreferrer">
                GitHub repository <ArrowUpRight size={15} />
              </a>
            </article>

            <article className="sh-resource-card">
              <span className="sh-resource-icon"><BookOpen size={20} /></span>
              <span className="sh-kicker">SCIENTIFIC REFERENCE</span>
              <h3>{t.paper}</h3>
              <p>B. Altiner, A. Saoud, A. Caldas, M. Makarov (2024). Scenario Convex Programs for Dexterous Manipulation under Modeling Uncertainties.</p>
              <a href="https://arxiv.org/abs/2407.11392" target="_blank" rel="noreferrer">
                arXiv:2407.11392 <ArrowUpRight size={15} />
              </a>
            </article>

            <article className="sh-resource-card">
              <span className="sh-resource-icon"><Cpu size={20} /></span>
              <span className="sh-kicker">COMPUTATIONAL ENVIRONMENT</span>
              <h3>{isFr ? 'Environnement logiciel' : 'Software environment'}</h3>
              <div className="sh-tool-tags">
                {['Ubuntu 24.04', 'Python 3.12.3', 'MuJoCo', 'NumPy', 'SciPy', 'CVXPY', 'SCS'].map((tool) => <span key={tool}>{tool}</span>)}
              </div>
            </article>
          </div>

          <article className="sh-panel sh-command-panel">
            <div className="sh-panel-heading"><span>{t.run}</span><small>SEED 42 · 500 TRIALS</small></div>
            <pre><code>PYTHONPATH=phase4/scripts:phase4/src .venv/bin/python phase4/scripts/search_all_postures.py --trials 500 --sim-time 1.0 --seed 42</code></pre>
            <p>{isFr ? 'Commande principale documentée dans le README du dépôt. Les résultats présentés correspondent à l’état expérimental enregistré dans ce projet.' : 'Main command documented in the repository README. Reported results correspond to the experimental state recorded in this project.'}</p>
          </article>

          <div className="sh-attribution-note">
            <BookOpen size={18} />
            <p>{isFr
              ? 'Cette page présente une implémentation exploratoire indépendante inspirée de travaux publiés. Elle ne revendique ni la paternité de l’article cité, ni une reproduction complète de sa méthode ou de ses garanties théoriques.'
              : 'This page presents an independent exploratory implementation inspired by published work. It does not claim authorship of the cited paper or a complete reproduction of its method or theoretical guarantees.'}</p>
          </div>
        </section>

        <footer className="sh-footer">
          <div className="sh-footer-brand"><span className="sh-brand-mark"><Hand size={17} /></span><strong>SHADOWLAB</strong></div>
          <p>{t.footer}</p>
          <button onClick={() => scrollTo('top')}>{isFr ? 'RETOUR EN HAUT ↑' : 'BACK TO TOP ↑'}</button>
        </footer>
      </div>
    </main>
  )
}

export default ShadowHandDashboard
