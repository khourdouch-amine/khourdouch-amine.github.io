import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity, ArrowDownRight, ArrowLeft, ArrowUpRight, BookOpen,
  CheckCircle2, ChevronRight, CircleAlert, Compass,
  Database, ExternalLink, FileText, Gauge, GitBranch,
  Layers3, Menu, Play, Radar, RefreshCw, ShieldAlert,
  ShieldCheck, Target, Video, X
} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend,
  Pie, PieChart, ResponsiveContainer, Tooltip,
  XAxis, YAxis
} from "recharts";
import "./DataDrivenSymbolicDashboard.css";

type Language = "en" | "fr";
type Tab =
  | "overview"
  | "dynamics"
  | "symbolic"
  | "navigation"
  | "validation"
  | "reproducibility";

type Episode = {
  initialState: string;
  status: string;
  actions: number;
  goalDistance: number;
  obstacleDistance: number;
};

type DashboardData = {
  dynamics: {
    model: string;
    transitions: { train: number; calibration: number; test: number };
    errors: { target: string; rmse: number; mae: number }[];
    coverage: number;
  };
  navigation: {
    actions: number;
    duration: number;
    initialDistance: number;
    finalDistance: number;
    clearance: number;
    requiredMargin: number;
    actionCounts: Record<string, number>;
    status: string;
  };
  validation: {
    episodes: number;
    successes: number;
    failures: number;
    collisions: number;
    successRate: number;
    results: Episode[];
  };
  symbolic: {
    totalStates: number;
    safeStates: number;
    goalStates: number;
    winningStates: number;
    initialCandidates: number;
    initialWinningStates: number;
    horizon: number;
    headingBins: number;
  };
};

const BASE = `${import.meta.env.BASE_URL}projects/data-driven-symbolic-control/`;
const DATA_URL = `${BASE}data/dashboard_results.json`;
const VIDEO_URL = `${BASE}video/geometric_navigation_3d_industrial.mp4`;
const PAPER_URL = `${BASE}paper/Data_Driven_Symbolic_Modeling_and_Predictive_Navigation_for_Autonomous_Mobile_Robots__An_Experimental_Study.pdf`;
const REPO_URL = "https://github.com/khourdouch-amine/DATA_DRIVEN_SYMBOLIC_CONTROL";

const H03 = {
  horizon: 0.3,
  winning: 960,
  safe: 24320,
  fraction: 960 / 24320,
  iterations: 1,
  candidates: 200,
  initialWinning: 0
};

const H05 = {
  horizon: 0.5,
  winning: 988,
  safe: 24320,
  fraction: 988 / 24320,
  iterations: 2,
  candidates: 200,
  initialWinning: 0
};

