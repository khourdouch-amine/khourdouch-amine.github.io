import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen,
  CheckCircle2, CircleDot, Code2, Cpu,
  ExternalLink, FlaskConical, Gauge, Languages, Lock,
  Menu, Play, RotateCcw, ShieldCheck, Target, Waypoints, X,
} from 'lucide-react'
import {
  Bar, BarChart, CartesianGrid, Legend,
  Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import './SafeNavDashboard.css'

type Language = 'en' | 'fr'
type ScenarioKey = 'G0' | 'G1' | 'G2' | 'G3'

const copy = {
  en: {
    eyebrow: 'RESEARCH PROJECT · MOBILE ROBOTICS · 2026',
    title: 'SAFE_NAV',
    subtitle: 'Safety-critical navigation through control barrier functions',
    intro: 'An experimental study of CLF–CBF–QP control for a differential-drive robot navigating among static obstacles under wheel-speed constraints.',
    explore: 'Explore the research',
    github: 'Source repository',
    status: 'RESEARCH PROTOTYPE',
    sections: [
      'Overview', 'System model', 'Control formulation', 'Protocol',
      'Experiments', 'G3 deadlock', 'Waypoint recovery', 'Limitations',
      'Reproducibility',
    ],
    overview: 'Research overview',
    overviewText: 'The central question is not only whether a robot can reach its goal, but whether it can do so while respecting geometric safety constraints.',
    results: 'Experimental findings',
    resultText: 'The experiments expose a fundamental distinction: maintaining obstacle clearance does not necessarily imply progress toward the goal.',
    model: 'Robot and environment model',
    modelText: 'A planar differential-drive robot is represented by an ideal kinematic model. The safety geometry uses a conservative circular footprint around the robot.',
    formulation: 'CLF–CBF–QP formulation',
    protocol: 'Experimental protocol',
    experiments: 'Comparative experimental study',
    deadlock: 'G3 · A safe but stagnant equilibrium',
    deadlockText: 'The controller maintains positive obstacle clearance and the QP remains solvable, yet the robot stops progressing. This is a documented navigation deadlock, not a solver failure.',
    recovery: 'Waypoint recovery study',
    recoveryText: 'A manually designed waypoint sequence was tested from the G3 stagnation state. It demonstrates one recovery case, not a general automatic deadlock-resolution method.',
    limitations: 'Scientific limitations',
    reproducibility: 'Reproducibility and resources',
    selectScenario: 'Select a scenario',
    cbf: 'CLF–CBF–QP',
    clf: 'CLF only',
    clearance: 'Minimum disk clearance',
    duration: 'Duration',
    goal: 'Goal reached',
    qpFailures: 'QP failures',
    path: 'Path length',
    finalError: 'Final lookahead error',
    yes: 'Yes',
    no: 'No',
    safe: 'Positive clearance',
    unsafe: 'Negative clearance',
    stalled: 'Stagnation observed',
    completed: 'Goal reached',
    comparison: 'Controller comparison',
    clearanceChart: 'Minimum geometric disk clearance',
    durationChart: 'Recorded experiment duration',
    note: 'Interpretation note',
    noteText: 'Disk clearance is computed from obstacle radius and the robot circumscribed footprint. It is not an exact rectangular collision test and does not include the CBF lookahead or safety-margin terms.',
    assumptions: 'Model assumptions',
    parameters: 'System parameters',
    parameter: 'Parameter',
    value: 'Value',
    meaning: 'Description',
    equations: 'Mathematical formulation',
    kinematics: 'Differential-drive kinematics',
    clfTitle: 'Control Lyapunov function',
    cbfTitle: 'Control barrier function',
    qpTitle: 'Quadratic program',
    geometry: 'Safety geometry',
    protocolText: 'The G0–G3 scenarios use the same multi-obstacle experiment family. The robot starts at (0, 0), the goal is (2, 0), and three circular obstacles are placed along the navigation corridor.',
    environment: 'Software and experimental environment',
    deadlockMetrics: 'G3 terminal measurements',
    kkt: 'KKT stationarity analysis',
    kktText: 'At the logged terminal state, the first two barrier constraints are active to numerical precision. The logged multipliers and stationarity residual support the interpretation that the zero-control solution is the QP optimum at that state. This is not a stability proof.',
    waypointMetrics: 'Waypoint experiment results',
    waypointCaution: 'The waypoint run begins at the G3 stagnation state, not at the original start. The waypoints were manually selected for this experiment.',
    limits: [
      'No proof of continuous-time safety between sampled integration steps.',
      'No general guarantee of QP feasibility or deadlock freedom.',
      'Ideal kinematic model: no wheel dynamics, contact dynamics or slip model.',
      'No physical robot validation; Gazebo pose updates are kinematic visualization.',
      'Single deterministic run per reported scenario; no statistical dispersion study.',
      'No sensor noise, state-estimation uncertainty, moving obstacles or communication-delay study.',
      'QP timing averages are not worst-case execution-time guarantees.',
    ],
    next: 'Future research directions',
    tools: 'Verified toolchain',
    repository: 'Public source repository',
    paper: 'Research article',
    video: 'Simulation video',
    footer: 'SAFE_NAV · Research prototype · Amine Khourdouch · CEAA, Université Ibn Tofaïl',
  },
  fr: {
    eyebrow: 'PROJET DE RECHERCHE · ROBOTIQUE MOBILE · 2026',
    title: 'SAFE_NAV',
    subtitle: 'Navigation sûre par fonctions barrières de contrôle',
    intro: 'Étude expérimentale d’une commande CLF–CBF–QP pour un robot différentiel naviguant parmi des obstacles statiques sous contraintes de vitesse des roues.',
    explore: 'Explorer la recherche',
    github: 'Dépôt source',
    status: 'PROTOTYPE DE RECHERCHE',
    sections: [
      'Vue d’ensemble', 'Modèle du système', 'Formulation de commande',
      'Protocole', 'Expériences', 'Blocage G3', 'Récupération par waypoints',
      'Limites', 'Reproductibilité',
    ],
    overview: 'Présentation de la recherche',
    overviewText: 'La question centrale n’est pas seulement de savoir si un robot peut atteindre sa cible, mais s’il peut le faire tout en respectant des contraintes géométriques de sécurité.',
    results: 'Résultats expérimentaux',
    resultText: 'Les expériences mettent en évidence une distinction fondamentale : conserver une marge par rapport aux obstacles ne garantit pas une progression vers la cible.',
    model: 'Modèle du robot et de l’environnement',
    modelText: 'Le robot différentiel plan est représenté par un modèle cinématique idéal. La géométrie de sûreté utilise une empreinte circulaire conservative.',
    formulation: 'Formulation CLF–CBF–QP',
    protocol: 'Protocole expérimental',
    experiments: 'Étude expérimentale comparative',
    deadlock: 'G3 · Un état sûr mais bloqué',
    deadlockText: 'Le contrôleur maintient une marge positive par rapport aux obstacles et le QP reste résoluble, mais le robot ne progresse plus. Il s’agit d’un blocage de navigation documenté, et non d’un échec du solveur.',
    recovery: 'Étude de récupération par waypoints',
    recoveryText: 'Une séquence de waypoints définie manuellement a été testée depuis l’état de stagnation G3. Elle démontre un cas de récupération, pas une méthode générale de résolution automatique des blocages.',
    limitations: 'Limites scientifiques',
    reproducibility: 'Reproductibilité et ressources',
    selectScenario: 'Choisir un scénario',
    cbf: 'CLF–CBF–QP',
    clf: 'CLF seul',
    clearance: 'Marge minimale disque',
    duration: 'Durée',
    goal: 'Cible atteinte',
    qpFailures: 'Échecs QP',
    path: 'Longueur du trajet',
    finalError: 'Erreur finale lookahead',
    yes: 'Oui',
    no: 'Non',
    safe: 'Marge positive',
    unsafe: 'Marge négative',
    stalled: 'Stagnation observée',
    completed: 'Cible atteinte',
    comparison: 'Comparaison des contrôleurs',
    clearanceChart: 'Marge géométrique minimale',
    durationChart: 'Durée expérimentale enregistrée',
    note: 'Note d’interprétation',
    noteText: 'La marge disque est calculée à partir du rayon des obstacles et du rayon circonscrit du robot. Ce n’est pas un test exact de collision rectangulaire et cette métrique n’intègre ni le lookahead ni la marge de sécurité du CBF.',
    assumptions: 'Hypothèses du modèle',
    parameters: 'Paramètres du système',
    parameter: 'Paramètre',
    value: 'Valeur',
    meaning: 'Description',
    equations: 'Formulation mathématique',
    kinematics: 'Cinématique du robot différentiel',
    clfTitle: 'Fonction de Lyapunov de commande',
    cbfTitle: 'Fonction barrière de contrôle',
    qpTitle: 'Programme quadratique',
    geometry: 'Géométrie de sécurité',
    protocolText: 'Les scénarios G0–G3 appartiennent à la même famille d’expériences multi-obstacles. Le robot démarre en (0, 0), la cible se trouve en (2, 0) et trois obstacles circulaires sont disposés le long du corridor.',
    environment: 'Environnement logiciel et expérimental',
    deadlockMetrics: 'Mesures terminales de G3',
    kkt: 'Analyse de stationnarité KKT',
    kktText: 'À l’état terminal enregistré, les deux premières contraintes barrières sont actives à la précision numérique. Les multiplicateurs et le résidu de stationnarité enregistrés confortent l’interprétation selon laquelle la commande nulle est l’optimum du QP à cet état. Cela ne constitue pas une preuve de stabilité.',
    waypointMetrics: 'Résultats de l’expérience par waypoints',
    waypointCaution: 'L’expérience par waypoints commence à l’état de stagnation G3, et non à la position initiale. Les waypoints ont été sélectionnés manuellement pour cette expérience.',
    limits: [
      'Aucune preuve de sûreté en temps continu entre les pas d’intégration échantillonnés.',
      'Aucune garantie générale de faisabilité du QP ou d’absence de blocage.',
      'Modèle cinématique idéal : pas de dynamique des roues, de contact ou de glissement.',
      'Aucune validation sur robot physique ; les mises à jour de pose Gazebo sont une visualisation cinématique.',
      'Une seule exécution déterministe par scénario ; pas d’étude de dispersion statistique.',
      'Pas d’étude du bruit capteur, de l’incertitude d’état, des obstacles mobiles ou des délais de communication.',
      'Les temps moyens du QP ne constituent pas des garanties de pire temps d’exécution.',
    ],
    next: 'Perspectives de recherche',
    tools: 'Environnement logiciel vérifié',
    repository: 'Dépôt source public',
    paper: 'Article scientifique',
    video: 'Vidéo de simulation',
    footer: 'SAFE_NAV · Prototype de recherche · Amine Khourdouch · CEAA, Université Ibn Tofaïl',
  },
} as const

const scenarios = {
  G0: {
    name: 'Reference corridor',
    nameFr: 'Corridor de référence',
    cbf: { reached: true, clearance: 0.200004, duration: 11.68, path: 2.02707, error: 0.049834, qp: 0, barrier: 0.0020823, mean: 0.8634, max: 3.776, relaxation: 1.43074 },
    clf: { reached: true, clearance: -0.012614, duration: 10.01, path: 1.850, error: null, qp: 0 },
    interpretation: 'The safety filter preserves the conservative disk clearance. CLF-only reaches the goal but violates this geometric clearance metric.',
    interpretationFr: 'Le filtre de sécurité préserve la marge disque conservative. Le CLF seul atteint la cible mais viole cette métrique géométrique.',
  },
  G1: {
    name: 'Close obstacle spacing',
    nameFr: 'Obstacles rapprochés',
    cbf: { reached: true, clearance: 0.2000, duration: 11.61, path: null, error: 0.05010, qp: 0 },
    clf: { reached: true, clearance: -0.012614, duration: 10.01, path: null, error: null, qp: 0 },
    interpretation: 'The CLF–CBF–QP controller reaches the goal while maintaining positive measured disk clearance in this run.',
    interpretationFr: 'Le contrôleur CLF–CBF–QP atteint la cible en conservant une marge disque mesurée positive lors de cette exécution.',
  },
  G2: {
    name: 'Lateral obstacle shift',
    nameFr: 'Décalage latéral',
    cbf: { reached: true, clearance: 0.1920, duration: 12.07, path: null, error: 0.05016, qp: 0 },
    clf: { reached: true, clearance: -0.112614, duration: 10.01, path: null, error: null, qp: 0 },
    interpretation: 'The CLF-only run has a substantially negative minimum disk clearance, while the safety-filtered run remains positive.',
    interpretationFr: 'L’exécution CLF seule présente une marge disque minimale nettement négative, tandis que l’exécution filtrée reste positive.',
  },
  G3: {
    name: 'Alternating obstacle sides',
    nameFr: 'Alternance des côtés des obstacles',
    cbf: { reached: false, clearance: 0.19786, duration: 40.0, path: 0.586195, error: 1.377576, qp: 0, barrier: 0, mean: null, max: null, relaxation: 0.9488578 },
    clf: { reached: true, clearance: -0.012614, duration: 10.01, path: null, error: null, qp: 0 },
    interpretation: 'A safe stagnation state: positive disk clearance, no QP failures, but no goal progress over the 40-second experiment.',
    interpretationFr: 'Un état de stagnation sûr : marge disque positive, aucun échec QP, mais aucune progression vers la cible pendant les 40 secondes de l’expérience.',
  },
} as const

const clearanceData = [
  { scenario: 'G0', cbf: 0.200004, clf: -0.012614 },
  { scenario: 'G1', cbf: 0.2000, clf: -0.012614 },
  { scenario: 'G2', cbf: 0.1920, clf: -0.112614 },
  { scenario: 'G3', cbf: 0.19786, clf: -0.012614 },
]

const durationData = [
  { scenario: 'G0', cbf: 11.68, clf: 10.01 },
  { scenario: 'G1', cbf: 11.61, clf: 10.01 },
  { scenario: 'G2', cbf: 12.07, clf: 10.01 },
  { scenario: 'G3', cbf: 40.0, clf: 10.01 },
]

const parameters = [
  ['Wheel radius', '0.033 m', 'Nominal wheel radius'],
  ['Wheel separation', '0.160 m', 'Distance between wheel centres'],
  ['Chassis length', '0.138 m', 'SDF chassis dimension'],
  ['Chassis width', '0.150 m', 'SDF chassis dimension'],
  ['External width', '≈ 0.176 m', 'Including wheels'],
  ['Circumscribed radius', '0.112614 m', 'Conservative footprint radius'],
  ['Nominal wheel speed', '5.969 rad/s', '57 rpm, no-load nominal value'],
  ['Integration step', '0.01 s', 'Numerical integration step'],
  ['Goal position', '(2.0, 0.0) m', 'World-frame target'],
  ['Obstacle radius', '0.15 m', 'Three circular obstacles'],
  ['Lookahead distance', '0.10 m', 'Default geometry parameter'],
  ['Experiment safety margin', '0.10 m', 'Multi-obstacle experiment setting'],
] as const

const tools = [
  ['Ubuntu 24.04', 'Operating system'],
  ['Python 3.12', 'Scientific runtime'],
  ['NumPy', 'Numerical computing'],
  ['SciPy', 'Scientific computing'],
  ['OSQP', 'Quadratic-program solver'],
  ['ROS 2 Jazzy', 'Robot middleware'],
  ['Gazebo Sim 8', 'Simulation environment'],
  ['Gazebo Transport', 'Pose update interface'],
  ['Streamlit', 'Research dashboard'],
  ['Matplotlib', 'Scientific plotting'],
  ['OpenCV', 'Image processing'],
  ['cv_bridge', 'ROS image conversion'],
]

const sectionIds = ['overview', 'model', 'formulation', 'protocol', 'experiments', 'deadlock', 'recovery', 'limitations', 'reproducibility']

function RobotScene({ language }: { language: Language }) {
  return (
    <div className="sn-scene" aria-label={language === 'fr' ? 'Schéma animé de navigation du robot parmi trois obstacles' : 'Animated robot navigation diagram with three obstacles'}>
      <div className="sn-scene-top">
        <span><i className="sn-live-dot" /> {language === 'fr' ? 'VUE CONCEPTUELLE' : 'CONCEPTUAL VIEW'}</span>
        <span>G0–G3 / 2D</span>
      </div>
      <svg viewBox="0 0 720 340" role="img" className="sn-scene-svg">
        <defs>
          <pattern id="sn-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(125,170,195,.12)" strokeWidth="1" />
          </pattern>
          <linearGradient id="sn-path" x1="0" x2="1">
            <stop offset="0%" stopColor="#35d7c0" stopOpacity=".15" />
            <stop offset="100%" stopColor="#35d7c0" stopOpacity=".95" />
          </linearGradient>
          <filter id="sn-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <rect x="1" y="1" width="718" height="338" rx="16" fill="url(#sn-grid)" />
        <path d="M55 262 C150 260 172 224 240 222 S355 222 400 254 S520 275 648 104" fill="none" stroke="#35d7c0" strokeWidth="2" strokeDasharray="5 8" opacity=".22" />
        <path d="M55 262 C150 260 172 224 240 222 S355 222 400 254 S520 275 648 104" fill="none" stroke="url(#sn-path)" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 10" className="sn-path-flow" />
        {[{x:230,y:165},{x:355,y:165},{x:480,y:165}].map((o,i) => (
          <g key={i}>
            <circle cx={o.x} cy={o.y} r="44" fill="rgba(255,111,126,.055)" stroke="rgba(255,111,126,.35)" strokeDasharray="4 5" />
            <circle cx={o.x} cy={o.y} r="25" fill="#512b3c" stroke="#ff7180" strokeWidth="1.5" />
            <circle cx={o.x} cy={o.y} r="7" fill="#ff9ba4" opacity=".9" />
            <text x={o.x} y={o.y+59} fill="#a7b9c9" fontSize="10" textAnchor="middle">O{i+1} · r=0.15m</text>
          </g>
        ))}
        <g className="sn-robot-motion" filter="url(#sn-glow)">
          <circle cx="76" cy="258" r="26" fill="rgba(53,215,192,.10)" stroke="#35d7c0" strokeWidth="1.5" />
          <rect x="59" y="246" width="34" height="24" rx="8" fill="#123f4b" stroke="#68e9d6" strokeWidth="2" />
          <path d="M76 251 L76 265 L91 258 Z" fill="#8af3e4" />
          <circle cx="76" cy="258" r="3" fill="#e0fffb" />
        </g>
        <g>
          <circle cx="648" cy="104" r="25" fill="rgba(53,215,192,.08)" stroke="#35d7c0" strokeDasharray="4 4" />
          <circle cx="648" cy="104" r="11" fill="none" stroke="#72eddd" strokeWidth="2" />
          <path d="M648 87 V121 M631 104 H665" stroke="#72eddd" strokeWidth="1.5" />
          <text x="648" y="143" fill="#b7cbd6" fontSize="11" textAnchor="middle">GOAL</text>
        </g>
        <text x="76" y="303" fill="#9db4c2" fontSize="11" textAnchor="middle">START</text>
        <text x="35" y="24" fill="#718b9e" fontSize="10">WORLD FRAME · NOT TO SCALE</text>
        <text x="680" y="320" fill="#718b9e" fontSize="10" textAnchor="end">x →</text>
      </svg>
      <div className="sn-scene-legend">
        <span><i className="sn-legend-robot" /> {language === 'fr' ? 'Robot différentiel' : 'Differential-drive robot'}</span>
        <span><i className="sn-legend-obstacle" /> {language === 'fr' ? 'Obstacle circulaire' : 'Circular obstacle'}</span>
        <span><i className="sn-legend-path" /> {language === 'fr' ? 'Trajectoire illustrative' : 'Illustrative trajectory'}</span>
      </div>
      <p className="sn-scene-disclaimer">{language === 'fr' ? 'Schéma conceptuel animé — ne représente pas une trajectoire expérimentale mesurée.' : 'Animated conceptual illustration — not a measured experimental trajectory.'}</p>
    </div>
  )
}

function Metric({ label, value, detail, tone = 'default' }: { label: string; value: string; detail: string; tone?: string }) {
  return (
    <div className={`sn-metric sn-metric-${tone}`}>
      <span className="sn-metric-label">{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  )
}

export default function SafeNavDashboard() {
  const [language, setLanguage] = useState<Language>('en')
  const [scenario, setScenario] = useState<ScenarioKey>('G0')
  const [mobileMenu, setMobileMenu] = useState(false)
  const t = copy[language]
  const selected = scenarios[scenario]
  const selectedName = language === 'fr' ? selected.nameFr : selected.name
  const navItems = useMemo(() => t.sections.map((label, index) => ({ label, id: sectionIds[index] })), [t.sections])

  const scrollTo = (id: string) => {
    document.getElementById(`sn-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileMenu(false)
  }

  return (
    <main className="sn-dashboard">
      <div className="sn-ambient sn-ambient-one" />
      <div className="sn-ambient sn-ambient-two" />

      <header className="sn-topbar">
        <a className="sn-brand" href="#sn-top" onClick={(event) => { event.preventDefault(); scrollTo('top') }}>
          <span className="sn-brand-mark"><Activity size={19} /></span>
          <span>SAFE<span>_</span>NAV</span>
          <small>RESEARCH</small>
        </a>
        <nav className={`sn-nav ${mobileMenu ? 'sn-nav-open' : ''}`}>
          {navItems.map((item, index) => (
            <button key={item.id} onClick={() => scrollTo(item.id)}>{String(index + 1).padStart(2, '0')} {item.label}</button>
          ))}
        </nav>
        <div className="sn-top-actions">
          <button className="sn-icon-button" onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')} aria-label="Switch language">
            <Languages size={17} /><span>{language.toUpperCase()}</span>
          </button>
          <button className="sn-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <div id="sn-top" className="sn-content">
        <section id="sn-overview" className="sn-hero sn-section">
          <div className="sn-hero-copy">
            <div className="sn-eyebrow"><span />{t.eyebrow}</div>
            <div className="sn-title-line">
              <h1>{t.title}<span>.</span></h1>
              <span className="sn-status"><i />{t.status}</span>
            </div>
            <h2>{t.subtitle}</h2>
            <p className="sn-hero-intro">{t.intro}</p>
            <div className="sn-hero-actions">
              <button className="sn-primary-button" onClick={() => scrollTo('model')}>{t.explore}<ArrowRight size={17} /></button>
              <a className="sn-secondary-button" href="https://github.com/khourdouch-amine/SAFE_NAV" target="_blank" rel="noreferrer">
                <Code2 size={17} />{t.github}<ExternalLink size={13} />
              </a>
            </div>
            <div className="sn-hero-meta">
              <span><ShieldCheck size={15} /> CLF–CBF–QP</span>
              <span><Gauge size={15} /> Differential drive</span>
              <span><FlaskConical size={15} /> Simulation study</span>
            </div>
          </div>
          <div className="sn-hero-visual">
            <RobotScene language={language} />
          </div>
          <div className="sn-hero-bottom">
            <div><span>01</span><strong>{language === 'fr' ? 'Sûreté géométrique' : 'Geometric safety'}</strong><small>{language === 'fr' ? 'Contraintes CBF' : 'CBF constraints'}</small></div>
            <div><span>02</span><strong>{language === 'fr' ? 'Commande optimisée' : 'Optimized control'}</strong><small>Quadratic program</small></div>
            <div><span>03</span><strong>{language === 'fr' ? 'Analyse des limites' : 'Failure analysis'}</strong><small>G0 → G3</small></div>
          </div>
        </section>

        <section className="sn-section sn-overview-block">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">01 / RESEARCH CONTEXT</span><h2>{t.overview}</h2></div>
            <p>{t.overviewText}</p>
          </div>
          <div className="sn-overview-grid">
            <article className="sn-feature-card sn-feature-large">
              <span className="sn-feature-icon"><Target /></span>
              <span className="sn-card-index">RESEARCH QUESTION</span>
              <h3>{language === 'fr' ? 'Peut-on garantir la marge de sécurité sans sacrifier la progression ?' : 'Can obstacle clearance be maintained without sacrificing progress?'}</h3>
              <p>{language === 'fr' ? 'Le projet étudie le compromis entre suivi de cible, contraintes de sécurité et faisabilité de la commande dans un environnement multi-obstacles.' : 'The project studies the trade-off between goal tracking, safety constraints and control feasibility in a multi-obstacle environment.'}</p>
            </article>
            <article className="sn-feature-card">
              <span className="sn-feature-icon"><Lock /></span>
              <span className="sn-card-index">SAFETY LAYER</span>
              <h3>CBF</h3>
              <p>{language === 'fr' ? 'Contraintes barrières appliquées à un point d’anticipation et à une géométrie conservative.' : 'Barrier constraints applied to a lookahead point and conservative robot geometry.'}</p>
            </article>
            <article className="sn-feature-card">
              <span className="sn-feature-icon"><Cpu /></span>
              <span className="sn-card-index">OPTIMIZATION</span>
              <h3>QP / OSQP</h3>
              <p>{language === 'fr' ? 'Résolution d’un programme quadratique avec contraintes de commande et relâchement CLF.' : 'Quadratic-program solution with control constraints and CLF relaxation.'}</p>
            </article>
          </div>
          <div className="sn-section-heading sn-results-heading">
            <div><span className="sn-kicker">KEY FINDING</span><h2>{t.results}</h2></div>
            <p>{t.resultText}</p>
          </div>
          <div className="sn-finding-strip">
            <div><span className="sn-finding-number">03/04</span><strong>{language === 'fr' ? 'Scénarios CBF avec cible atteinte' : 'CBF scenarios reaching the goal'}</strong><small>{language === 'fr' ? 'G0, G1 et G2' : 'G0, G1 and G2'}</small></div>
            <div><span className="sn-finding-number">40 s</span><strong>{language === 'fr' ? 'Blocage G3 observé' : 'G3 stagnation observed'}</strong><small>{language === 'fr' ? 'Sans échec du QP' : 'Without QP failure'}</small></div>
            <div><span className="sn-finding-number">+0.198 m</span><strong>{language === 'fr' ? 'Marge disque minimale G3' : 'G3 minimum disk clearance'}</strong><small>{language === 'fr' ? 'Mesure conservative' : 'Conservative metric'}</small></div>
          </div>
        </section>

        <section id="sn-model" className="sn-section sn-panel-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">02 / ROBOT & ENVIRONMENT</span><h2>{t.model}</h2></div>
            <p>{t.modelText}</p>
          </div>
          <div className="sn-model-layout">
            <div className="sn-model-equation">
              <span className="sn-card-index">{t.kinematics}</span>
              <div className="sn-equation">ẋ = v cos θ</div>
              <div className="sn-equation">ẏ = v sin θ</div>
              <div className="sn-equation">θ̇ = ω</div>
              <p>{language === 'fr' ? 'État q = [x, y, θ]ᵀ · Commande u = [v, ω]ᵀ' : 'State q = [x, y, θ]ᵀ · Control u = [v, ω]ᵀ'}</p>
            </div>
            <div className="sn-model-table-wrap">
              <div className="sn-table-title"><h3>{t.parameters}</h3><span>SI UNITS</span></div>
              <table className="sn-table">
                <thead><tr><th>{t.parameter}</th><th>{t.value}</th><th>{t.meaning}</th></tr></thead>
                <tbody>{parameters.map(([parameter, value, meaning]) => (
                  <tr key={parameter}><td>{parameter}</td><td className="sn-table-value">{value}</td><td>{meaning}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </div>
          <div className="sn-assumption-grid">
            {[
              ['Planar motion', '2D workspace; no vertical dynamics.'],
              ['Pure rolling', 'No slip or wheel-ground contact dynamics.'],
              ['Rigid body', 'Fixed robot geometry and footprint.'],
              ['Ideal control', 'Body velocity commands applied kinematically.'],
            ].map(([title, description]) => (
              <div className="sn-assumption" key={title}><CheckCircle2 size={16} /><strong>{title}</strong><p>{description}</p></div>
            ))}
          </div>
        </section>

        <section id="sn-formulation" className="sn-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">03 / CONTROL THEORY</span><h2>{t.formulation}</h2></div>
            <p>{language === 'fr' ? 'La commande combine une fonction de Lyapunov pour le suivi de cible et des fonctions barrières pour imposer des contraintes géométriques.' : 'The controller combines a Lyapunov function for goal tracking with barrier functions to impose geometric constraints.'}</p>
          </div>
          <div className="sn-math-grid">
            <article className="sn-math-card">
              <span className="sn-math-label">01 · {t.clfTitle}</span>
              <div className="sn-equation sn-equation-large">V(p) = ‖p − p<sub>g</sub>‖²</div>
              <p>{language === 'fr' ? 'La fonction de Lyapunov mesure l’erreur de position entre le point d’anticipation et la cible.' : 'The Lyapunov function measures the position error between the lookahead point and the goal.'}</p>
              <div className="sn-equation sn-equation-small">V̇ + αV ≤ δ</div>
              <small>{language === 'fr' ? 'δ ≥ 0 : variable de relâchement CLF' : 'δ ≥ 0: CLF relaxation variable'}</small>
            </article>
            <article className="sn-math-card sn-math-highlight">
              <span className="sn-math-label">02 · {t.cbfTitle}</span>
              <div className="sn-equation sn-equation-large">hᵢ(p) = ‖p − cᵢ‖² − R²<sub>safe</sub></div>
              <p>{language === 'fr' ? 'Chaque obstacle possède une fonction barrière définie autour du point d’anticipation.' : 'Each obstacle has a barrier function defined around the lookahead point.'}</p>
              <div className="sn-equation sn-equation-small">ḣᵢ + γhᵢ ≥ 0</div>
              <small>{language === 'fr' ? 'Contrainte de barrière de contrôle' : 'Control barrier constraint'}</small>
            </article>
            <article className="sn-math-card">
              <span className="sn-math-label">03 · {t.qpTitle}</span>
              <div className="sn-equation sn-equation-large">min ‖u − u<sub>nom</sub>‖² + ρδ²</div>
              <p>{language === 'fr' ? 'Le QP cherche une commande proche de la commande nominale tout en respectant les contraintes imposées.' : 'The QP seeks a control close to the nominal command while satisfying the imposed constraints.'}</p>
              <div className="sn-equation sn-equation-small">u ∈ U, δ ≥ 0</div>
              <small>{language === 'fr' ? 'Contraintes de commande et de sûreté' : 'Control and safety constraints'}</small>
            </article>
          </div>
          <div className="sn-geometry-note">
            <div className="sn-geometry-icon"><CircleDot /></div>
            <div><strong>{t.geometry}</strong><p>R<sub>safe</sub> = r<sub>obstacle</sub> + r<sub>footprint</sub> + d<sub>lookahead</sub> + d<sub>margin</sub></p><small>{language === 'fr' ? 'Attention : la marge de l’expérience multi-obstacles est de 0,10 m ; la valeur par défaut de la géométrie est de 0,05 m.' : 'Note: the multi-obstacle experiment uses a 0.10 m margin; the geometry default is 0.05 m.'}</small></div>
          </div>
        </section>

        <section id="sn-protocol" className="sn-section sn-panel-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">04 / EXPERIMENTAL DESIGN</span><h2>{t.protocol}</h2></div>
            <p>{t.protocolText}</p>
          </div>
          <div className="sn-protocol-grid">
            <div className="sn-protocol-card"><span>INITIAL STATE</span><strong>[0, 0, 0]</strong><small>x, y, θ</small></div>
            <div className="sn-protocol-card"><span>GOAL</span><strong>[2, 0]</strong><small>x, y · metres</small></div>
            <div className="sn-protocol-card"><span>OBSTACLES</span><strong>3 × 0.15 m</strong><small>{language === 'fr' ? 'Rayon circulaire' : 'Circular radius'}</small></div>
            <div className="sn-protocol-card"><span>TIME STEP</span><strong>0.01 s</strong><small>100 Hz integration</small></div>
          </div>
          <div className="sn-protocol-callout">
            <FlaskConical size={20} />
            <p>{language === 'fr' ? 'Les mesures de marge disque et les contraintes CBF ne sont pas interchangeables : la première est une métrique géométrique de diagnostic, les secondes utilisent le point d’anticipation et la marge paramétrée.' : 'Disk clearance measurements and CBF constraints are not interchangeable: the former is a geometric diagnostic metric, while the latter use the lookahead point and configured margin.'}</p>
          </div>
        </section>

        <section id="sn-experiments" className="sn-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">05 / RESULTS & COMPARISON</span><h2>{t.experiments}</h2></div>
            <p>{language === 'fr' ? 'Sélectionnez un scénario pour examiner les résultats enregistrés des deux contrôleurs.' : 'Select a scenario to inspect the recorded results of both controllers.'}</p>
          </div>
          <div className="sn-scenario-tabs" role="tablist" aria-label={t.selectScenario}>
            {(Object.keys(scenarios) as ScenarioKey[]).map((key) => (
              <button key={key} className={scenario === key ? 'active' : ''} onClick={() => setScenario(key)} role="tab" aria-selected={scenario === key}>
                <span>{key}</span><small>{key === 'G0' ? 'Reference' : key === 'G1' ? 'Spacing' : key === 'G2' ? 'Shift' : 'Deadlock'}</small>
              </button>
            ))}
          </div>
          <div className="sn-selected-scenario">
            <div><span className="sn-kicker">{scenario} / SELECTED SCENARIO</span><h3>{selectedName}</h3><p>{language === 'fr' ? selected.interpretationFr : selected.interpretation}</p></div>
            <span className={`sn-outcome ${selected.cbf.reached ? 'sn-outcome-good' : 'sn-outcome-warn'}`}>
              {selected.cbf.reached ? <CheckCircle2 size={16} /> : <Activity size={16} />}
              {selected.cbf.reached ? t.completed : t.stalled}
            </span>
          </div>
          <div className="sn-metric-grid">
            <Metric label={t.clearance} value={`${selected.cbf.clearance.toFixed(3)} m`} detail={selected.cbf.clearance >= 0 ? t.safe : t.unsafe} tone={selected.cbf.clearance >= 0 ? 'good' : 'bad'} />
            <Metric label={t.duration} value={`${selected.cbf.duration.toFixed(2)} s`} detail={language === 'fr' ? 'Exécution CLF–CBF–QP' : 'CLF–CBF–QP run'} />
            <Metric label={t.goal} value={selected.cbf.reached ? t.yes : t.no} detail={language === 'fr' ? 'Tolérance cible 0,05 m' : 'Goal tolerance 0.05 m'} tone={selected.cbf.reached ? 'good' : 'warn'} />
            <Metric label={t.qpFailures} value={String(selected.cbf.qp)} detail="Recorded solver failures" tone="good" />
          </div>
          <div className="sn-comparison-grid">
            <article className="sn-chart-card">
              <div className="sn-chart-heading"><div><span className="sn-kicker">METRIC 01</span><h3>{t.clearanceChart}</h3></div><span>METRES</span></div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={clearanceData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(140,170,190,.12)" vertical={false} />
                  <XAxis dataKey="scenario" tick={{ fill: '#8da5b7', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8da5b7', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#101d2a', border: '1px solid #294153', borderRadius: 10, color: '#e9f2f8' }} />
                  <Legend />
                  <Bar dataKey="cbf" name="CLF–CBF–QP" fill="#36d5bd" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="clf" name="CLF only" fill="#ff7889" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <small>{t.noteText}</small>
            </article>
            <article className="sn-chart-card">
              <div className="sn-chart-heading"><div><span className="sn-kicker">METRIC 02</span><h3>{t.durationChart}</h3></div><span>SECONDS</span></div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={durationData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(140,170,190,.12)" vertical={false} />
                  <XAxis dataKey="scenario" tick={{ fill: '#8da5b7', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8da5b7', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#101d2a', border: '1px solid #294153', borderRadius: 10, color: '#e9f2f8' }} />
                  <Legend />
                  <Line type="monotone" dataKey="cbf" name="CLF–CBF–QP" stroke="#36d5bd" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="clf" name="CLF only" stroke="#ff7889" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
              <small>{language === 'fr' ? 'La durée de G3 correspond à la durée maximale de l’expérience, pas à un temps d’arrivée.' : 'G3 duration is the experiment time limit, not a goal-arrival time.'}</small>
            </article>
          </div>
          <div className="sn-table-title"><h3>{t.comparison}</h3><span>RECORDED DATA</span></div>
          <div className="sn-table-scroll">
            <table className="sn-table sn-results-table">
              <thead><tr><th>Scenario</th><th>Controller</th><th>Goal</th><th>Min. disk clearance</th><th>Duration</th><th>QP failures</th></tr></thead>
              <tbody>
                {(Object.keys(scenarios) as ScenarioKey[]).flatMap((key) => [
                  { key, name: 'CLF–CBF–QP', data: scenarios[key].cbf },
                  { key, name: 'CLF only', data: scenarios[key].clf },
                ]).map((row) => (
                  <tr key={`${row.key}-${row.name}`} className={row.key === scenario ? 'sn-row-selected' : ''}>
                    <td>{row.key}</td><td>{row.name}</td>
                    <td>{row.data.reached ? <span className="sn-table-yes">Reached</span> : <span className="sn-table-no">Not reached</span>}</td>
                    <td className={row.data.clearance >= 0 ? 'sn-positive' : 'sn-negative'}>{row.data.clearance.toFixed(4)} m</td>
                    <td>{row.data.duration.toFixed(2)} s</td><td>{row.data.qp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sn-data-caveat">{language === 'fr' ? 'Les valeurs affichées sont des résultats de runs déterministes documentés. Les champs non disponibles dans le résumé de référence ne sont pas estimés.' : 'Displayed values are documented deterministic-run results. Fields unavailable in the reference summary are not estimated.'}</p>
        </section>

        <section id="sn-deadlock" className="sn-section sn-deadlock-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">06 / FAILURE ANALYSIS</span><h2>{t.deadlock}</h2></div>
            <p>{t.deadlockText}</p>
          </div>
          <div className="sn-deadlock-banner">
            <div className="sn-deadlock-symbol"><Activity size={27} /></div>
            <div><span>OBSERVED FAILURE MODE</span><strong>{language === 'fr' ? 'Sûreté conservée · Progression perdue' : 'Safety preserved · Progress lost'}</strong><small>G3 · 40.00 s · 4,000 integration steps · 0 QP failures</small></div>
            <div className="sn-deadlock-badge">{language === 'fr' ? 'BLOCAGE' : 'DEADLOCK'}</div>
          </div>
          <div className="sn-metric-grid sn-deadlock-metrics">
            <Metric label="Final lookahead error" value="1.378 m" detail="Goal error at termination" tone="warn" />
            <Metric label="Path length" value="0.586 m" detail="Recorded travelled path" />
            <Metric label="Minimum disk clearance" value="+0.198 m" detail="Positive conservative clearance" tone="good" />
            <Metric label="QP failures" value="0" detail="Solver remained operational" tone="good" />
          </div>
          <div className="sn-deadlock-detail">
            <div className="sn-terminal-state">
              <span className="sn-kicker">TERMINAL ROBOT STATE</span>
              <div className="sn-state-row"><span>Position x</span><strong>0.54009 m</strong></div>
              <div className="sn-state-row"><span>Position y</span><strong>−0.19716 m</strong></div>
              <div className="sn-state-row"><span>Heading θ</span><strong>−0.1538 rad</strong></div>
              <div className="sn-state-row"><span>Linear velocity v</span><strong>≈ 0 m/s</strong></div>
              <div className="sn-state-row"><span>Angular velocity ω</span><strong>≈ 0 rad/s</strong></div>
              <div className="sn-state-row"><span>CLF relaxation δ</span><strong>0.94886</strong></div>
            </div>
            <div className="sn-kkt-card">
              <span className="sn-kicker">OPTIMIZATION DIAGNOSTIC</span>
              <h3>{t.kkt}</h3>
              <div className="sn-kkt-values">
                <div><small>Active barrier h₁</small><strong>≈ 5 × 10⁻¹⁶</strong></div>
                <div><small>Active barrier h₂</small><strong>≈ 1.8 × 10⁻¹⁵</strong></div>
                <div><small>Multiplier μ₁</small><strong>376.0</strong></div>
                <div><small>Multiplier μ₂</small><strong>1399.8</strong></div>
                <div><small>Stationarity residual</small><strong>≈ 8 × 10⁻¹⁴</strong></div>
                <div><small>Nominal command</small><strong>(1.312, 4.185)</strong></div>
              </div>
              <p>{t.kktText}</p>
            </div>
          </div>
          <div className="sn-science-warning"><ShieldCheck size={19} /><p>{language === 'fr' ? 'Conclusion : la sûreté locale mesurée n’implique ni la convergence vers la cible, ni l’absence de blocage. C’est l’un des résultats importants de cette étude.' : 'Conclusion: measured local safety does not imply convergence to the goal or deadlock freedom. This is one of the important findings of this study.'}</p></div>
        </section>

        <section id="sn-recovery" className="sn-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">07 / RECOVERY CASE STUDY</span><h2>{t.recovery}</h2></div>
            <p>{t.recoveryText}</p>
          </div>
          <div className="sn-waypoint-track">
            {[
              ['W1', '(0.50, −0.30)', '1.19 s'],
              ['W2', '(0.50, −0.80)', '4.39 s'],
              ['W3', '(1.80, −0.80)', '12.01 s'],
              ['GOAL', '(2.00, 0.00)', '17.03 s'],
            ].map(([label, position, time], index) => (
              <div className="sn-waypoint" key={label}>
                <div className="sn-waypoint-node">{index === 3 ? <Target size={17} /> : <Waypoints size={17} />}</div>
                <span>{label}</span><strong>{position}</strong><small>{time}</small>
              </div>
            ))}
          </div>
          <div className="sn-metric-grid">
            <Metric label="Final lookahead error" value="0.0499 m" detail="Within 0.05 m goal tolerance" tone="good" />
            <Metric label="Final axle error" value="0.150 m" detail="Different from lookahead error" />
            <Metric label="Path length" value="2.522 m" detail="Waypoint recovery trajectory" />
            <Metric label="Maximum wheel speed" value="5.969 rad/s" detail="Nominal no-load limit" />
          </div>
          <div className="sn-waypoint-details">
            <div><span className="sn-kicker">SAFETY OBSERVATIONS</span><strong>+0.192 m / +0.300 m / +0.315 m</strong><p>{language === 'fr' ? 'Marges disque minimales rapportées pour les trois obstacles.' : 'Reported minimum disk clearances for the three obstacles.'}</p></div>
            <div><span className="sn-kicker">CONTROL OBSERVATIONS</span><strong>0.91 ms mean QP · 2.20 ms max</strong><p>{language === 'fr' ? 'Temps de résolution enregistrés pour cette exécution.' : 'Recorded solver times for this run.'}</p></div>
          </div>
          <div className="sn-caution-box"><ArrowDownRight size={19} /><p>{t.waypointCaution} {language === 'fr' ? 'La première action comprend une commande en marche arrière. Cette séquence ne doit pas être interprétée comme un algorithme autonome de récupération.' : 'The first action includes a reverse command. This sequence should not be interpreted as an autonomous recovery algorithm.'}</p></div>
        </section>

        <section id="sn-limitations" className="sn-section sn-panel-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">08 / SCIENTIFIC TRANSPARENCY</span><h2>{t.limitations}</h2></div>
            <p>{language === 'fr' ? 'Les limites sont explicitées pour délimiter exactement la portée des conclusions expérimentales.' : 'Limitations are stated explicitly to define the exact scope of the experimental conclusions.'}</p>
          </div>
          <div className="sn-limit-list">
            {t.limits.map((item, index) => (
              <div className="sn-limit-item" key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p><ArrowUpRight size={16} /></div>
            ))}
          </div>
          <div className="sn-future-card">
            <span className="sn-kicker">NEXT RESEARCH STEPS</span><h3>{t.next}</h3>
            <div className="sn-future-grid">
              {[
                ['Automatic deadlock detection', 'Detect stagnation before the run terminates.'],
                ['Recovery policy', 'Design and validate a principled recovery mechanism.'],
                ['Robustness study', 'Repeat experiments across seeds and parameter variations.'],
                ['Physical validation', 'Introduce actuator dynamics and test on a real platform.'],
              ].map(([title, detail]) => <div key={title}><ArrowRight size={15} /><strong>{title}</strong><small>{detail}</small></div>)}
            </div>
          </div>
        </section>

        <section id="sn-reproducibility" className="sn-section">
          <div className="sn-section-heading">
            <div><span className="sn-kicker">09 / RESEARCH ARTIFACTS</span><h2>{t.reproducibility}</h2></div>
            <p>{language === 'fr' ? 'Les ressources sont présentées séparément afin de distinguer le code, l’article et les supports de visualisation.' : 'Resources are listed separately to distinguish source code, the research article and visualization material.'}</p>
          </div>
          <div className="sn-tool-grid">
            {tools.map(([name, role]) => <div key={name}><Code2 size={15} /><strong>{name}</strong><small>{role}</small></div>)}
          </div>
          <div className="sn-resource-grid">
            <a href="https://github.com/khourdouch-amine/SAFE_NAV" target="_blank" rel="noreferrer" className="sn-resource-card">
              <Code2 size={24} />
              <span>CODE & EXPERIMENTS</span>
              <strong>{t.repository}</strong>
              <small>github.com/khourdouch-amine/SAFE_NAV</small>
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/projects/safe-nav/SAFE_NAV_Research_Article.pdf"
              target="_blank"
              rel="noreferrer"
              className="sn-resource-card"
            >
              <BookOpen size={24} />
              <span>SCIENTIFIC DOCUMENT</span>
              <strong>{t.paper}</strong>
              <small>PDF · 3.7 MB · {language === 'fr' ? 'Ouvrir l’article' : 'Open research article'}</small>
              <ArrowUpRight size={18} />
            </a>

            <a href="#sn-video-preview" className="sn-resource-card">
              <Play size={24} />
              <span>VISUAL DEMONSTRATION</span>
              <strong>{t.video}</strong>
              <small>MP4 · H.264 · 1280 × 720 · 44.57 s</small>
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="sn-resource-preview-grid">
            <article className="sn-resource-preview sn-paper-preview" id="sn-paper-preview">
              <div className="sn-preview-heading">
                <div>
                  <span>SCIENTIFIC DOCUMENT</span>
                  <h3>{t.paper}</h3>
                </div>
                <a
                  href="/projects/safe-nav/SAFE_NAV_Research_Article.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BookOpen size={15} />
                  {language === 'fr' ? 'Ouvrir le PDF' : 'Open PDF'}
                </a>
              </div>
              <iframe
                className="sn-pdf-frame"
                src="/projects/safe-nav/SAFE_NAV_Research_Article.pdf#toolbar=1&navpanes=0&view=FitH"
                title={language === 'fr' ? 'Article scientifique SAFE_NAV' : 'SAFE_NAV research article'}
                loading="lazy"
              />
              <a
                className="sn-download-link"
                href="/projects/safe-nav/SAFE_NAV_Research_Article.pdf"
                download="SAFE_NAV_Research_Article.pdf"
              >
                <ArrowUpRight size={14} />
                {language === 'fr' ? 'Télécharger l’article scientifique' : 'Download research article'}
              </a>
            </article>

            <article className="sn-resource-preview sn-video-preview" id="sn-video-preview">
              <div className="sn-preview-heading">
                <div>
                  <span>VISUAL DEMONSTRATION</span>
                  <h3>{t.video}</h3>
                </div>
                <a
                  href="/projects/safe-nav/SAFE_NAV_Simulation.mp4"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowUpRight size={15} />
                  {language === 'fr' ? 'Vidéo seule' : 'Open video'}
                </a>
              </div>
              <video
                className="sn-video-player"
                controls
                preload="metadata"
                playsInline
              >
                <source
                  src="/projects/safe-nav/SAFE_NAV_Simulation.mp4"
                  type="video/mp4"
                />
                {language === 'fr'
                  ? 'Votre navigateur ne prend pas en charge la lecture vidéo.'
                  : 'Your browser does not support HTML5 video.'}
              </video>
              <div className="sn-video-meta">
                <span>H.264 / AAC</span>
                <span>1280 × 720</span>
                <span>30 FPS</span>
                <span>44.57 s</span>
              </div>
              <a
                className="sn-download-link"
                href="/projects/safe-nav/SAFE_NAV_Simulation.mp4"
                download="SAFE_NAV_Simulation.mp4"
              >
                <ArrowUpRight size={14} />
                {language === 'fr' ? 'Télécharger la vidéo' : 'Download simulation video'}
              </a>
            </article>
          </div>

          <div className="sn-repro-note">
            <RotateCcw size={18} /><p>{language === 'fr' ? 'Cette étude constitue une étape de préparation à des travaux de recherche en laboratoire. Elle explore la commande sûre et la navigation autonome des systèmes cyber-physiques, en lien avec les thématiques scientifiques du laboratoire CLiC.' : 'This study represents a preparatory step toward laboratory research. It explores safe control and autonomous navigation of cyber-physical systems, in connection with the scientific research themes of the CLiC laboratory.'}</p>
          </div>
        </section>

        <footer className="sn-footer">
          <div className="sn-footer-brand"><span className="sn-brand-mark"><Activity size={18} /></span><strong>SAFE_NAV</strong></div>
          <p>{t.footer}</p>
          <button onClick={() => scrollTo('top')}>BACK TO TOP ↑</button>
        </footer>
      </div>
    </main>
  )
}
