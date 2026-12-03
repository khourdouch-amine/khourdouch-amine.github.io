import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Braces,
  CarFront, CheckCircle2, ChevronDown, CircleAlert, Code2,
  Compass, ExternalLink, GitBranch, Layers3, LockKeyhole,
  MoveHorizontal, Network, Orbit, Route, ShieldCheck,
  SlidersHorizontal, Sparkles, Target, Waypoints, Zap,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import './MonotonicityDashboard.css'

type Scenario = 'following' | 'leftTurn'
type SafetyMode = 'strict' | 'relaxed'

const content = {
  EN: {
    eyebrow: 'RESEARCH PAPER STUDY · INDEPENDENT IMPLEMENTATION',
    title: 'Monotonicity-Based',
    titleAccent: 'Symbolic Control',
    subtitle: 'A study of safety synthesis for autonomous driving scenarios',
    description: 'An interactive technical exploration of monotone dynamical systems, order-preserving abstractions and symbolic controller synthesis, based on the work of Smith, Saoud and Arcak.',
    original: 'Original scientific article',
    study: 'Independent study',
    implementation: 'Independent implementation',
    explore: 'Explore the study',
    source: 'Read original paper',
    status: 'Implementation status',
    statusText: 'Source code available · Numerical experiments not yet verified',
    nav: ['Overview', 'Mathematical foundations', 'Mathematical derivations & proofs', 'Vehicle following', 'Implementation methodology', 'Evidence & results', 'Assumptions & limitations', 'Reproducibility'],
    overview: 'Research overview',
    overviewLead: 'From continuous vehicle dynamics to tractable safety controllers.',
    overviewText: 'The central idea is to exploit monotonicity: when a system preserves a partial order, the safety of an entire region can sometimes be inferred from the behaviour of carefully selected extremal states. This can reduce the computational burden of symbolic controller synthesis.',
    question: 'The research question',
    questionText: 'Can order structure in vehicle dynamics be used to construct safety-preserving controllers without exhaustively evaluating every state–input combination?',
    principle: 'Core principle',
    principleText: 'Use the order relation and monotone dynamics to identify conservative extremal representatives of state-space cells.',
    pipeline: 'From model to controller',
    pipelineItems: [
      ['01', 'Model', 'Define vehicle dynamics, constraints and unsafe sets.'],
      ['02', 'Order', 'Establish a compatible partial order on states and inputs.'],
      ['03', 'Discretize', 'Partition the continuous state space into cells.'],
      ['04', 'Synthesize', 'Compute a controlled invariant safe set by fixed-point iteration.'],
      ['05', 'Validate', 'Evaluate closed-loop behaviour and modelling assumptions.'],
    ],
    foundations: 'Mathematical foundations',
    foundationsLead: 'The structure that makes symbolic synthesis more efficient.',
    partialOrder: 'Partial orders',
    partialOrderText: 'A partial order compares states according to their safety-relevant physical meaning. It is not a distance metric: two states may be incomparable.',
    monotonicity: 'Monotone dynamics',
    monotonicityText: 'A system is monotone when ordered initial states and ordered inputs produce trajectories that preserve the relevant order, under the stated assumptions.',
    lowerClosure: 'Lower-closed safe sets',
    lowerClosureText: 'For a lower-closed set, if a state belongs to the set, every state below it in the order also belongs to the set. This structure supports extremal-cell reasoning.',
    upperClosure: 'Upper-closed specifications',
    upperClosureText: 'Some specifications, notably the go region in the left-turn construction, use the opposite closure direction. The order must be interpreted in context.',
    orderDiagram: 'Conceptual order structure',
    orderDiagramNote: 'Schematic illustration only · not experimental data',
    orderBottom: 'Less hazardous',
    orderTop: 'More hazardous',
    orderCaption: 'An ordered state space can be represented by comparable and incomparable states. Extremal points are used to reason about a cell.',
    following: 'Vehicle following',
    followingLead: 'Longitudinal safety under uncertain vehicle behaviour.',
    followingModel: 'State and dynamics',
    followingText: 'The state is x = (h, v, vL): inter-vehicle distance, ego-vehicle speed and leader speed. The ego vehicle is modelled through longitudinal force, aerodynamic drag and bounded control input.',
    followingOrder: 'State order used in the implementation',
    followingOrderText: 'x₁ ≼ x₂ when h₁ ≥ h₂, v₁ ≤ v₂ and vL₁ ≥ vL₂. In this convention, a larger state is more hazardous: less headway, higher ego speed and lower leader speed.',
    followingInput: 'Input order',
    followingInputText: 'The implementation orders the ego traction/braking force by T₁ ≤ T₂. Its synthesis exploits the monotonicity structure and explores the minimum input in the lower-closed construction.',
    followingCorner: 'Worst-case cell representative',
    followingCornerText: 'For each cell, the upper corner in the chosen order is (hmin, vmax, vLmin). The implementation propagates this corner and checks intermediate integration states.',
    followingParameters: 'Model and discretization parameters',
    parameter: 'Parameter',
    value: 'Value',
    type: 'Nature',
    physical: 'Physical/model',
    implementationChoice: 'Implementation choice',
    followingRows: [
      ['Vehicle mass M', '2044 kg', 'Physical parameter'],
      ['Wheel radius Rw', '0.3074 m', 'Physical parameter'],
      ['Frontal area A', '2.6292 m²', 'Physical parameter'],
      ['Air density ρ', '1.206 kg/m³', 'Physical parameter'],
      ['Drag coefficient CD', '0.20–0.40', 'Uncertainty interval'],
      ['Maximum speed', '20 m/s', 'Model constraint'],
      ['Headway domain hmax', '80 m', 'Implementation choice'],
      ['Grid resolution', '0.4 m / 0.2 m/s', 'Implementation choice'],
      ['Sampling period τ', '0.2 s', 'Implementation choice'],
      ['RK4 substeps', '20', 'Numerical choice'],
    ],
    strict: 'Strict safety',
    relaxed: 'Relaxed safety',
    strictText: 'The strict mode rejects trajectories that enter the unsafe region. The implementation also considers a relaxed mode with a bounded soft-impact criterion.',
    relaxedText: 'The relaxed mode permits a limited impact condition using v_allow = 3 m/s. It must not be interpreted as collision-free safety.',
    modeControl: 'Explore safety definitions',
    modeStrict: 'Strict safe set',
    modeRelaxed: 'Relaxed / soft-impact set',
    strictDescription: 'Strict safety excludes impact. A trajectory entering the unsafe set is rejected.',
    relaxedDescription: 'Relaxed safety admits the explicitly modelled soft-impact condition. This is a different specification, not a stronger guarantee.',
    leftTurn: 'Unprotected left turn',
    leftTurnLead: 'Coordinating crossing decisions in a conflict zone.',
    leftTurnModel: 'Kinematic model',
    leftTurnText: 'The single-vehicle state is x = (s, v, r), where s and v describe the turning vehicle and r is the position of the oncoming vehicle. The conflict zone is C = {|s| ≤ ℓ, |r| ≤ ℓ}.',
    strategies: 'Two control strategies',
    wait: 'WAIT',
    waitText: 'Remain outside the conflict zone until the crossing is safe. The wait specification is lower-closed in the implementation order.',
    go: 'GO',
    goText: 'Cross the conflict zone while maintaining the required separation. The go specification is upper-closed in the implementation order.',
    leftOrder: 'Order derived in the implementation',
    leftOrderText: 'The implementation uses x₁ ≼ x₂ when s₁ ≤ s₂, v₁ ≤ v₂ and r₁ ≥ r₂, with a₁ ≤ a₂ for inputs. This order is an implementation construction; it should not be presented as a verbatim equation from the paper.',
    joint: 'Two-vehicle coordination',
    jointText: 'The joint state is (s, v, r₁), with r₂ = r₁ − d. The joint specification combines the wait condition relative to one oncoming vehicle and the go condition relative to the other.',
    leftRows: [
      ['Conflict half-length ℓ', '10 m', 'Model parameter'],
      ['Oncoming speed v₀', '12 m/s', 'Model parameter'],
      ['Acceleration range', '−3 to 2 m/s²', 'Model parameter'],
      ['Sampling period τ', '0.25 s', 'Implementation choice'],
      ['Grid resolutions', '0.25 m / 0.125 m/s / 1 m', 'Implementation choice'],
      ['Vehicle separation d', '70 m', 'Estimated from paper figure'],
      ['RK4 / integration substeps', '10', 'Numerical choice'],
    ],
    methodology: 'Implementation methodology',
    methodologyLead: 'A transparent mapping from the paper’s ideas to executable software.',
    methodText: 'The independent codebase contains separate modules for vehicle following and unprotected left turns, scenario scripts, and unit-test files. The implementation includes discretization, cell classification, fixed-point synthesis and closed-loop simulation.',
    components: [
      ['Vehicle-following module', 'Longitudinal model, monotone order, grid, transition checks and safe-set synthesis.'],
      ['Left-turn module', 'WAIT / GO specifications, single-vehicle synthesis and joint two-vehicle construction.'],
      ['Reachability script', 'Numerical enclosure candidate; it is explicitly not a validated continuous-time reachability guarantee.'],
      ['Scenario scripts', 'Run synthesis and generate figures and simulation outputs when executed.'],
      ['Test suite', 'Seven test cases are present in the repository; execution and passing status have not been verified here.'],
    ],
    fixedPoint: 'Fixed-point synthesis',
    fixedPointText: 'The controller synthesis iteratively removes cells that cannot satisfy the safety specification under the chosen abstraction. Iteration continues until the set stabilizes or the configured limit is reached.',
    simulation: 'Closed-loop simulation',
    simulationText: 'The vehicle-following controller is implemented as C(x) = D(Q(x)): quantize the measured state, then apply the synthesized discrete controller. The control is held over the sampling interval.',
    evidence: 'Evidence & results',
    evidenceLead: 'A clear separation between available evidence and results that still need to be produced.',
    evidenceWarning: 'No generated numerical results are currently included in the public implementation repository.',
    evidenceText: 'The repository contains source code, scenario scripts and tests. It does not currently contain a results directory with verified numerical outputs. Consequently, this dashboard does not report synthesized safe-set sizes, computation times, collision counts or measured performance values.',
    evidenceAvailable: 'Available in the repository',
    evidenceMissing: 'Not yet verified / supplied',
    availableItems: ['Python implementation modules', 'Vehicle-following and left-turn scripts', 'Seven test definitions', 'Parameter definitions and numerical methods'],
    missingItems: ['Executed experiment logs', 'Generated safe-set arrays and figures', 'Verified test-run report', 'Reproducible performance measurements'],
    noResults: 'Results not available',
    noResultsText: 'Run the experiment scripts and preserve their outputs before presenting numerical performance claims.',
    limitations: 'Assumptions & limitations',
    limitationsLead: 'The guarantees depend on modelling, discretization and verification choices.',
    limitationsItems: [
      ['Model fidelity', 'The vehicle models are simplified representations. Unmodelled dynamics, sensing errors, communication delays and actuator imperfections can affect real-world behaviour.'],
      ['Discretization', 'Grid resolutions, domain bounds and integration substeps are implementation choices. A discrete abstraction does not automatically establish a continuous-time guarantee.'],
      ['Numerical reachability', 'The reachability script describes a numerical enclosure candidate and explicitly does not claim a validated continuous-time reachability guarantee.'],
      ['Left-turn order', 'The left-turn partial order is derived by the implementation. Its compatibility and conservatism must be evaluated for the chosen dynamics and specifications.'],
      ['Parameter provenance', 'Some parameters are model inputs, while others (such as grid spacing, sampling periods and vehicle separation) are implementation choices or estimates.'],
      ['Experimental evidence', 'Tests are present but have not been confirmed as passing; generated numerical results are absent from the current repository snapshot.'],
    ],
    reproducibility: 'Reproducibility',
    reproducibilityLead: 'Source code and commands for independent inspection.',
    repository: 'Public source repository',
    repositoryText: 'Independent implementation accompanying this study. Inspect the code and run experiments in a suitable Python environment.',
    install: 'Environment setup',
    installText: 'Install the dependencies listed in requirements.txt, then execute the scenario scripts from the repository root. The scripts create a results directory when run.',
    commands: [
      '# Clone the repository',
      'git clone https://github.com/khourdouch-amine/Monotonicity-Based-Symbolic-Control.git',
      'cd Monotonicity-Based-Symbolic-Control',
      '# Install dependencies',
      'python -m pip install -r requirements.txt',
      '# Run scenario scripts',
      'python scripts/run_vehicle_following.py',
      'python scripts/run_left_turn.py',
      '# Run tests (status not yet verified)',
      'python -m pytest -q',
    ],
    article: 'Original article',
    citation: 'S. W. Smith, A. Saoud and M. Arcak, “Monotonicity-Based Symbolic Control for Safety in Driving Scenarios,” IEEE Control Systems Letters, vol. 6, pp. 830–835, 2022.',
    distinction: 'Scope and attribution',
    distinctionText: 'This page is an independent study and software implementation based on a published scientific article. It is not the original paper, and it does not claim to reproduce all of its results.',
    footer: 'Independent research study · Scientific accuracy takes precedence over performance claims',
    schematic: 'SCHEMATIC · NOT EXPERIMENTAL DATA',
    state: 'STATE',
    input: 'CONTROL INPUT',
    safe: 'SAFE',
    unsafe: 'UNSAFE',
    comparable: 'Comparable states',
    incomparable: 'Incomparable states',
  },
  FR: {
    eyebrow: 'ÉTUDE D’ARTICLE SCIENTIFIQUE · IMPLÉMENTATION INDÉPENDANTE',
    title: 'Commande symbolique',
    titleAccent: 'fondée sur la monotonie',
    subtitle: 'Étude de la synthèse de contrôleurs sûrs pour des scénarios de conduite autonome',
    description: 'Une exploration technique interactive des systèmes dynamiques monotones, des abstractions préservant l’ordre et de la synthèse de contrôleurs symboliques, à partir des travaux de Smith, Saoud et Arcak.',
    original: 'Article scientifique original',
    study: 'Étude indépendante',
    implementation: 'Implémentation indépendante',
    explore: 'Explorer l’étude',
    source: 'Lire l’article original',
    status: 'État de l’implémentation',
    statusText: 'Code source disponible · Expériences numériques non encore vérifiées',
    nav: ['Vue d’ensemble', 'Fondements mathématiques', 'Dérivations mathématiques et démonstrations', 'Suivi de véhicule', 'Méthodologie d’implémentation', 'Éléments de preuve et résultats', 'Hypothèses et limites', 'Reproductibilité'],
    overview: 'Vue d’ensemble de la recherche',
    overviewLead: 'De la dynamique continue des véhicules à des contrôleurs de sûreté calculables.',
    overviewText: 'L’idée centrale consiste à exploiter la monotonie : lorsqu’un système préserve un ordre partiel, la sûreté d’une région entière peut parfois être déduite du comportement de certains états extrémaux soigneusement choisis. Cette structure peut réduire le coût de calcul de la synthèse symbolique.',
    question: 'Question de recherche',
    questionText: 'La structure d’ordre des dynamiques automobiles peut-elle être exploitée pour construire des contrôleurs préservant la sûreté sans évaluer exhaustivement chaque combinaison état–entrée ?',
    principle: 'Principe central',
    principleText: 'Exploiter la relation d’ordre et la monotonie des dynamiques pour identifier des représentants extrémaux conservatifs des cellules de l’espace d’état.',
    pipeline: 'Du modèle au contrôleur',
    pipelineItems: [
      ['01', 'Modéliser', 'Définir la dynamique du véhicule, les contraintes et les ensembles dangereux.'],
      ['02', 'Ordonner', 'Établir un ordre partiel compatible sur les états et les entrées.'],
      ['03', 'Discrétiser', 'Partitionner l’espace d’état continu en cellules.'],
      ['04', 'Synthétiser', 'Calculer un ensemble sûr contrôlé invariant par itération de point fixe.'],
      ['05', 'Valider', 'Évaluer le comportement en boucle fermée et les hypothèses du modèle.'],
    ],
    foundations: 'Fondements mathématiques',
    foundationsLead: 'La structure qui rend la synthèse symbolique plus efficace.',
    partialOrder: 'Ordres partiels',
    partialOrderText: 'Un ordre partiel compare les états selon leur signification physique pour la sûreté. Il ne s’agit pas d’une métrique de distance : certains états peuvent être incomparables.',
    monotonicity: 'Dynamiques monotones',
    monotonicityText: 'Un système est monotone lorsque des états initiaux et des entrées ordonnés produisent des trajectoires qui préservent l’ordre considéré, sous les hypothèses établies.',
    lowerClosure: 'Ensembles fermés par le bas',
    lowerClosureText: 'Pour un ensemble fermé par le bas, si un état appartient à l’ensemble, tout état inférieur pour l’ordre considéré y appartient également. Cette propriété permet un raisonnement par états extrémaux.',
    upperClosure: 'Spécifications fermées par le haut',
    upperClosureText: 'Certaines spécifications, notamment la région GO dans la construction du virage à gauche, utilisent le sens opposé de fermeture. L’ordre doit être interprété selon le contexte.',
    orderDiagram: 'Structure d’ordre conceptuelle',
    orderDiagramNote: 'Illustration schématique uniquement · pas de données expérimentales',
    orderBottom: 'Moins dangereux',
    orderTop: 'Plus dangereux',
    orderCaption: 'Un espace d’états ordonné peut contenir des états comparables et incomparables. Les points extrémaux servent à raisonner sur une cellule.',
    following: 'Suivi de véhicule',
    followingLead: 'Sûreté longitudinale en présence d’incertitudes sur le comportement des véhicules.',
    followingModel: 'État et dynamique',
    followingText: 'L’état est x = (h, v, vL) : distance inter-véhicules, vitesse du véhicule ego et vitesse du véhicule leader. Le véhicule ego est modélisé par les forces longitudinales, la traînée aérodynamique et une entrée de commande bornée.',
    followingOrder: 'Ordre d’état utilisé dans l’implémentation',
    followingOrderText: 'x₁ ≼ x₂ lorsque h₁ ≥ h₂, v₁ ≤ v₂ et vL₁ ≥ vL₂. Selon cette convention, un état plus grand est plus dangereux : distance plus faible, vitesse ego plus élevée et vitesse leader plus faible.',
    followingInput: 'Ordre sur les entrées',
    followingInputText: 'L’implémentation ordonne la force de traction/freinage ego selon T₁ ≤ T₂. La synthèse exploite la monotonie et explore l’entrée minimale dans la construction fermée par le bas.',
    followingCorner: 'Représentant extrémal défavorable',
    followingCornerText: 'Pour chaque cellule, le coin supérieur dans l’ordre choisi est (hmin, vmax, vLmin). L’implémentation propage ce coin et vérifie les états intermédiaires de l’intégration.',
    followingParameters: 'Paramètres du modèle et de la discrétisation',
    parameter: 'Paramètre',
    value: 'Valeur',
    type: 'Nature',
    physical: 'Physique / modèle',
    implementationChoice: 'Choix d’implémentation',
    followingRows: [
      ['Masse du véhicule M', '2044 kg', 'Paramètre physique'],
      ['Rayon de roue Rw', '0,3074 m', 'Paramètre physique'],
      ['Surface frontale A', '2,6292 m²', 'Paramètre physique'],
      ['Masse volumique air ρ', '1,206 kg/m³', 'Paramètre physique'],
      ['Coefficient de traînée CD', '0,20–0,40', 'Intervalle d’incertitude'],
      ['Vitesse maximale', '20 m/s', 'Contrainte du modèle'],
      ['Domaine distance hmax', '80 m', 'Choix d’implémentation'],
      ['Résolution grille', '0,4 m / 0,2 m/s', 'Choix d’implémentation'],
      ['Période échantillonnage τ', '0,2 s', 'Choix d’implémentation'],
      ['Sous-pas RK4', '20', 'Choix numérique'],
    ],
    strict: 'Sûreté stricte',
    relaxed: 'Sûreté relâchée',
    strictText: 'Le mode strict rejette les trajectoires qui entrent dans la région dangereuse. L’implémentation considère également un mode relâché avec un critère d’impact doux borné.',
    relaxedText: 'Le mode relâché autorise une condition d’impact limitée avec v_allow = 3 m/s. Il ne doit pas être interprété comme une garantie d’absence de collision.',
    modeControl: 'Explorer les définitions de sûreté',
    modeStrict: 'Ensemble strictement sûr',
    modeRelaxed: 'Ensemble relâché / impact doux',
    strictDescription: 'La sûreté stricte exclut tout impact. Une trajectoire entrant dans l’ensemble dangereux est rejetée.',
    relaxedDescription: 'La sûreté relâchée admet la condition d’impact doux explicitement modélisée. Il s’agit d’une spécification différente, et non d’une garantie plus forte.',
    leftTurn: 'Virage à gauche sans protection',
    leftTurnLead: 'Coordination des décisions de traversée dans une zone de conflit.',
    leftTurnModel: 'Modèle cinématique',
    leftTurnText: 'L’état du véhicule qui tourne est x = (s, v, r), où s et v décrivent le véhicule tournant et r la position du véhicule arrivant en sens opposé. La zone de conflit est C = {|s| ≤ ℓ, |r| ≤ ℓ}.',
    strategies: 'Deux stratégies de commande',
    wait: 'WAIT',
    waitText: 'Rester hors de la zone de conflit jusqu’à ce que la traversée soit sûre. La spécification WAIT est fermée par le bas pour l’ordre retenu dans l’implémentation.',
    go: 'GO',
    goText: 'Traverser la zone de conflit tout en maintenant la séparation requise. La spécification GO est fermée par le haut pour l’ordre retenu.',
    leftOrder: 'Ordre dérivé dans l’implémentation',
    leftOrderText: 'L’implémentation utilise x₁ ≼ x₂ lorsque s₁ ≤ s₂, v₁ ≤ v₂ et r₁ ≥ r₂, avec a₁ ≤ a₂ pour les entrées. Cet ordre constitue une construction de l’implémentation ; il ne doit pas être présenté comme une équation reproduite littéralement de l’article.',
    joint: 'Coordination de deux véhicules',
    jointText: 'L’état joint est (s, v, r₁), avec r₂ = r₁ − d. La spécification jointe combine la condition WAIT vis-à-vis d’un véhicule arrivant et la condition GO vis-à-vis de l’autre.',
    leftRows: [
      ['Demi-longueur zone conflit ℓ', '10 m', 'Paramètre du modèle'],
      ['Vitesse véhicule opposé v₀', '12 m/s', 'Paramètre du modèle'],
      ['Plage accélération', '−3 à 2 m/s²', 'Paramètre du modèle'],
      ['Période échantillonnage τ', '0,25 s', 'Choix d’implémentation'],
      ['Résolutions grille', '0,25 m / 0,125 m/s / 1 m', 'Choix d’implémentation'],
      ['Séparation véhicules d', '70 m', 'Estimée depuis une figure de l’article'],
      ['Sous-pas intégration', '10', 'Choix numérique'],
    ],
    methodology: 'Méthodologie d’implémentation',
    methodologyLead: 'Une correspondance transparente entre les idées de l’article et le logiciel exécutable.',
    methodText: 'Le code indépendant contient des modules distincts pour le suivi de véhicule et les virages à gauche sans protection, des scripts de scénarios et des fichiers de tests unitaires. L’implémentation comprend la discrétisation, la classification des cellules, la synthèse par point fixe et la simulation en boucle fermée.',
    components: [
      ['Module suivi de véhicule', 'Modèle longitudinal, ordre monotone, grille, vérification des transitions et synthèse de l’ensemble sûr.'],
      ['Module virage à gauche', 'Spécifications WAIT / GO, synthèse mono-véhicule et construction jointe à deux véhicules.'],
      ['Script de calcul de portée', 'Candidat d’encadrement numérique ; il ne constitue explicitement pas une garantie validée de portée en temps continu.'],
      ['Scripts de scénarios', 'Exécutent la synthèse et génèrent figures et sorties de simulation lorsqu’ils sont lancés.'],
      ['Suite de tests', 'Sept cas de test sont présents dans le dépôt ; leur exécution et leur réussite n’ont pas été vérifiées ici.'],
    ],
    fixedPoint: 'Synthèse par point fixe',
    fixedPointText: 'La synthèse du contrôleur retire itérativement les cellules qui ne peuvent pas satisfaire la spécification de sûreté sous l’abstraction retenue. L’itération continue jusqu’à stabilisation de l’ensemble ou atteinte de la limite configurée.',
    simulation: 'Simulation en boucle fermée',
    simulationText: 'Le contrôleur de suivi est implémenté sous la forme C(x) = D(Q(x)) : quantifier l’état mesuré, puis appliquer le contrôleur discret synthétisé. La commande est maintenue pendant l’intervalle d’échantillonnage.',
    evidence: 'Éléments de preuve et résultats',
    evidenceLead: 'Séparer clairement les éléments disponibles des résultats qui restent à produire.',
    evidenceWarning: 'Aucun résultat numérique généré n’est actuellement inclus dans le dépôt public de l’implémentation.',
    evidenceText: 'Le dépôt contient le code source, les scripts de scénarios et les tests. Il ne contient actuellement aucun répertoire results avec des sorties numériques vérifiées. Ce dashboard ne rapporte donc aucune taille d’ensemble sûr synthétisé, durée de calcul, statistique de collision ou mesure de performance.',
    evidenceAvailable: 'Disponible dans le dépôt',
    evidenceMissing: 'Non vérifié / non fourni',
    availableItems: ['Modules d’implémentation Python', 'Scripts suivi de véhicule et virage à gauche', 'Sept définitions de tests', 'Définitions des paramètres et méthodes numériques'],
    missingItems: ['Journaux d’expériences exécutées', 'Tableaux d’ensembles sûrs et figures générées', 'Rapport vérifié d’exécution des tests', 'Mesures de performance reproductibles'],
    noResults: 'Résultats non disponibles',
    noResultsText: 'Exécuter les scripts expérimentaux et conserver leurs sorties avant de présenter des affirmations quantitatives de performance.',
    limitations: 'Hypothèses et limites',
    limitationsLead: 'Les garanties dépendent des choix de modélisation, de discrétisation et de vérification.',
    limitationsItems: [
      ['Fidélité du modèle', 'Les modèles automobiles sont des représentations simplifiées. Les dynamiques non modélisées, erreurs de perception, délais de communication et imperfections des actionneurs peuvent affecter le comportement réel.'],
      ['Discrétisation', 'Les résolutions de grille, bornes du domaine et sous-pas d’intégration sont des choix d’implémentation. Une abstraction discrète n’établit pas automatiquement une garantie en temps continu.'],
      ['Calcul de portée numérique', 'Le script de portée décrit un candidat d’encadrement numérique et ne revendique explicitement pas de garantie validée de portée en temps continu.'],
      ['Ordre du virage à gauche', 'L’ordre partiel du virage à gauche est dérivé par l’implémentation. Sa compatibilité et son conservatisme doivent être évalués pour les dynamiques et spécifications retenues.'],
      ['Origine des paramètres', 'Certains paramètres sont des entrées du modèle, tandis que d’autres (pas de grille, périodes d’échantillonnage et séparation des véhicules) sont des choix d’implémentation ou des estimations.'],
      ['Preuves expérimentales', 'Des tests sont présents mais leur réussite n’a pas été confirmée ; les résultats numériques générés sont absents de la version actuelle du dépôt.'],
    ],
    reproducibility: 'Reproductibilité',
    reproducibilityLead: 'Code source et commandes pour une inspection indépendante.',
    repository: 'Dépôt public du code source',
    repositoryText: 'Implémentation indépendante associée à cette étude. Examiner le code et exécuter les expériences dans un environnement Python adapté.',
    install: 'Configuration de l’environnement',
    installText: 'Installer les dépendances indiquées dans requirements.txt, puis exécuter les scripts de scénarios depuis la racine du dépôt. Les scripts créent un répertoire results lors de leur exécution.',
    commands: [
      '# Cloner le dépôt',
      'git clone https://github.com/khourdouch-amine/Monotonicity-Based-Symbolic-Control.git',
      'cd Monotonicity-Based-Symbolic-Control',
      '# Installer les dépendances',
      'python -m pip install -r requirements.txt',
      '# Exécuter les scénarios',
      'python scripts/run_vehicle_following.py',
      'python scripts/run_left_turn.py',
      '# Exécuter les tests (statut non vérifié)',
      'python -m pytest -q',
    ],
    article: 'Article original',
    citation: 'S. W. Smith, A. Saoud et M. Arcak, « Monotonicity-Based Symbolic Control for Safety in Driving Scenarios », IEEE Control Systems Letters, vol. 6, p. 830–835, 2022.',
    distinction: 'Périmètre et attribution',
    distinctionText: 'Cette page est une étude indépendante et une implémentation logicielle fondées sur un article scientifique publié. Elle ne constitue pas l’article original et ne prétend pas reproduire l’ensemble de ses résultats.',
    footer: 'Étude de recherche indépendante · La rigueur scientifique prime sur les affirmations de performance',
    schematic: 'SCHÉMATIQUE · PAS DE DONNÉES EXPÉRIMENTALES',
    state: 'ÉTAT',
    input: 'ENTRÉE DE COMMANDE',
    safe: 'SÛR',
    unsafe: 'DANGEREUX',
    comparable: 'États comparables',
    incomparable: 'États incomparables',
  },
}