const copy = {
  en: {
    eyebrow: "AUTONOMOUS SYSTEMS · RESEARCH PROJECT",
    title: "Data-Driven Symbolic Control",
    subtitle: "Learning-based dynamics, finite-state abstraction and predictive navigation for autonomous mobile robots.",
    status: "Experimental research prototype",
    overview: "Overview",
    dynamics: "Learned dynamics",
    symbolic: "Symbolic abstraction",
    navigation: "Predictive navigation",
    validation: "Independent validation",
    reproducibility: "Reproducibility",
    overviewKicker: "01 / RESEARCH OVERVIEW",
    overviewTitle: "From data to structured decision-making",
    overviewText: "This project investigates a workflow that combines data-driven robot dynamics, a finite symbolic abstraction and predictive navigation. The objective is to study how learned models can support structured planning and safety-oriented reasoning in a differential-drive robot simulation.",
    video: "Simulation film",
    videoText: "Nominal geometric navigation with predictive action filtering.",
    watch: "Watch simulation",
    openPaper: "Read research paper",
    sourceCode: "Source code",
    researchPipeline: "Research pipeline",
    pipeline: ["Learn dynamics", "Build abstraction", "Synthesize policy", "Evaluate navigation"],
    metrics: "Experimental snapshot",
    transitions: "Transitions",
    coverage: "Test coverage",
    winningStates: "Winning states",
    successRate: "Validation success",
    interpretation: "Research interpretation",
    interpretationText: "The nominal navigation experiment reaches its goal, while the independent evaluation reveals limited generalization across the tested initial states. The symbolic reach-avoid computation identifies a non-empty winning set, but none of the 200 tested initial candidates belongs to it.",
    dynamicsKicker: "02 / LEARNED DYNAMICS",
    dynamicsTitle: "Learning a predictive model of robot motion",
    dynamicsText: "A Random Forest regressor estimates the incremental planar motion of a differential-drive robot from its pose representation and wheel angular velocities.",
    model: "Learning model",
    inputs: "Input features",
    outputs: "Predicted increments",
    dataSplit: "Dataset partition",
    training: "Training",
    calibration: "Calibration",
    testing: "Test",
    errorMetrics: "Prediction errors",
    rmse: "RMSE",
    mae: "MAE",
    calibrationTitle: "Empirical uncertainty calibration",
    calibrationText: "The ensemble-spread calibration reaches 94.9% simultaneous interval coverage on the held-out test transitions. This is an empirical result, not a formal probabilistic guarantee.",
    quantile: "Calibration quantile",
    testCoverage: "Test-set coverage",
    symbolicKicker: "03 / SYMBOLIC ABSTRACTION",
    symbolicTitle: "A finite representation of the navigation problem",
    symbolicText: "The continuous robot state is represented through a finite spatial and heading discretization. A sampled reach-avoid computation identifies states that can reach the target while remaining within the encoded safe set.",
    stateSpace: "Abstract state space",
    total: "Total states",
    safe: "Safe states",
    target: "Target states",
    winning: "Winning set",
    heading: "Heading bins",
    horizon: "Prediction horizon",
    comparison: "Reach-avoid experiment comparison",
    winningFraction: "Winning / safe states",
    fixedPoint: "Fixed-point iterations",
    initialCoverage: "Initial candidates in winning set",
    h03Note: "H03: 0.3 s horizon",
    h05Note: "H05: 0.5 s horizon",
    comparisonNote: "H05 contains 28 more winning states than H03 under the tested abstraction. However, both experiments include zero winning states among the 200 initial candidates. This comparison does not establish improved generalization.",
    navigationKicker: "04 / PREDICTIVE NAVIGATION",
    navigationTitle: "Nominal navigation with a predictive action filter",
    navigationText: "A geometric navigation field proposes actions, while a finite-horizon predictive filter evaluates candidate actions against the modeled environment.",
    runStatus: "Nominal run status",
    goalReached: "Goal reached",
    actionsExecuted: "Actions executed",
    simulatedTime: "Simulated time",
    startDistance: "Initial goal distance",
    finalDistance: "Final goal distance",
    clearance: "Minimum chassis clearance",
    required: "Required margin",
    actionDistribution: "Executed action distribution",
    geometryTitle: "Robot and obstacle geometry",
    geometryText: "Conceptual geometry diagram. It is not a reconstruction of the measured robot trajectory.",
    robot: "Robot footprint",
    obstacle: "Circular obstacle",
    goal: "Goal region",
    geometryWarning: "The measured minimum chassis-obstacle clearance is 5.38 cm, compared with a configured 5.00 cm margin. This small surplus is based on sampled simulation checks and does not prove continuous-time collision avoidance.",
    validationKicker: "05 / INDEPENDENT VALIDATION",
    validationTitle: "Testing beyond the nominal initial condition",
    validationText: "Eight independent initial states were evaluated. The results expose the current limitations of the synthesized policy and its workspace coverage.",
    episodes: "Episodes",
    successes: "Successes",
    failures: "Failures",
    collisions: "Observed collisions",
    episodeOutcomes: "Episode outcomes",
    episodeDetails: "Episode-by-episode analysis",
    initialState: "Initial state",
    outcome: "Outcome",
    actions: "Actions",
    goalDistance: "Goal distance",
    obstacleDistance: "Obstacle distance",
    goalReachedStatus: "Goal reached",
    outWorkspace: "Out of workspace",
    policyMissing: "Policy missing",
    validationWarning: "Zero collisions were observed in eight episodes. This small sample is not evidence of a formal safety guarantee. The 12.5% success rate indicates that the current policy does not yet generalize to the tested initial-state distribution.",
    reproducibilityKicker: "06 / REPRODUCIBILITY & OUTLOOK",
    reproducibilityTitle: "Make the experiment inspectable and repeatable",
    reproducibilityText: "The project is organized around source code, experiment outputs, a research report and a simulation recording. These resources support independent inspection of the current prototype.",
    resources: "Research resources",
    report: "Research article",
    reportDescription: "Methods, experimental setup, results and limitations.",
    repository: "GitHub repository",
    repositoryDescription: "Source code, experiment scripts and recorded outputs.",
    simulation: "Simulation video",
    simulationDescription: "Recorded 3D visualization of the nominal navigation experiment.",
    software: "Software and methods",
    outlook: "Limitations and next steps",
    limitations: [
      "The navigation baseline is a geometric controller with finite-horizon action filtering; it is not a Control Barrier Function controller.",
      "The uncertainty calibration and multi-step uncertainty scaling are empirical or heuristic, not formal probabilistic bounds.",
      "The symbolic abstraction uses sampled intra-cell checks and does not establish continuous-time robust reachability.",
      "Independent validation currently covers eight initial states, with one successful episode."
    ],
    nextSteps: [
      "Expand the independent initial-state evaluation and improve workspace coverage.",
      "Investigate why initial candidates fall outside the computed winning set.",
      "Strengthen the uncertainty propagation and abstraction conservatism analysis.",
      "Study formal safety mechanisms and continuous-time verification."
    ],
    footer: "Experimental prototype · Results are reported with their current scope and limitations.",
    loading: "Loading experimental data…",
    loadError: "The experimental JSON data could not be loaded.",
    retry: "Retry",
    back: "Back to portfolio",
    language: "Language",
    viewResource: "Open resource",
    noGuarantee: "No formal guarantee",
    illustrative: "Illustrative diagram",
    featureInputs: ["x", "y", "sin(θ)", "cos(θ)", "ω left", "ω right"],
    featureOutputs: ["Δx", "Δy", "Δθ"]
  },
  fr: {
    eyebrow: "SYSTÈMES AUTONOMES · PROJET DE RECHERCHE",
    title: "Commande symbolique guidée par les données",
    subtitle: "Apprentissage de la dynamique, abstraction à états finis et navigation prédictive pour robots mobiles autonomes.",
    status: "Prototype expérimental de recherche",
    overview: "Vue d'ensemble",
    dynamics: "Dynamique apprise",
    symbolic: "Abstraction symbolique",
    navigation: "Navigation prédictive",
    validation: "Validation indépendante",
    reproducibility: "Reproductibilité",
    overviewKicker: "01 / VUE D'ENSEMBLE",
    overviewTitle: "Des données à la prise de décision structurée",
    overviewText: "Ce projet étudie une chaîne de traitement combinant une dynamique robotique apprise à partir de données, une abstraction symbolique finie et une navigation prédictive. L'objectif est d'étudier comment les modèles appris peuvent soutenir la planification structurée et le raisonnement orienté sécurité dans une simulation de robot différentiel.",
    video: "Film de simulation",
    videoText: "Navigation géométrique nominale avec filtrage prédictif des actions.",
    watch: "Voir la simulation",
    openPaper: "Lire l'article scientifique",
    sourceCode: "Code source",
    researchPipeline: "Chaîne de recherche",
    pipeline: ["Apprendre la dynamique", "Construire l'abstraction", "Synthétiser la politique", "Évaluer la navigation"],
    metrics: "Instantané expérimental",
    transitions: "Transitions",
    coverage: "Couverture test",
    winningStates: "États gagnants",
    successRate: "Réussite validation",
    interpretation: "Interprétation scientifique",
    interpretationText: "L'expérience nominale de navigation atteint son objectif, tandis que l'évaluation indépendante révèle une généralisation limitée sur les états initiaux testés. Le calcul symbolique reach-avoid identifie un ensemble gagnant non vide, mais aucun des 200 états initiaux candidats testés n'en fait partie.",
    dynamicsKicker: "02 / DYNAMIQUE APPRISE",
    dynamicsTitle: "Apprendre un modèle prédictif du mouvement robotique",
    dynamicsText: "Un régresseur Random Forest estime les incréments de mouvement planaires d'un robot différentiel à partir de sa représentation de pose et des vitesses angulaires des roues.",
    model: "Modèle d'apprentissage",
    inputs: "Variables d'entrée",
    outputs: "Incréments prédits",
    dataSplit: "Partition des données",
    training: "Entraînement",
    calibration: "Calibration",
    testing: "Test",
    errorMetrics: "Erreurs de prédiction",
    rmse: "RMSE",
    mae: "MAE",
    calibrationTitle: "Calibration empirique de l'incertitude",
    calibrationText: "La calibration de la dispersion de l'ensemble atteint une couverture simultanée de 94,9 % sur les transitions de test mises à part. Il s'agit d'un résultat empirique, et non d'une garantie probabiliste formelle.",
    quantile: "Quantile de calibration",
    testCoverage: "Couverture sur test",
    symbolicKicker: "03 / ABSTRACTION SYMBOLIQUE",
    symbolicTitle: "Une représentation finie du problème de navigation",
    symbolicText: "L'état continu du robot est représenté par une discrétisation spatiale et angulaire finie. Un calcul reach-avoid échantillonné identifie les états permettant d'atteindre la cible tout en restant dans l'ensemble sûr encodé.",
    stateSpace: "Espace d'états abstraits",
    total: "États totaux",
    safe: "États sûrs",
    target: "États cibles",
    winning: "Ensemble gagnant",
    heading: "Bins d'orientation",
    horizon: "Horizon prédictif",
    comparison: "Comparaison des expériences reach-avoid",
    winningFraction: "États gagnants / sûrs",
    fixedPoint: "Itérations du point fixe",
    initialCoverage: "États initiaux dans l'ensemble gagnant",
    h03Note: "H03 : horizon de 0,3 s",
    h05Note: "H05 : horizon de 0,5 s",
    comparisonNote: "H05 contient 28 états gagnants supplémentaires par rapport à H03 dans l'abstraction testée. Cependant, les deux expériences comptent zéro état gagnant parmi les 200 candidats initiaux. Cette comparaison ne démontre pas une meilleure généralisation.",
    navigationKicker: "04 / NAVIGATION PRÉDICTIVE",
    navigationTitle: "Navigation nominale avec filtre d'actions prédictif",
    navigationText: "Un champ de navigation géométrique propose des actions, tandis qu'un filtre prédictif à horizon fini évalue les actions candidates dans l'environnement modélisé.",
    runStatus: "Statut de l'exécution nominale",
    goalReached: "Objectif atteint",
    actionsExecuted: "Actions exécutées",
    simulatedTime: "Temps simulé",
    startDistance: "Distance initiale à l'objectif",
    finalDistance: "Distance finale à l'objectif",
    clearance: "Dégagement minimal du châssis",
    required: "Marge requise",
    actionDistribution: "Distribution des actions exécutées",
    geometryTitle: "Géométrie du robot et de l'obstacle",
    geometryText: "Schéma géométrique conceptuel. Il ne représente pas la trajectoire mesurée du robot.",
    robot: "Empreinte du robot",
    obstacle: "Obstacle circulaire",
    goal: "Zone cible",
    geometryWarning: "Le dégagement minimal mesuré entre le châssis et l'obstacle est de 5,38 cm, contre une marge configurée de 5,00 cm. Ce faible surplus repose sur des vérifications échantillonnées en simulation et ne prouve pas l'absence de collision en temps continu.",
    validationKicker: "05 / VALIDATION INDÉPENDANTE",
    validationTitle: "Évaluer au-delà de la condition initiale nominale",
    validationText: "Huit états initiaux indépendants ont été évalués. Les résultats révèlent les limites actuelles de la politique synthétisée et de sa couverture de l'espace de travail.",
    episodes: "Épisodes",
    successes: "Succès",
    failures: "Échecs",
    collisions: "Collisions observées",
    episodeOutcomes: "Résultats des épisodes",
    episodeDetails: "Analyse épisode par épisode",
    initialState: "État initial",
    outcome: "Résultat",
    actions: "Actions",
    goalDistance: "Distance à l'objectif",
    obstacleDistance: "Distance à l'obstacle",
    goalReachedStatus: "Objectif atteint",
    outWorkspace: "Hors espace de travail",
    policyMissing: "Politique absente",
    validationWarning: "Aucune collision n'a été observée sur huit épisodes. Cet échantillon limité ne constitue pas une garantie formelle de sécurité. Le taux de réussite de 12,5 % indique que la politique actuelle ne généralise pas encore à la distribution des états initiaux testés.",
    reproducibilityKicker: "06 / REPRODUCTIBILITÉ & PERSPECTIVES",
    reproducibilityTitle: "Rendre l'expérience inspectable et reproductible",
    reproducibilityText: "Le projet s'appuie sur le code source, les sorties expérimentales, un rapport de recherche et un enregistrement de simulation. Ces ressources permettent d'inspecter indépendamment le prototype actuel.",
    resources: "Ressources scientifiques",
    report: "Article scientifique",
    reportDescription: "Méthodes, protocole expérimental, résultats et limites.",
    repository: "Dépôt GitHub",
    repositoryDescription: "Code source, scripts expérimentaux et résultats enregistrés.",
    simulation: "Vidéo de simulation",
    simulationDescription: "Visualisation 3D enregistrée de l'expérience nominale de navigation.",
    software: "Environnement logiciel et méthodes",
    outlook: "Limites et prochaines étapes",
    limitations: [
      "La référence de navigation est un contrôleur géométrique avec filtrage prédictif à horizon fini ; ce n'est pas un contrôleur à fonction barrière (CBF).",
      "La calibration de l'incertitude et sa mise à l'échelle multi-pas sont empiriques ou heuristiques, et non des bornes probabilistes formelles.",
      "L'abstraction symbolique utilise des vérifications intra-cellule échantillonnées et n'établit pas une atteignabilité robuste en temps continu.",
      "La validation indépendante couvre actuellement huit états initiaux, avec un seul épisode réussi."
    ],
    nextSteps: [
      "Élargir l'évaluation des états initiaux indépendants et améliorer la couverture de l'espace de travail.",
      "Étudier pourquoi les états initiaux candidats sont en dehors de l'ensemble gagnant calculé.",
      "Renforcer l'analyse de propagation de l'incertitude et du conservatisme de l'abstraction.",
      "Étudier des mécanismes formels de sécurité et la vérification en temps continu."
    ],
    footer: "Prototype expérimental · Les résultats sont présentés avec leur portée et leurs limites actuelles.",
    loading: "Chargement des données expérimentales…",
    loadError: "Impossible de charger les données expérimentales JSON.",
    retry: "Réessayer",
    back: "Retour au portfolio",
    language: "Langue",
    viewResource: "Ouvrir la ressource",
    noGuarantee: "Aucune garantie formelle",
    illustrative: "Schéma illustratif",
    featureInputs: ["x", "y", "sin(θ)", "cos(θ)", "ω gauche", "ω droite"],
    featureOutputs: ["Δx", "Δy", "Δθ"]
  }
};