const sectionIds = ['overview', 'foundations', 'proofs', 'vehicle-following', 'methodology', 'evidence', 'limitations', 'reproducibility']

function SectionHeading({ index, title, lead }: { index: string; title: string; lead: string }) {
  return (
    <div className="mono-section-heading">
      <span className="mono-section-index">{index}</span>
      <div>
        <h2>{title}</h2>
        <p>{lead}</p>
      </div>
    </div>
  )
}

function OrderDiagram({ t }: { t: (typeof content)['EN'] }) {
  return (
    <div className="mono-order-visual">
      <div className="mono-order-axis">
        <span>{t.orderTop}</span>
        <ArrowDownRight size={17} />
      </div>
      <svg viewBox="0 0 640 270" role="img" aria-label={t.orderDiagram}>
        <defs>
          <linearGradient id="monoOrderGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#21d4c2" stopOpacity=".16" />
            <stop offset="100%" stopColor="#21d4c2" stopOpacity=".02" />
          </linearGradient>
          <marker id="monoArrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="#47d8ca" strokeWidth="1.2" />
          </marker>
        </defs>
        <path d="M82 212 L188 155 L294 212 L400 155 L506 212" fill="none" stroke="#29465c" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d="M82 212 L188 155 L294 98 L400 155 L506 98" fill="none" stroke="#29465c" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d="M82 212 L188 155 L294 98 L400 42 L506 98" fill="none" stroke="#29465c" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d="M82 212 L188 155 L294 98 L400 42 L506 98 L506 212 Z" fill="url(#monoOrderGradient)" />
        <g stroke="#47d8ca" strokeWidth="1.7" markerEnd="url(#monoArrow)">
          <path d="M188 155 L294 98" />
          <path d="M294 98 L400 42" />
          <path d="M294 98 L400 155" />
          <path d="M400 155 L506 98" />
        </g>
        <g fill="#0e2334" stroke="#47d8ca" strokeWidth="2">
          <circle cx="82" cy="212" r="8" />
          <circle cx="188" cy="155" r="8" />
          <circle cx="294" cy="98" r="8" />
          <circle cx="400" cy="42" r="8" />
          <circle cx="400" cy="155" r="8" />
          <circle cx="506" cy="98" r="8" />
        </g>
        <g fill="#c6d7e4" fontSize="12" fontFamily="monospace">
          <text x="60" y="240">x₀</text>
          <text x="166" y="183">x₁</text>
          <text x="272" y="126">x₂</text>
          <text x="378" y="26">x₃</text>
          <text x="378" y="184">x₄</text>
          <text x="484" y="126">x₅</text>
        </g>
        <text x="532" y="48" fill="#47d8ca" fontSize="11" fontFamily="monospace">ORDER</text>
        <text x="532" y="64" fill="#47d8ca" fontSize="11" fontFamily="monospace">RELATION</text>
        <path d="M40 230 L40 42" stroke="#496477" strokeWidth="1" />
        <path d="M36 48 L40 40 L44 48" stroke="#496477" fill="none" />
      </svg>
      <div className="mono-order-axis mono-order-axis-bottom">
        <span>{t.orderBottom}</span>
        <span>{t.orderCaption}</span>
      </div>
      <div className="mono-order-legend">
        <span><i className="mono-dot mono-dot-cyan" />{t.comparable}</span>
        <span><i className="mono-dot mono-dot-muted" />{t.incomparable}</span>
      </div>
    </div>
  )
}

function RoadDiagram({ leftTurn, t }: { leftTurn: boolean; t: (typeof content)['EN'] }) {
  return (
    <div className="mono-road-visual">
      <svg viewBox="0 0 640 300" role="img" aria-label={leftTurn ? t.leftTurn : t.following}>
        <defs>
          <marker id="monoRoadArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="#45d7c6" strokeWidth="1.2" />
          </marker>
        </defs>
        {!leftTurn ? (
          <>
            <rect x="35" y="62" width="570" height="170" rx="18" fill="#101f2c" stroke="#29465c" />
            <path d="M55 147 H585" stroke="#73899a" strokeDasharray="13 12" strokeWidth="2" opacity=".65" />
            <rect x="130" y="105" width="92" height="40" rx="8" fill="#1e5960" stroke="#47d8ca" strokeWidth="1.5" />
            <rect x="385" y="105" width="92" height="40" rx="8" fill="#344b62" stroke="#8aa4b7" strokeWidth="1.5" />
            <path d="M232 125 H376" stroke="#47d8ca" strokeWidth="2" markerEnd="url(#monoRoadArrow)" />
            <path d="M55 185 H585" stroke="#29465c" strokeWidth="1" />
            <g fill="#e7f2f6" fontSize="12" fontFamily="monospace">
              <text x="145" y="130">EGO</text><text x="400" y="130">LEADER</text>
              <text x="267" y="112">h</text><text x="54" y="90">LONGITUDINAL DYNAMICS</text>
            </g>
            <g fill="#47d8ca" fontSize="11" fontFamily="monospace">
              <text x="132" y="168">v</text><text x="386" y="168">vL</text>
            </g>
          </>
        ) : (
          <>
            <rect x="35" y="62" width="570" height="176" rx="18" fill="#101f2c" stroke="#29465c" />
            <path d="M320 72 V228 M55 150 H585" stroke="#73899a" strokeDasharray="12 10" strokeWidth="2" opacity=".65" />
            <rect x="270" y="112" width="100" height="76" rx="10" fill="#1c3947" stroke="#47d8ca" strokeDasharray="5 4" />
            <path d="M110 150 H250 Q310 150 310 95 V78" fill="none" stroke="#47d8ca" strokeWidth="4" markerEnd="url(#monoRoadArrow)" />
            <path d="M320 220 V198" stroke="#f4b85c" strokeWidth="4" markerEnd="url(#monoRoadArrow)" />
            <path d="M520 150 H390" stroke="#f4b85c" strokeWidth="3" markerEnd="url(#monoRoadArrow)" />
            <g fill="#e7f2f6" fontSize="11" fontFamily="monospace">
              <text x="77" y="132">TURNING VEHICLE</text>
              <text x="384" y="132">ONCOMING</text>
              <text x="286" y="156">CONFLICT</text><text x="286" y="170">ZONE</text>
              <text x="333" y="218">r₂</text><text x="526" y="135">r₁</text>
            </g>
          </>
        )}
      </svg>
      <div className="mono-visual-caption"><span className="mono-live-dot" />{t.schematic}</div>
    </div>
  )
}