const number = (value: number, digits = 2) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);

const statusLabel = (status: string, t: typeof copy.en) => {
  if (status === "goal_reached") return t.goalReachedStatus;
  if (status === "policy_missing") return t.policyMissing;
  return t.outWorkspace;
};

function MetricCard({
  label, value, detail, icon: Icon, accent = "cyan"
}: {
  label: string; value: string; detail?: string;
  icon: typeof Activity; accent?: string;
}) {
  return (
    <motion.div
      className={`dd-metric dd-accent-${accent}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="dd-metric-top">
        <span>{label}</span>
        <Icon size={18} />
      </div>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </motion.div>
  );
}

function SectionHeading({
  kicker, title, description
}: { kicker: string; title: string; description: string }) {
  return (
    <div className="dd-section-heading">
      <span className="dd-kicker">{kicker}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Panel({
  title, subtitle, children, className = ""
}: {
  title: string; subtitle?: string; children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`dd-panel ${className}`}>
      <div className="dd-panel-heading">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function RobotGeometry({ t }: { t: typeof copy.en }) {
  return (
    <div className="dd-geometry">
      <svg viewBox="0 0 680 330" role="img" aria-label={t.geometryText}>
        <defs>
          <pattern id="dd-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#253a4e" strokeWidth="1" />
          </pattern>
          <radialGradient id="dd-obstacle">
            <stop offset="0%" stopColor="#f28b67" stopOpacity=".42" />
            <stop offset="100%" stopColor="#f28b67" stopOpacity=".08" />
          </radialGradient>
        </defs>
        <rect x="10" y="10" width="660" height="300" rx="14" fill="url(#dd-grid)" />
        <circle cx="440" cy="155" r="70" fill="url(#dd-obstacle)" stroke="#f28b67" strokeWidth="2" strokeDasharray="6 5" />
        <circle cx="440" cy="155" r="5" fill="#f28b67" />
        <rect x="540" y="95" width="82" height="82" rx="18" fill="#48c9bb" fillOpacity=".12" stroke="#48c9bb" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="581" cy="136" r="7" fill="#48c9bb" />
        <g transform="translate(155 174) rotate(-18)">
          <rect x="-42" y="-32" width="84" height="64" rx="12" fill="#4a8fe5" fillOpacity=".22" stroke="#66a9ff" strokeWidth="2.5" />
          <rect x="-49" y="-24" width="9" height="48" rx="3" fill="#66a9ff" />
          <rect x="40" y="-24" width="9" height="48" rx="3" fill="#66a9ff" />
          <path d="M 0 0 L 28 0 L 18 -9 M 28 0 L 18 9" fill="none" stroke="#d7eaff" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M 210 174 Q 290 80 350 112" fill="none" stroke="#8c9eb6" strokeWidth="2" strokeDasharray="5 7" opacity=".7" />
        <text x="155" y="230" textAnchor="middle" fill="#a9c9ef" fontSize="13">{t.robot}</text>
        <text x="440" y="247" textAnchor="middle" fill="#f2a084" fontSize="13">{t.obstacle}</text>
        <text x="581" y="205" textAnchor="middle" fill="#75d8ce" fontSize="13">{t.goal}</text>
        <text x="24" y="292" fill="#718ba4" fontSize="11">{t.illustrative}</text>
      </svg>
      <div className="dd-geometry-legend">
        <span><i className="dd-dot dd-dot-blue" />{t.robot}</span>
        <span><i className="dd-dot dd-dot-orange" />{t.obstacle}</span>
        <span><i className="dd-dot dd-dot-teal" />{t.goal}</span>
      </div>
    </div>
  );
}

export default function DataDrivenSymbolicDashboard() {
  const [language, setLanguage] = useState<Language>("en");
  const [tab, setTab] = useState<Tab>("overview");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedEpisode, setSelectedEpisode] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = copy[language];

  const loadData = () => {
    setLoading(true);
    setLoadError(false);
    fetch(DATA_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load dashboard data");
        return response.json();
      })
      .then((result: DashboardData) => setData(result))
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const tabs: { id: Tab; label: string; icon: typeof Activity; number: string }[] = [
    { id: "overview", label: t.overview, icon: Radar, number: "01" },
    { id: "dynamics", label: t.dynamics, icon: Activity, number: "02" },
    { id: "symbolic", label: t.symbolic, icon: Layers3, number: "03" },
    { id: "navigation", label: t.navigation, icon: Compass, number: "04" },
    { id: "validation", label: t.validation, icon: ShieldCheck, number: "05" },
    { id: "reproducibility", label: t.reproducibility, icon: Database, number: "06" }
  ];

  const errorChart = useMemo(() =>
    data?.dynamics.errors.map((item) => ({
      target: item.target.replace("delta_", "Δ"),
      RMSE: item.rmse,
      MAE: item.mae
    })) ?? [], [data]);

  const actionChart = useMemo(() =>
    Object.entries(data?.navigation.actionCounts ?? {}).map(([name, value]) => ({
      name: name.replaceAll("_", " "),
      actions: value
    })), [data]);

  const validationChart = useMemo(() => {
    if (!data) return [];
    return [
      { name: t.goalReachedStatus, value: data.validation.successes, fill: "#48c9bb" },
      {
        name: t.outWorkspace,
        value: data.validation.results.filter((r) => r.status === "out_of_workspace").length,
        fill: "#ed9a65"
      },
      {
        name: t.policyMissing,
        value: data.validation.results.filter((r) => r.status === "policy_missing").length,
        fill: "#9b8ce8"
      }
    ];
  }, [data, t]);

  const selected = data?.validation.results[selectedEpisode];

  const changeTab = (next: Tab) => {
    setTab(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="dd-loading">
        <div className="dd-loader" />
        <p>{t.loading}</p>
      </div>
    );
  }

  if (loadError || !data) {
    return (
      <div className="dd-loading">
        <CircleAlert size={32} />
        <p>{t.loadError}</p>
        <button className="dd-button dd-button-primary" onClick={loadData}>
          <RefreshCw size={16} /> {t.retry}
        </button>
      </div>
    );
  }

  return (
    <main className="dd-dashboard">
      <div className="dd-background-glow dd-glow-one" />
      <div className="dd-background-glow dd-glow-two" />

      <header className="dd-topbar">
        <a className="dd-back-link" href={`${import.meta.env.BASE_URL}#/projects`}>
          <ArrowLeft size={16} /> {t.back}
        </a>
        <div className="dd-topbar-actions">
          <span className="dd-topbar-label">{t.language}</span>
          <div className="dd-language-switch">
            <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
            <button className={language === "fr" ? "active" : ""} onClick={() => setLanguage("fr")}>FR</button>
          </div>
          <button
            className="dd-mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <section className="dd-hero">
        <div className="dd-hero-copy">
          <div className="dd-eyebrow"><span />{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p className="dd-hero-subtitle">{t.subtitle}</p>
          <div className="dd-hero-status"><span className="dd-status-pulse" />{t.status}</div>
          <div className="dd-hero-links">
            <a className="dd-button dd-button-primary" href={PAPER_URL} target="_blank" rel="noreferrer">
              <BookOpen size={17} /> {t.openPaper} <ExternalLink size={14} />
            </a>
            <a className="dd-button dd-button-secondary" href={REPO_URL} target="_blank" rel="noreferrer">
              <GitBranch size={17} /> {t.sourceCode} <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <div className="dd-hero-visual" aria-hidden="true">
          <div className="dd-orbit dd-orbit-one" />
          <div className="dd-orbit dd-orbit-two" />
          <div className="dd-orbit-core"><Activity size={42} /></div>
          <div className="dd-orbit-node dd-node-a"><Database size={18} /></div>
          <div className="dd-orbit-node dd-node-b"><Layers3 size={18} /></div>
          <div className="dd-orbit-node dd-node-c"><Target size={18} /></div>
          <div className="dd-hero-visual-label">LEARN → ABSTRACT → CONTROL</div>
        </div>
      </section>

      <nav className={`dd-navigation ${mobileMenuOpen ? "dd-nav-open" : ""}`} aria-label="Dashboard sections">
        {tabs.map(({ id, label, icon: Icon, number: index }) => (
          <button
            key={id}
            className={`dd-nav-item ${tab === id ? "active" : ""}`}
            onClick={() => changeTab(id)}
            aria-current={tab === id ? "page" : undefined}
          >
            <span className="dd-nav-number">{index}</span>
            <Icon size={16} />
            <span>{label}</span>
            {tab === id && <motion.i layoutId="dd-nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="dd-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="dd-tab-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {tab === "overview" && (
              <>
                <SectionHeading kicker={t.overviewKicker} title={t.overviewTitle} description={t.overviewText} />

                <div className="dd-video-layout">
                  <Panel title={t.video} subtitle={t.videoText} className="dd-video-panel">
                    <div className="dd-video-frame">
                      <video controls preload="metadata" poster="">
                        <source src={VIDEO_URL} type="video/mp4" />
                      </video>
                    </div>
                  </Panel>
                  <div className="dd-video-side">
                    <div className="dd-video-side-icon"><Play size={24} /></div>
                    <h3>{t.watch}</h3>
                    <p>{t.videoText}</p>
                    <a href={VIDEO_URL} target="_blank" rel="noreferrer" className="dd-text-link">
                      {t.viewResource} <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="dd-subheading"><span>{t.metrics}</span><i /></div>
                <div className="dd-metrics-grid">
                  <MetricCard label={t.transitions} value={number(data.dynamics.transitions.train + data.dynamics.transitions.calibration + data.dynamics.transitions.test, 0)} detail="Train + calibration + test" icon={Database} />
                  <MetricCard label={t.coverage} value={`${(data.dynamics.coverage * 100).toFixed(1)}%`} detail="Empirical test coverage" icon={Activity} />
                  <MetricCard label={t.winningStates} value={number(data.symbolic.winningStates, 0)} detail="H05 reach-avoid set" icon={Layers3} accent="violet" />
                  <MetricCard label={t.successRate} value={`${(data.validation.successRate * 100).toFixed(1)}%`} detail={`${data.validation.successes} / ${data.validation.episodes} episodes`} icon={Gauge} accent="orange" />
                </div>

                <Panel title={t.researchPipeline}>
                  <div className="dd-pipeline">
                    {t.pipeline.map((step, index) => (
                      <div className="dd-pipeline-step" key={step}>
                        <div className="dd-pipeline-icon">{[<Activity />, <Layers3 />, <Compass />, <ShieldCheck />][index]}</div>
                        <span className="dd-pipeline-index">STEP 0{index + 1}</span>
                        <strong>{step}</strong>
                        {index < 3 && <ChevronRight className="dd-pipeline-arrow" size={18} />}
                      </div>
                    ))}
                  </div>
                </Panel>

                <div className="dd-insight-card">
                  <div className="dd-insight-icon"><CircleAlert size={21} /></div>
                  <div><h3>{t.interpretation}</h3><p>{t.interpretationText}</p></div>
                </div>
              </>
            )}

            {tab === "dynamics" && (
              <>
                <SectionHeading kicker={t.dynamicsKicker} title={t.dynamicsTitle} description={t.dynamicsText} />
                <div className="dd-model-banner">
                  <div className="dd-model-symbol"><Activity size={27} /></div>
                  <div><span>{t.model}</span><strong>{data.dynamics.model}</strong></div>
                  <div className="dd-model-detail"><span>INPUT DIMENSION</span><strong>6 features</strong></div>
                  <div className="dd-model-detail"><span>OUTPUT DIMENSION</span><strong>3 increments</strong></div>
                </div>

                <div className="dd-feature-grid">
                  <Panel title={t.inputs}>
                    <div className="dd-feature-chips">{t.featureInputs.map((feature) => <span key={feature}>{feature}</span>)}</div>
                  </Panel>
                  <Panel title={t.outputs}>
                    <div className="dd-feature-chips dd-output-chips">{t.featureOutputs.map((feature) => <span key={feature}>{feature}</span>)}</div>
                  </Panel>
                </div>

                <Panel title={t.dataSplit} subtitle={`${number(data.dynamics.transitions.train + data.dynamics.transitions.calibration + data.dynamics.transitions.test, 0)} total transitions`}>
                  <div className="dd-split-bar">
                    <div style={{ width: `${100 * data.dynamics.transitions.train / 20000}%` }} />
                    <div style={{ width: `${100 * data.dynamics.transitions.calibration / 20000}%` }} />
                    <div style={{ width: `${100 * data.dynamics.transitions.test / 20000}%` }} />
                  </div>
                  <div className="dd-split-legend">
                    <span><i className="dd-dot dd-dot-blue" />{t.training}<strong>{number(data.dynamics.transitions.train, 0)}</strong><small>70%</small></span>
                    <span><i className="dd-dot dd-dot-violet" />{t.calibration}<strong>{number(data.dynamics.transitions.calibration, 0)}</strong><small>15%</small></span>
                    <span><i className="dd-dot dd-dot-teal" />{t.testing}<strong>{number(data.dynamics.transitions.test, 0)}</strong><small>15%</small></span>
                  </div>
                </Panel>

                <Panel title={t.errorMetrics} subtitle="Prediction error by learned output">
                  <div className="dd-chart">
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={errorChart} margin={{ top: 16, right: 12, left: 8, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#263b4e" vertical={false} />
                        <XAxis dataKey="target" stroke="#91a7ba" tickLine={false} axisLine={false} />
                        <YAxis stroke="#91a7ba" tickLine={false} axisLine={false} tickFormatter={(v) => number(v, 3)} />
                        <Tooltip contentStyle={{ background: "#102235", border: "1px solid #2c465d", borderRadius: 10, color: "#e9f2fa" }} />
                        <Legend />
                        <Bar dataKey="RMSE" fill="#59a5ef" radius={[5, 5, 0, 0]} />
                        <Bar dataKey="MAE" fill="#48c9bb" radius={[5, 5, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="dd-error-table">
                    {data.dynamics.errors.map((item) => (
                      <div key={item.target}>
                        <strong>{item.target}</strong>
                        <span>{t.rmse}: {item.rmse.toFixed(6)}</span>
                        <span>{t.mae}: {item.mae.toFixed(6)}</span>
                      </div>
                    ))}
                  </div>
                </Panel>

                <div className="dd-calibration-card">
                  <div className="dd-calibration-icon"><ShieldCheck size={23} /></div>
                  <div className="dd-calibration-copy"><span className="dd-kicker">{t.calibrationTitle}</span><p>{t.calibrationText}</p></div>
                  <div className="dd-calibration-values">
                    <strong>{(data.dynamics.coverage * 100).toFixed(1)}%</strong><span>{t.testCoverage}</span>
                    <strong>2.548</strong><span>{t.quantile}</span>
                  </div>
                </div>
              </>
            )}

            {tab === "symbolic" && (
              <>
                <SectionHeading kicker={t.symbolicKicker} title={t.symbolicTitle} description={t.symbolicText} />
                <div className="dd-symbolic-hero">
                  <div><span>{t.stateSpace}</span><strong>{number(data.symbolic.totalStates, 0)}</strong><small>40 × 40 spatial cells × 16 headings</small></div>
                  <div className="dd-symbolic-ring"><div><strong>{(100 * data.symbolic.winningStates / data.symbolic.safeStates).toFixed(2)}%</strong><span>{t.winningFraction}</span></div></div>
                </div>
                <div className="dd-metrics-grid dd-four">
                  <MetricCard label={t.safe} value={number(data.symbolic.safeStates, 0)} icon={ShieldCheck} />
                  <MetricCard label={t.target} value={number(data.symbolic.goalStates, 0)} icon={Target} accent="orange" />
                  <MetricCard label={t.winning} value={number(data.symbolic.winningStates, 0)} icon={Layers3} accent="violet" />
                  <MetricCard label={t.heading} value={String(data.symbolic.headingBins)} icon={Compass} />
                </div>

                <Panel title={t.comparison} subtitle="H03 and H05 finite-horizon experiments">
                  <div className="dd-horizon-cards">
                    {[{ ...H03, label: "H03", fill: "#8e91d8" }, { ...H05, label: "H05", fill: "#48c9bb" }].map((experiment) => (
                      <div className="dd-horizon-card" key={experiment.label}>
                        <div className="dd-horizon-top"><span>{experiment.label}</span><small>{experiment.horizon.toFixed(1)} s</small></div>
                        <strong>{experiment.winning}</strong>
                        <span>{t.winning} / {number(experiment.safe, 0)} {t.safe.toLowerCase()}</span>
                        <div className="dd-mini-track"><i style={{ width: `${experiment.fraction * 100}%`, background: experiment.fill }} /></div>
                        <div className="dd-horizon-meta"><span>{t.fixedPoint}: {experiment.iterations}</span><span>{(experiment.fraction * 100).toFixed(3)}%</span></div>
                        <div className="dd-horizon-meta"><span>{t.initialCoverage}</span><strong>{experiment.initialWinning}/{experiment.candidates}</strong></div>
                      </div>
                    ))}
                  </div>
                  <div className="dd-comparison-note"><CircleAlert size={19} /><p>{t.comparisonNote}</p></div>
                </Panel>

                <Panel title={t.horizon}>
                  <div className="dd-horizon-visual">
                    <div><span>H03</span><strong>0.3 s</strong><i style={{ width: "60%" }} /></div>
                    <div><span>H05</span><strong>0.5 s</strong><i style={{ width: "100%" }} /></div>
                  </div>
                  <p className="dd-small-note">H05 uses five rollout steps at 0.1 s per micro-step. The multi-step uncertainty scaling is heuristic, not a formal bound.</p>
                </Panel>
              </>
            )}

            {tab === "navigation" && (
              <>
                <SectionHeading kicker={t.navigationKicker} title={t.navigationTitle} description={t.navigationText} />
                <div className="dd-run-banner">
                  <div className="dd-run-icon"><CheckCircle2 size={25} /></div>
                  <div><span>{t.runStatus}</span><strong>{t.goalReached}</strong></div>
                  <span className="dd-run-tag">{data.navigation.status}</span>
                </div>
                <div className="dd-metrics-grid">
                  <MetricCard label={t.actionsExecuted} value={String(data.navigation.actions)} icon={Activity} />
                  <MetricCard label={t.simulatedTime} value={`${number(data.navigation.duration, 1)} s`} icon={Gauge} />
                  <MetricCard label={t.startDistance} value={`${number(data.navigation.initialDistance, 3)} m`} icon={Target} />
                  <MetricCard label={t.finalDistance} value={`${number(data.navigation.finalDistance, 3)} m`} icon={ArrowDownRight} />
                </div>

                <div className="dd-navigation-grid">
                  <Panel title={t.geometryTitle} subtitle={t.geometryText}>
                    <RobotGeometry t={t} />
                  </Panel>
                  <Panel title={t.actionDistribution}>
                    <div className="dd-chart">
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={actionChart} layout="vertical" margin={{ left: 15, right: 18, top: 5, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#263b4e" horizontal={false} />
                          <XAxis type="number" stroke="#91a7ba" tickLine={false} axisLine={false} />
                          <YAxis dataKey="name" type="category" stroke="#c1d1df" tickLine={false} axisLine={false} width={90} />
                          <Tooltip contentStyle={{ background: "#102235", border: "1px solid #2c465d", borderRadius: 10, color: "#e9f2fa" }} />
                          <Bar dataKey="actions" fill="#59a5ef" radius={[0, 5, 5, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Panel>
                </div>

                <div className="dd-clearance-grid">
                  <MetricCard label={t.clearance} value={`${(data.navigation.clearance * 100).toFixed(2)} cm`} detail="Sampled minimum" icon={ShieldCheck} accent="teal" />
                  <MetricCard label={t.required} value={`${(data.navigation.requiredMargin * 100).toFixed(2)} cm`} detail="Configured margin" icon={ShieldAlert} accent="orange" />
                </div>
                <div className="dd-warning"><ShieldAlert size={20} /><p>{t.geometryWarning}</p></div>
              </>
            )}

            {tab === "validation" && (
              <>
                <SectionHeading kicker={t.validationKicker} title={t.validationTitle} description={t.validationText} />
                <div className="dd-metrics-grid">
                  <MetricCard label={t.episodes} value={String(data.validation.episodes)} icon={Database} />
                  <MetricCard label={t.successes} value={String(data.validation.successes)} icon={CheckCircle2} accent="teal" />
                  <MetricCard label={t.failures} value={String(data.validation.failures)} icon={CircleAlert} accent="orange" />
                  <MetricCard label={t.collisions} value={String(data.validation.collisions)} icon={ShieldCheck} accent="violet" />
                </div>

                <div className="dd-validation-grid">
                  <Panel title={t.episodeOutcomes} subtitle={`${(data.validation.successRate * 100).toFixed(1)}% success rate`}>
                    <div className="dd-chart dd-pie-chart">
                      <ResponsiveContainer width="100%" height={270}>
                        <PieChart>
                          <Pie data={validationChart} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={68} outerRadius={104} paddingAngle={4}>
                            {validationChart.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                          </Pie>
                          <Tooltip contentStyle={{ background: "#102235", border: "1px solid #2c465d", borderRadius: 10, color: "#e9f2fa" }} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </Panel>
                  <Panel title={t.episodeDetails} subtitle="Select an episode to inspect its outcome">
                    <div className="dd-episode-selector">
                      {data.validation.results.map((episode, index) => (
                        <button
                          key={episode.initialState}
                          className={selectedEpisode === index ? "active" : ""}
                          onClick={() => setSelectedEpisode(index)}
                          aria-pressed={selectedEpisode === index}
                        >
                          <span>EP {String(index + 1).padStart(2, "0")}</span>
                          <i className={`dd-episode-dot ${episode.status}`} />
                        </button>
                      ))}
                    </div>
                    {selected && (
                      <div className="dd-episode-detail">
                        <div className="dd-episode-detail-top">
                          <strong>{selected.initialState}</strong>
                          <span className={`dd-status-pill ${selected.status}`}>{statusLabel(selected.status, t)}</span>
                        </div>
                        <div className="dd-episode-detail-metrics">
                          <div><span>{t.actions}</span><strong>{selected.actions}</strong></div>
                          <div><span>{t.goalDistance}</span><strong>{number(selected.goalDistance, 3)} m</strong></div>
                          <div><span>{t.obstacleDistance}</span><strong>{number(selected.obstacleDistance, 3)} m</strong></div>
                        </div>
                      </div>
                    )}
                  </Panel>
                </div>

                <Panel title={t.episodeDetails}>
                  <div className="dd-table-wrap">
                    <table className="dd-table">
                      <thead><tr><th>{t.initialState}</th><th>{t.outcome}</th><th>{t.actions}</th><th>{t.goalDistance}</th><th>{t.obstacleDistance}</th></tr></thead>
                      <tbody>
                        {data.validation.results.map((episode) => (
                          <tr key={episode.initialState}>
                            <td><strong>{episode.initialState}</strong></td>
                            <td><span className={`dd-status-pill ${episode.status}`}>{statusLabel(episode.status, t)}</span></td>
                            <td>{episode.actions}</td>
                            <td>{number(episode.goalDistance, 3)} m</td>
                            <td>{number(episode.obstacleDistance, 3)} m</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Panel>

                <div className="dd-warning"><CircleAlert size={20} /><p>{t.validationWarning}</p></div>
              </>
            )}

            {tab === "reproducibility" && (
              <>
                <SectionHeading kicker={t.reproducibilityKicker} title={t.reproducibilityTitle} description={t.reproducibilityText} />
                <div className="dd-resource-grid">
                  <a className="dd-resource-card" href={PAPER_URL} target="_blank" rel="noreferrer">
                    <div className="dd-resource-icon"><FileText size={23} /></div>
                    <span>PDF · RESEARCH ARTICLE</span>
                    <h3>{t.report}</h3><p>{t.reportDescription}</p>
                    <b>{t.viewResource} <ArrowUpRight size={15} /></b>
                  </a>
                  <a className="dd-resource-card" href={REPO_URL} target="_blank" rel="noreferrer">
                    <div className="dd-resource-icon"><GitBranch size={23} /></div>
                    <span>GIT · SOURCE CODE</span>
                    <h3>{t.repository}</h3><p>{t.repositoryDescription}</p>
                    <b>{t.viewResource} <ArrowUpRight size={15} /></b>
                  </a>
                  <a className="dd-resource-card" href={VIDEO_URL} target="_blank" rel="noreferrer">
                    <div className="dd-resource-icon"><Video size={23} /></div>
                    <span>MP4 · SIMULATION</span>
                    <h3>{t.simulation}</h3><p>{t.simulationDescription}</p>
                    <b>{t.viewResource} <ArrowUpRight size={15} /></b>
                  </a>
                </div>

                <Panel title={t.software}>
                  <div className="dd-tech-grid">
                    {["Python 3.12", "NumPy", "SciPy", "scikit-learn", "ROS 2", "Gazebo", "Matplotlib", "JSON experiment records"].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <p className="dd-small-note">The list summarizes the main project environment and methods; consult the repository for exact dependencies and execution instructions.</p>
                </Panel>

                <Panel title={t.outlook}>
                  <div className="dd-outlook-grid">
                    <div><span className="dd-kicker">CURRENT LIMITATIONS</span>{t.limitations.map((item) => <p className="dd-outlook-item" key={item}><CircleAlert size={16} />{item}</p>)}</div>
                    <div><span className="dd-kicker">RESEARCH DIRECTIONS</span>{t.nextSteps.map((item) => <p className="dd-outlook-item" key={item}><ArrowUpRight size={16} />{item}</p>)}</div>
                  </div>
                </Panel>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="dd-footer">
        <div><span className="dd-footer-mark">DSC</span><span>{t.footer}</span></div>
        <span>DATA-DRIVEN SYMBOLIC CONTROL · 2026</span>
      </footer>
    </main>
  );
}