export default function MonotonicityDashboard() {
  const { language } = useLanguage()
  const t = content[language]
  const reduceMotion = useReducedMotion()
  const [scenario, setScenario] = useState<Scenario>('following')
  const [safetyMode, setSafetyMode] = useState<SafetyMode>('strict')
  const [activeSection, setActiveSection] = useState('overview')
  const [expandedLimit, setExpandedLimit] = useState<number | null>(0)

  const jumpTo = (id: string) => {
    setActiveSection(id)
    document.getElementById(`mono-${id}`)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const reveal = reduceMotion
    ? { initial: false as const, whileInView: undefined, viewport: undefined }
    : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 } }

  return (
    <main className="mono-dashboard">
      <div className="mono-background-grid" aria-hidden="true" />
      <header className="mono-hero">
        <div className="mono-hero-orbit mono-orbit-one" />
        <div className="mono-hero-orbit mono-orbit-two" />
        <div className="mono-hero-content">
          <div className="mono-eyebrow"><span />{t.eyebrow}</div>
          <div className="mono-hero-kicker">IEEE CONTROL SYSTEMS LETTERS <span>·</span> 2022</div>
          <h1>{t.title}<br /><span>{t.titleAccent}</span></h1>
          <h2>{t.subtitle}</h2>
          <p>{t.description}</p>
          <div className="mono-hero-actions">
            <button className="mono-primary-button" onClick={() => jumpTo('overview')}>{t.explore}<ArrowDownRight size={17} /></button>
            <a className="mono-secondary-button" href="https://www2.eecs.berkeley.edu/Pubs/TechRpts/2021/EECS-2021-5.html" target="_blank" rel="noreferrer">{t.source}<ExternalLink size={15} /></a>
          </div>
          <div className="mono-hero-tags">
            <span><BookOpen size={14} />{t.original}</span>
            <span><Compass size={14} />{t.study}</span>
            <span><Code2 size={14} />{t.implementation}</span>
          </div>
        </div>
        <div className="mono-hero-visual" aria-hidden="true">
          <div className="mono-hero-visual-ring ring-a" />
          <div className="mono-hero-visual-ring ring-b" />
          <div className="mono-hero-visual-ring ring-c" />
          <div className="mono-hero-core"><Network size={42} strokeWidth={1.1} /></div>
          <span className="mono-orbit-label label-a">ORDER</span>
          <span className="mono-orbit-label label-b">SAFETY</span>
          <span className="mono-orbit-label label-c">CONTROL</span>
        </div>
        <div className="mono-hero-bottom">
          <div><span className="mono-status-dot" /><strong>{t.status}</strong><span>{t.statusText}</span></div>
          <span className="mono-scroll-cue">SCROLL TO EXPLORE <ArrowDownRight size={14} /></span>
        </div>
      </header>

      <div className="mono-layout">
        <aside className="mono-sidebar">
          <div className="mono-sidebar-label">STUDY INDEX <span>08</span></div>
          <nav aria-label="Study sections">
            {t.nav.map((label, i) => (
              <button key={sectionIds[i]} className={activeSection === sectionIds[i] ? 'active' : ''} onClick={() => jumpTo(sectionIds[i])}>
                <span>{String(i + 1).padStart(2, '0')}</span>{label}
              </button>
            ))}
          </nav>
          <div className="mono-sidebar-note"><LockKeyhole size={15} /><span>{t.distinction}</span></div>
        </aside>

        <div className="mono-content">
          <motion.section id="mono-overview" className="mono-section" {...reveal}>
            <SectionHeading index="01 / 08" title={t.overview} lead={t.overviewLead} />
            <p className="mono-lead">{t.overviewText}</p>
            <div className="mono-question-grid">
              <article className="mono-feature-card mono-question-card">
                <div className="mono-card-icon"><Target size={19} /></div>
                <span className="mono-card-overline">RESEARCH QUESTION</span>
                <h3>{t.question}</h3><p>{t.questionText}</p>
              </article>
              <article className="mono-feature-card mono-principle-card">
                <div className="mono-card-icon"><Sparkles size={19} /></div>
                <span className="mono-card-overline">KEY INSIGHT</span>
                <h3>{t.principle}</h3><p>{t.principleText}</p>
              </article>
            </div>
            <div className="mono-subheading"><GitBranch size={17} /><h3>{t.pipeline}</h3></div>
            <div className="mono-pipeline">
              {t.pipelineItems.map(([number, title, text], i) => (
                <div className="mono-pipeline-step" key={number}>
                  <div className="mono-pipeline-number">{number}</div>
                  <h4>{title}</h4><p>{text}</p>
                  {i < 4 && <ArrowRight className="mono-pipeline-arrow" size={17} />}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section id="mono-foundations" className="mono-section" {...reveal}>
            <SectionHeading index="02 / 08" title={t.foundations} lead={t.foundationsLead} />
            <div className="mono-theory-grid">
              {[
                [<Network size={20} key="partial-order" />, t.partialOrder, t.partialOrderText, '01'],
                [<Orbit size={20} key="monotonicity" />, t.monotonicity, t.monotonicityText, '02'],
                [<Layers3 size={20} key="lower-closure" />, t.lowerClosure, t.lowerClosureText, '03'],
                [<Waypoints size={20} key="upper-closure" />, t.upperClosure, t.upperClosureText, '04'],
              ].map(([icon, title, text, number]) => (
                <article className="mono-theory-card" key={String(number)}>
                  <span className="mono-theory-number">{number}</span>
                  <div className="mono-card-icon">{icon}</div>
                  <h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
            <div className="mono-visual-panel">
              <div className="mono-panel-heading"><div><span className="mono-card-overline">ORDER-THEORETIC VIEW</span><h3>{t.orderDiagram}</h3></div><span className="mono-concept-tag">{t.orderDiagramNote}</span></div>
              <OrderDiagram t={t} />
            </div>
          </motion.section>


          <motion.section id="mono-proofs" className="mono-section" {...reveal}>
            <SectionHeading
              index="03 / 08"
              title={language === 'FR' ? 'Dérivations mathématiques et démonstrations' : 'Mathematical derivations & proofs'}
              lead={language === 'FR'
                ? 'Des hypothèses physiques aux propriétés d’ordre, puis des trajectoires continues aux garanties de l’abstraction symbolique.'
                : 'From physical assumptions to order properties, then from continuous trajectories to guarantees of the symbolic abstraction.'}
            />
            <div className="mono-proof-intro">
              <span className="mono-card-overline">{language === 'FR' ? 'GUIDE MATHÉMATIQUE · ANNEXE B' : 'MATHEMATICAL GUIDE · APPENDIX B'}</span>
              <p>
                {language === 'FR'
                  ? 'Les développements ci-dessous suivent l’étude approfondie jointe à cette page. Ils explicitent les raisonnements et les hypothèses ; ils ne doivent pas être confondus avec une transcription littérale des preuves de l’article.'
                  : 'The developments below follow the in-depth study attached to this page. They make the reasoning and assumptions explicit; they should not be mistaken for a verbatim reproduction of the paper’s proofs.'}
              </p>
              <div className="mono-proof-legend">
                <span><i className="mono-proof-dot theorem" />{language === 'FR' ? 'Propriété théorique' : 'Theoretical property'}</span>
                <span><i className="mono-proof-dot reconstruction" />{language === 'FR' ? 'Démonstration reconstruite' : 'Reconstructed derivation'}</span>
                <span><i className="mono-proof-dot caveat" />{language === 'FR' ? 'Hypothèse / réserve' : 'Assumption / caveat'}</span>
              </div>
            </div>

            <div className="mono-proof-list">
              <details className="mono-proof-item" open>
                <summary>
                  <span className="mono-proof-number">01</span>
                  <span><strong>{language === 'FR' ? 'Ordre partiel et transformation coopérative' : 'Partial order and cooperative transformation'}</strong><small>{language === 'FR' ? 'Annexe B.3 · Équations (3)–(4)' : 'Appendix B.3 · Equations (3)–(4)'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <p>{language === 'FR'
                    ? 'Pour le suivi longitudinal, l’étude retient x = (h, v, vL) et l’ordre :'
                    : 'For vehicle following, the study uses x = (h, v, vL) and the order:'}</p>
                  <div className="mono-proof-equation">x₁ ≼ x₂ ⇔ h₁ ≥ h₂, v₁ ≤ v₂, vL₁ ≥ vL₂</div>
                  <p>{language === 'FR'
                    ? 'Les signes inversés sur h et vL sont motivés par leur rôle dans le risque : un écart plus faible et une vitesse du leader plus faible correspondent à une situation plus défavorable. En posant z = (−h, v, −vL), cet ordre devient l’ordre composante par composante.'
                    : 'The reversed signs on h and vL reflect their role in risk: a smaller gap and a slower leader correspond to a less favourable situation. With z = (−h, v, −vL), this order becomes the componentwise order.'}</p>
                  <div className="mono-proof-equation">ż₁ = v − vL = z₂ + z₃</div>
                  <p>{language === 'FR'
                    ? 'Ainsi, ∂ż₁/∂z₂ = 1 et ∂ż₁/∂z₃ = 1 ; les autres dérivées croisées d’état sont nulles dans ce modèle. Cette structure coopérative motive l’utilisation du critère de Kamke–Müller.'
                    : 'Hence, ∂ż₁/∂z₂ = 1 and ∂ż₁/∂z₃ = 1; the other cross-state derivatives are zero in this model. This cooperative structure motivates the use of the Kamke–Müller criterion.'}</p>
                  <div className="mono-proof-note caveat"><CircleAlert size={16} /><span>{language === 'FR'
                    ? 'La vérification au bord v = 0 doit être traitée séparément : les conditions différentielles dans l’intérieur ne suffisent pas à elles seules.'
                    : 'The boundary v = 0 requires a separate check: differential conditions in the interior are not sufficient by themselves.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">02</span>
                  <span><strong>{language === 'FR' ? 'Monotonie du flot : de Kamke–Müller à la comparaison des trajectoires' : 'Flow monotonicity: from Kamke–Müller to trajectory comparison'}</strong><small>{language === 'FR' ? 'Annexe B.4 · Équation (5)' : 'Appendix B.4 · Equation (5)'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <p>{language === 'FR'
                    ? 'Considérons un système différentiel ż = f(z, u). Sous les hypothèses de régularité et sur un domaine invariant, les conditions de Kamke–Müller imposent des dérivées croisées non négatives pour le champ transformé, ainsi qu’une compatibilité avec l’ordre des entrées.'
                    : 'Consider a differential system ż = f(z, u). Under regularity assumptions on an invariant domain, the Kamke–Müller conditions impose non-negative cross derivatives for the transformed vector field, together with compatibility with the input order.'}</p>
                  <div className="mono-proof-equation">z₁(0) ≼ z₂(0), u₁(t) ≼ u₂(t) ⇒ z₁(t) ≼ z₂(t)</div>
                  <p>{language === 'FR'
                    ? 'La conclusion est une préservation de l’ordre par le flot : elle découle d’un théorème de monotonie, et non d’une résolution explicite des équations différentielles.'
                    : 'The conclusion is order preservation by the flow: it follows from a monotonicity theorem, not from an explicit solution of the differential equations.'}</p>
                  <div className="mono-proof-note theorem"><ShieldCheck size={16} /><span>{language === 'FR'
                    ? 'Statut : propriété théorique sous hypothèses. Il faut notamment existence et unicité des solutions, invariance du domaine et respect de l’ordre des entrées et paramètres.'
                    : 'Status: theoretical property under assumptions. Existence and uniqueness of solutions, domain invariance, and preservation of input and parameter orders are required.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">03</span>
                  <span><strong>{language === 'FR' ? 'Transitions symboliques et tubes de trajectoire' : 'Symbolic transitions and trajectory tubes'}</strong><small>{language === 'FR' ? 'Annexe B.6 · Transitions (i)–(iii)' : 'Appendix B.6 · Transitions (i)–(iii)'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <p>{language === 'FR'
                    ? 'Une commande échantillonnée est maintenue pendant τ. Vérifier uniquement l’état final Φ(τ; x, u) ne suffit pas : la trajectoire pourrait traverser une région dangereuse puis revenir avant l’échantillonnage suivant.'
                    : 'A sampled control is held for τ. Checking only the final state Φ(τ; x, u) is insufficient: the trajectory could cross a dangerous region and return before the next sample.'}</p>
                  <div className="mono-proof-equation">Tube(x,u,τ) = { ' { Φ(t; x,u) : 0 ≤ t ≤ τ } ' }</div>
                  <div className="mono-proof-cases">
                    <div><b>I</b><strong>{language === 'FR' ? 'Transition sans impact' : 'Impact-free transition'}</strong><p>{language === 'FR' ? 'Tout le tube reste dans H et l’extrémité atteint la cellule cible.' : 'The entire tube remains in H and its endpoint reaches the target cell.'}</p></div>
                    <div><b>II</b><strong>{language === 'FR' ? 'Transition vers impact doux' : 'Transition to soft impact'}</strong><p>{language === 'FR' ? 'Le tube peut entrer dans S, mais doit rester entièrement dans H ∪ S.' : 'The tube may enter S, but must remain entirely inside H ∪ S.'}</p></div>
                    <div><b>III</b><strong>{language === 'FR' ? 'Transition dangereuse' : 'Dangerous transition'}</strong><p>{language === 'FR' ? 'Le tube rencontre le complément de H ∪ S.' : 'The tube intersects the complement of H ∪ S.'}</p></div>
                  </div>
                  <div className="mono-proof-note caveat"><CircleAlert size={16} /><span>{language === 'FR'
                    ? 'Le contrôle du tube traite le comportement inter-échantillonnage, mais la garantie dépend de la manière dont ce tube est calculé ou sur-approché.'
                    : 'Tube checking addresses inter-sample behaviour, but the guarantee depends on how the tube is computed or over-approximated.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">04</span>
                  <span><strong>{language === 'FR' ? 'État puits et logique atteindre–éviter' : 'Sink state and reach–avoid logic'}</strong><small>{language === 'FR' ? 'Annexe B.7 · Transformation de la spécification' : 'Appendix B.7 · Specification transformation'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <p>{language === 'FR'
                    ? 'Pour transformer un objectif atteindre–éviter en propriété de sûreté, l’étude introduit un état absorbant qsink associé à l’atteinte de la cible, avec une boucle sur lui-même.'
                    : 'To transform a reach–avoid objective into a safety property, the study introduces an absorbing state qsink associated with reaching the target, with a self-loop.'}</p>
                  <div className="mono-proof-equation">qₛᵢₙₖ → qₛᵢₙₖ</div>
                  <p>{language === 'FR'
                    ? 'La cible atteinte est ainsi mémorisée dans le modèle abstrait. La propriété devient le maintien dans X₀ᵃ ∪ {qₛᵢₙₖ}, tandis que l’état qunsafe représente une violation et reste exclu de l’ensemble sûr.'
                    : 'The reached target is therefore remembered in the abstract model. The property becomes remaining in X₀ᵃ ∪ {qₛᵢₙₖ}, while qunsafe represents a violation and is excluded from the safe set.'}</p>
                  <div className="mono-proof-note theorem"><ShieldCheck size={16} /><span>{language === 'FR'
                    ? 'Cette transformation change la représentation logique de la propriété, pas la dynamique physique du véhicule.'
                    : 'This transformation changes the logical representation of the property, not the vehicle’s physical dynamics.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">05</span>
                  <span><strong>{language === 'FR' ? 'Proposition 1 : monotonie de l’abstraction discrète' : 'Proposition 1: monotonicity of the discrete abstraction'}</strong><small>{language === 'FR' ? 'Annexe B.8 · Ordre étendu et transitions absorbantes' : 'Appendix B.8 · Extended order and absorbing transitions'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <p>{language === 'FR'
                    ? 'La preuve étend l’ordre aux états spéciaux : les cellules ordinaires précèdent le puits, qui précède l’état dangereux. Elle compare deux états et deux commandes ordonnés en distinguant les destinations possibles.'
                    : 'The proof extends the order to special states: ordinary cells precede the sink, which precedes the unsafe state. It compares two ordered states and inputs by distinguishing their possible destinations.'}</p>
                  <ol>
                    <li>{language === 'FR' ? 'Si la première transition aboutit à une cellule ordinaire, la monotonie du flot ordonne les états finaux.' : 'If the first transition reaches an ordinary cell, flow monotonicity orders the final states.'}</li>
                    <li>{language === 'FR' ? 'Si la seconde transition est absorbante, l’ordre étendu permet la comparaison.' : 'If the second transition is absorbing, the extended order provides the comparison.'}</li>
                    <li>{language === 'FR' ? 'Si la première atteint le puits, la structure impose que la seconde atteigne le puits ou l’état dangereux.' : 'If the first reaches the sink, the transition structure forces the second to reach the sink or the unsafe state.'}</li>
                    <li>{language === 'FR' ? 'L’état dangereux étant absorbant, les cas restants respectent l’ordre étendu.' : 'Since the unsafe state is absorbing, the remaining cases respect the extended order.'}</li>
                  </ol>
                  <div className="mono-proof-note theorem"><ShieldCheck size={16} /><span>{language === 'FR'
                    ? 'Conséquence : la fermeture inférieure de l’ensemble sûr découle de cet ordre et de cette construction précise des transitions.'
                    : 'Consequence: lower closure of the safe set follows from this order and this specific transition construction.'}</span></div>
                  <div className="mono-proof-note caveat"><CircleAlert size={16} /><span>{language === 'FR'
                    ? 'Ce raisonnement n’est pas valable pour une discrétisation arbitraire : il dépend de la structure particulière des transitions et des états spéciaux.'
                    : 'This reasoning does not hold for an arbitrary discretization: it depends on the particular transition structure and special states.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">06</span>
                  <span><strong>{language === 'FR' ? 'Virage à gauche : cinématique et zone de conflit' : 'Left turn: kinematics and conflict region'}</strong><small>{language === 'FR' ? 'Annexe B.9–B.11 · Équations (10)–(16)' : 'Appendix B.9–B.11 · Equations (10)–(16)'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <div className="mono-proof-equation">ṡ = v, &nbsp; ṙ = v₀</div>
                  <p>{language === 'FR'
                    ? 'La coordonnée s suit la progression du véhicule ego à la vitesse v ; r décrit le véhicule opposé à vitesse constante v₀. La zone de conflit est définie par l’occupation simultanée des deux intervalles :'
                    : 'Coordinate s tracks the ego vehicle’s progress at speed v; r describes the oncoming vehicle at constant speed v₀. The conflict region is defined by simultaneous occupation of both intervals:'}</p>
                  <div className="mono-proof-equation">C = {'{ (s,r) : |s| ≤ ℓ, |r| ≤ ℓ }'}</div>
                  <p>{language === 'FR'
                    ? 'WAIT vise à rester en amont jusqu’à ce que le véhicule opposé ait dépassé la zone (r > ℓ). GO vise à franchir la zone avant l’arrivée du véhicule opposé (s > ℓ). Les deux stratégies combinent évitement de C et atteinte éventuelle de leur but.'
                    : 'WAIT aims to remain upstream until the oncoming vehicle has cleared the region (r > ℓ). GO aims to clear the region before the oncoming vehicle arrives (s > ℓ). Both strategies combine avoidance of C with eventual reachability of their goal.'}</p>
                  <div className="mono-proof-note caveat"><CircleAlert size={16} /><span>{language === 'FR'
                    ? 'La vitesse constante v₀, la géométrie simplifiée et la valeur ℓ = 10 m sont des hypothèses de scénario, pas des lois universelles.'
                    : 'Constant speed v₀, simplified geometry, and ℓ = 10 m are scenario assumptions, not universal laws.'}</span></div>
                </div>
              </details>

              <details className="mono-proof-item">
                <summary>
                  <span className="mono-proof-number">07</span>
                  <span><strong>{language === 'FR' ? 'Modèle longitudinal : identité cinématique et loi mécanique' : 'Longitudinal model: kinematic identity and mechanical law'}</strong><small>{language === 'FR' ? 'Annexe B.1–B.2 · Équations (1)–(2)' : 'Appendix B.1–B.2 · Equations (1)–(2)'}</small></span>
                  <ChevronDown size={18} />
                </summary>
                <div className="mono-proof-body">
                  <div className="mono-proof-equation">h = pL − pE, &nbsp; ḣ = vL − v</div>
                  <p>{language === 'FR'
                    ? 'Cette relation découle directement de ṗE = v et ṗL = vL. Elle est cinématique. En revanche, les équations d’accélération proviennent de la loi de Newton et d’un modèle simplifié des forces :'
                    : 'This relation follows directly from ṗE = v and ṗL = vL. It is kinematic. Acceleration equations, by contrast, come from Newton’s law and a simplified force model:'}</p>
                  <div className="mono-proof-equation">M a = ΣF, &nbsp; Fₜ = T/Rw, &nbsp; Fᴅ = ½ρCᴅAv²</div>
                  <p>{language === 'FR'
                    ? 'Pour v > 0, le bilan longitudinal conduit à M v̇ = FT − FD. Le modèle néglige notamment pente, résistance au roulement, dynamique moteur et saturation d’adhérence.'
                    : 'For v > 0, the longitudinal balance gives M v̇ = FT − FD. The model notably neglects road slope, rolling resistance, engine dynamics, and traction saturation.'}</p>
                  <div className="mono-proof-note caveat"><CircleAlert size={16} /><span>{language === 'FR'
                    ? 'L’étude signale une ambiguïté dimensionnelle dans le cas au repos imprimé sous la forme max(T, 0), si T représente un couple en Nm. Il faut rapporter cette ambiguïté, pas la corriger sans justification.'
                    : 'The study identifies a dimensional ambiguity in the printed standstill case max(T, 0), if T denotes torque in Nm. This ambiguity should be reported, not silently corrected.'}</span></div>
                </div>
              </details>
            </div>

            <div className="mono-proof-document">
              <div className="mono-proof-document-head">
                <div className="mono-card-icon"><BookOpen size={20} /></div>
                <div>
                  <span className="mono-card-overline">{language === 'FR' ? 'DOCUMENT COMPLÉMENTAIRE · 33 PAGES' : 'SUPPLEMENTARY DOCUMENT · 33 PAGES'}</span>
                  <h3>MBSCFSIRDS.pdf</h3>
                  <p>{language === 'FR'
                    ? 'Étude scientifique approfondie : analyse mathématique, reconstruction des raisonnements, hypothèses et discussion critique.'
                    : 'In-depth scientific study: mathematical analysis, reconstructed reasoning, assumptions, and critical discussion.'}</p>
                </div>
                <div className="mono-proof-document-actions">
                  <a href="/projects/research/monotonicity/MBSCFSIRDS.pdf" target="_blank" rel="noreferrer"><ExternalLink size={15} />{language === 'FR' ? 'Ouvrir' : 'Open'}</a>
                  <a href="/projects/research/monotonicity/MBSCFSIRDS.pdf" download="MBSCFSIRDS.pdf"><ArrowDownRight size={15} />{language === 'FR' ? 'Télécharger' : 'Download'}</a>
                </div>
              </div>
              <iframe
                className="mono-proof-pdf"
                src="/projects/research/monotonicity/MBSCFSIRDS.pdf#view=FitH"
                title={language === 'FR' ? 'Étude approfondie MBSCFSIRDS' : 'MBSCFSIRDS in-depth study'}
                loading="lazy"
              />
            </div>
          </motion.section>

          <motion.section id="mono-vehicle-following" className="mono-section" {...reveal}>
            <SectionHeading index="04 / 08" title={t.following} lead={t.followingLead} />
            <div className="mono-scenario-switch" role="tablist" aria-label="Scenario selector">
              <button role="tab" aria-selected={scenario === 'following'} className={scenario === 'following' ? 'active' : ''} onClick={() => setScenario('following')}><CarFront size={17} />{t.following}</button>
              <button role="tab" aria-selected={scenario === 'leftTurn'} className={scenario === 'leftTurn' ? 'active' : ''} onClick={() => setScenario('leftTurn')}><Route size={17} />{t.leftTurn}</button>
            </div>
            <AnimatePresence mode="wait">
              {scenario === 'following' ? (
                <motion.div key="following" initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -12 }} transition={{ duration: reduceMotion ? 0 : .28 }}>
                  <div className="mono-scenario-intro"><div><span className="mono-card-overline">SCENARIO A · LONGITUDINAL SAFETY</span><h3>{t.followingModel}</h3><p>{t.followingText}</p></div><RoadDiagram leftTurn={false} t={t} /></div>
                  <div className="mono-equation-card">
                    <span className="mono-card-overline">STATE VECTOR</span>
                    <div className="mono-equation">x = (h, v, v<sub>L</sub>)</div>
                    <div className="mono-equation-caption">h: headway · v: ego speed · vL: leader speed</div>
                  </div>
                  <div className="mono-info-grid">
                    <article><div className="mono-card-icon"><MoveHorizontal size={18} /></div><h4>{t.followingOrder}</h4><p>{t.followingOrderText}</p><div className="mono-math-chip">x₁ ≼ x₂ ⇔ h₁ ≥ h₂, v₁ ≤ v₂, vL₁ ≥ vL₂</div></article>
                    <article><div className="mono-card-icon"><SlidersHorizontal size={18} /></div><h4>{t.followingInput}</h4><p>{t.followingInputText}</p><div className="mono-math-chip">u₁ ≼ u₂ ⇔ T₁ ≤ T₂</div></article>
                  </div>
                  <div className="mono-callout"><ShieldCheck size={20} /><div><strong>{t.followingCorner}</strong><p>{t.followingCornerText}</p><code>(hmin, vmax, vLmin)</code></div></div>
                  <div className="mono-subheading"><SlidersHorizontal size={17} /><h3>{t.followingParameters}</h3></div>
                  <div className="mono-table-wrap"><table className="mono-table"><thead><tr><th>{t.parameter}</th><th>{t.value}</th><th>{t.type}</th></tr></thead><tbody>{t.followingRows.map(row => <tr key={row[0]}><td>{row[0]}</td><td className="mono-table-value">{row[1]}</td><td><span className="mono-type-tag">{row[2]}</span></td></tr>)}</tbody></table></div>
                  <div className="mono-mode-panel">
                    <div className="mono-panel-heading"><div><span className="mono-card-overline">SPECIFICATION EXPLORER</span><h3>{t.modeControl}</h3></div><SlidersHorizontal size={18} /></div>
                    <div className="mono-mode-toggle"><button className={safetyMode === 'strict' ? 'active' : ''} onClick={() => setSafetyMode('strict')}>{t.modeStrict}</button><button className={safetyMode === 'relaxed' ? 'active' : ''} onClick={() => setSafetyMode('relaxed')}>{t.modeRelaxed}</button></div>
                    <AnimatePresence mode="wait"><motion.div key={safetyMode} className="mono-mode-description" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}><span className={safetyMode === 'strict' ? 'mono-mode-indicator strict' : 'mono-mode-indicator relaxed'} />{safetyMode === 'strict' ? t.strictDescription : t.relaxedDescription}</motion.div></AnimatePresence>
                    <div className="mono-mode-caveat"><CircleAlert size={15} />{safetyMode === 'strict' ? t.strictText : t.relaxedText}</div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="leftTurn" initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -12 }} transition={{ duration: reduceMotion ? 0 : .28 }}>
                  <div className="mono-scenario-intro"><div><span className="mono-card-overline">SCENARIO B · CONFLICT MANAGEMENT</span><h3>{t.leftTurnModel}</h3><p>{t.leftTurnText}</p></div><RoadDiagram leftTurn t={t} /></div>
                  <div className="mono-equation-card"><span className="mono-card-overline">CONFLICT REGION</span><div className="mono-equation">C = {'{'} |s| ≤ ℓ, |r| ≤ ℓ {'}'}</div><div className="mono-equation-caption">s: turning vehicle position · r: oncoming vehicle position</div></div>
                  <div className="mono-subheading"><Waypoints size={17} /><h3>{t.strategies}</h3></div>
                  <div className="mono-strategy-grid">
                    <article className="mono-strategy-card wait"><span className="mono-strategy-label">01 / {t.wait}</span><div className="mono-strategy-icon"><ArrowDownRight size={23} /></div><h3>{t.wait}</h3><p>{t.waitText}</p><span className="mono-closure-tag">LOWER-CLOSED</span></article>
                    <article className="mono-strategy-card go"><span className="mono-strategy-label">02 / {t.go}</span><div className="mono-strategy-icon"><ArrowUpRight size={23} /></div><h3>{t.go}</h3><p>{t.goText}</p><span className="mono-closure-tag">UPPER-CLOSED</span></article>
                  </div>
                  <div className="mono-callout"><Network size={20} /><div><strong>{t.leftOrder}</strong><p>{t.leftOrderText}</p><code>x₁ ≼ x₂ ⇔ s₁ ≤ s₂, v₁ ≤ v₂, r₁ ≥ r₂</code></div></div>
                  <div className="mono-joint-card"><div className="mono-card-icon"><GitBranch size={19} /></div><span className="mono-card-overline">JOINT STATE CONSTRUCTION</span><h3>{t.joint}</h3><p>{t.jointText}</p><div className="mono-equation">x<sub>joint</sub> = (s, v, r₁), &nbsp; r₂ = r₁ − d</div></div>
                  <div className="mono-subheading"><SlidersHorizontal size={17} /><h3>{t.followingParameters}</h3></div>
                  <div className="mono-table-wrap"><table className="mono-table"><thead><tr><th>{t.parameter}</th><th>{t.value}</th><th>{t.type}</th></tr></thead><tbody>{t.leftRows.map(row => <tr key={row[0]}><td>{row[0]}</td><td className="mono-table-value">{row[1]}</td><td><span className="mono-type-tag">{row[2]}</span></td></tr>)}</tbody></table></div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          <motion.section id="mono-methodology" className="mono-section" {...reveal}>
            <SectionHeading index="05 / 08" title={t.methodology} lead={t.methodologyLead} />
            <p className="mono-lead">{t.methodText}</p>
            <div className="mono-component-list">
              {t.components.map((item, i) => (
                <article key={item[0]}><span className="mono-component-index">0{i + 1}</span><div><h3>{item[0]}</h3><p>{item[1]}</p></div><CheckCircle2 size={17} /></article>
              ))}
            </div>
            <div className="mono-method-cards">
              <article><div className="mono-card-icon"><Zap size={19} /></div><h3>{t.fixedPoint}</h3><p>{t.fixedPointText}</p><div className="mono-mini-flow"><span>Z₀</span><ArrowRight size={14} /><span>Z₁</span><ArrowRight size={14} /><span>Z₂</span><ArrowRight size={14} /><span className="final">Z*</span></div></article>
              <article><div className="mono-card-icon"><Route size={19} /></div><h3>{t.simulation}</h3><p>{t.simulationText}</p><div className="mono-math-chip">C(x) = D(Q(x))</div></article>
            </div>
          </motion.section>

          <motion.section id="mono-evidence" className="mono-section" {...reveal}>
            <SectionHeading index="06 / 08" title={t.evidence} lead={t.evidenceLead} />
            <div className="mono-evidence-alert"><CircleAlert size={21} /><div><strong>{t.evidenceWarning}</strong><p>{t.evidenceText}</p></div></div>
            <div className="mono-evidence-grid">
              <article className="mono-evidence-card available"><div className="mono-evidence-card-head"><CheckCircle2 size={19} /><h3>{t.evidenceAvailable}</h3></div>{t.availableItems.map(item => <div className="mono-evidence-item" key={item}><CheckCircle2 size={14} />{item}</div>)}</article>
              <article className="mono-evidence-card missing"><div className="mono-evidence-card-head"><CircleAlert size={19} /><h3>{t.evidenceMissing}</h3></div>{t.missingItems.map(item => <div className="mono-evidence-item" key={item}><CircleAlert size={14} />{item}</div>)}</article>
            </div>
            <div className="mono-no-results"><div className="mono-no-results-icon"><Layers3 size={24} /></div><div><span className="mono-card-overline">EXPERIMENTAL DATASET</span><h3>{t.noResults}</h3><p>{t.noResultsText}</p></div><span className="mono-pending-tag">PENDING</span></div>
          </motion.section>

          <motion.section id="mono-limitations" className="mono-section" {...reveal}>
            <SectionHeading index="07 / 08" title={t.limitations} lead={t.limitationsLead} />
            <div className="mono-limitations-list">
              {t.limitationsItems.map((item, i) => (
                <article key={item[0]} className={expandedLimit === i ? 'expanded' : ''}>
                  <button onClick={() => setExpandedLimit(expandedLimit === i ? null : i)} aria-expanded={expandedLimit === i}>
                    <span className="mono-limit-index">0{i + 1}</span><strong>{item[0]}</strong><ChevronDown size={17} />
                  </button>
                  <AnimatePresence initial={false}>{expandedLimit === i && <motion.div className="mono-limit-detail" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}><p>{item[1]}</p></motion.div>}</AnimatePresence>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section id="mono-reproducibility" className="mono-section" {...reveal}>
            <SectionHeading index="08 / 08" title={t.reproducibility} lead={t.reproducibilityLead} />
            <div className="mono-repo-card">
              <div className="mono-repo-icon"><Code2 size={24} /></div>
              <div><span className="mono-card-overline">GITHUB · PUBLIC REPOSITORY</span><h3>{t.repository}</h3><p>{t.repositoryText}</p><a href="https://github.com/khourdouch-amine/Monotonicity-Based-Symbolic-Control" target="_blank" rel="noreferrer">khourdouch-amine / Monotonicity-Based-Symbolic-Control <ExternalLink size={14} /></a></div>
            </div>
            <div className="mono-install-card">
              <div className="mono-subheading"><Braces size={17} /><h3>{t.install}</h3></div>
              <p>{t.installText}</p>
              <pre className="mono-code-block"><code>{t.commands.join('\n')}</code></pre>
            </div>
            <div className="mono-article-card">
              <div className="mono-card-icon"><BookOpen size={19} /></div>
              <div><span className="mono-card-overline">IEEE CONTROL SYSTEMS LETTERS · 2022</span><h3>{t.article}</h3><p>{t.citation}</p><a href="https://doi.org/10.1109/LCSYS.2021.3086568" target="_blank" rel="noreferrer">10.1109/LCSYS.2021.3086568 <ExternalLink size={14} /></a></div>
            </div>
          </motion.section>

          <motion.section className="mono-attribution" {...reveal}>
            <div className="mono-attribution-icon"><BookOpen size={21} /></div>
            <div><span className="mono-card-overline">{t.distinction}</span><h3>{t.original} / {t.study} / {t.implementation}</h3><p>{t.distinctionText}</p></div>
          </motion.section>
          <footer className="mono-footer"><span>KA. <i>RESEARCH</i></span><p>{t.footer}</p><span>2022 — 2026</span></footer>
        </div>
      </div>
    </main>
  )
}
