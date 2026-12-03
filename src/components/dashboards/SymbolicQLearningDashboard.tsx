import { useMemo, useState } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight,
  BookOpen, CheckCircle2, ChevronDown, CircleAlert, Code2,
  ExternalLink, FileText, Layers3, Lightbulb, Network,
  RotateCcw, ShieldCheck, Target, Waves,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/useLanguage'
import './SymbolicQLearningDashboard.css'

type Language = 'EN' | 'FR'
type DashboardProps = {
  backTo?: string
}
type Scenario = 'mountain' | 'vanderpol'

const repositoryUrl = 'https://github.com/khourdouch-amine/symbolic-q-learning-reproduction'
const articleUrl = 'https://arxiv.org/abs/2406.01548'
const reportUrl = '/projects/research/symbolic-q-learning/etude-mathematique-approfondie.pdf'

const copy = {
  EN: {
    eyebrow: 'SCIENTIFIC ARTICLE STUDY · INDEPENDENT IMPLEMENTATION',
    title: 'Discretizing continuous',
    accent: 'state–action spaces',
    subtitle: 'A symbolic control approach to Q-learning',
    intro: 'An in-depth mathematical and computational study of finite symbolic abstractions for continuous-state and continuous-action reinforcement learning.',
    article: 'Original article',
    repository: 'Implementation repository',
    report: 'Mathematical study report',
    explore: 'Explore the study',
    back: 'All research studies',
    status: 'Research status',
    statusValue: 'Independent implementation · Mathematical analysis completed',
    overview: 'Research overview',
    problem: 'The scientific problem',
    problemText: 'Classical tabular Q-learning assumes a finite state–action space. In continuous systems, a direct Q-table is generally impossible. A naive discretization replaces each cell by a representative point, but that point does not necessarily capture every successor reachable from the states and actions inside the cell.',
    question: 'Central research question',
    questionText: 'How can continuous state and action spaces be discretized while preserving a mathematically meaningful relationship between the concrete dynamics and the finite symbolic model?',
    contribution: 'Main contribution',
    contributionText: 'Replace a single representative successor with a set-valued symbolic transition that over-approximates all concrete successors. Combine reward envelopes and optimistic/pessimistic Bellman values to reason about the continuous system through a finite abstraction.',
    distinction: 'Four objects that must not be confused',
    objects: [
      ['Concrete system', 'The original continuous dynamics and admissible actions.'],
      ['Symbolic abstraction', 'A finite, generally nondeterministic transition system.'],
      ['Concrete Q-value', 'A value function defined on continuous state–action pairs.'],
      ['Symbolic Q-bounds', 'Optimistic and pessimistic values computed over the abstraction.'],
    ],
    pipeline: 'From continuous dynamics to symbolic learning',
    stages: [
      ['01', 'Partition', 'Cover the continuous state and action domains with cells.'],
      ['02', 'Enclose', 'Use a Lipschitz bound to enclose all successors of a cell pair.'],
      ['03', 'Abstract', 'Collect every symbolic cell intersecting the reachable enclosure.'],
      ['04', 'Bound', 'Compute upper and lower reward envelopes.'],
      ['05', 'Learn', 'Update optimistic and pessimistic symbolic Q-tables.'],
      ['06', 'Refine', 'Map a concrete state to its cell and extract a controller.'],
    ],
    math: 'Mathematical foundations',
    mathLead: 'The abstraction is only as reliable as the assumptions supporting its enclosures.',
    system: 'Concrete dynamical system',
    systemText: 'A discrete-time system with continuous state and control input:',
    lipschitz: 'Hypothesis 1 · Lipschitz dynamics',
    lipschitzText: 'For all relevant state and action pairs, the dynamics satisfy a uniform bound:',
    compact: 'Hypothesis 2 · Compact domains',
    compactText: 'The state and action domains are assumed compact. In finite-dimensional spaces, compactness is equivalent to being closed and bounded.',
    reward: 'Hypothesis 3 · Lipschitz reward',
    rewardText: 'The reward variation is bounded by the distance between state–action pairs:',
    initialization: 'Hypothesis 4 · Ordered initialization',
    initializationText: 'The initial symbolic values must bound the corresponding concrete values:',
    abstraction: 'Set-valued symbolic abstraction',
    abstractionText: 'Let η and μ denote compatible state and action quantization radii. For cell centres, a conservative successor enclosure is:',
    radius: 'Enclosure radius',
    successor: 'Symbolic successor set',
    successorText: 'Every symbolic cell intersecting the enclosure is included. This may add unreachable cells, but must not omit a concrete successor.',
    rewardBounds: 'Reward envelopes',
    rewardBoundsText: 'Upper and lower rewards are computed over each state–action cell. Maximum and minimum are attained when the relevant cell is compact and the reward is continuous; otherwise use supremum and infimum.',
    bellman: 'Optimistic and pessimistic Bellman operators',
    bellmanText: 'The controller chooses an action. The abstraction introduces a set of possible successors. The inner extremum captures optimism or pessimism; it is not an expectation over a probability distribution.',
    upper: 'Optimistic value',
    lower: 'Pessimistic value',
    contraction: 'Contraction condition',
    contractionText: 'For finite symbolic state and action sets, bounded rewards and 0 ≤ γ < 1, the Bellman operators are contractions in the sup norm, with factor γ. This establishes a unique fixed point for each operator.',
    audit: 'Critical mathematical audit',
    auditLead: 'A subtle assumption in the article requires additional care.',
    actionRegularity: 'The action correspondence bound',
    actionRegularityText: 'The article uses a constant Lₐ such that every pair of admissible actions at two states satisfies the following proportional bound:',
    auditProblem: 'Why compactness is not sufficient',
    auditProblemText: 'Boundedness of the action set gives an absolute bound on action differences. It does not make that difference proportional to the distance between arbitrarily close states. For S = [0,1], the factor 1 / |ξ − ξ̄| is unbounded as ξ̄ approaches ξ.',
    auditConsequence: 'What is needed',
    auditConsequenceText: 'An additional regularity assumption on the action correspondence is required. A Lipschitz selection κ(ξ) provides the bound for selected actions. A Hausdorff-Lipschitz condition provides existence of nearby actions, but does not imply the bound for every arbitrary pair.',
    auditWarning: 'Any theorem relying on this bound inherits this additional requirement. Compactness alone does not establish it.',
    qbounds: 'Q-value bounds and precision',
    qboundsText: 'Under the stated regularity and ordered initialization conditions, the symbolic values can sandwich the concrete values. The gap is controlled by the state and action resolutions:',
    recurrence: 'Lipschitz-constant recurrence',
    recurrenceText: 'The regularity constants of the Q-value iterates evolve according to:',
    precision: 'Sufficient precision condition',
    precisionText: 'If uniform majorants are available, the following condition is sufficient to bound the abstraction gap by ε:',
    sufficient: 'Sufficient, not necessary',
    sufficientText: 'This condition can be conservative. A small value gap also does not automatically guarantee that the maximizing action is unchanged. A policy guarantee additionally needs an action-value margin.',
    lyapunov: 'Lyapunov analysis of the recurrence',
    lyapunovText: 'The report rewrites the Lipschitz-constant recurrence as an affine matrix system. A quadratic Lyapunov inequality can establish stability of the homogeneous recurrence, but this is not a proof of stochastic Q-learning convergence or physical closed-loop stability.',
    algorithm: 'Algorithmic exploration',
    algorithmLead: 'Follow the logical sequence of the symbolic Q-learning procedure.',
    algorithmSteps: [
      ['Build the abstraction', 'Construct the finite symbolic state and action spaces and their successor relation.'],
      ['Initialize two value tables', 'Set optimistic and pessimistic symbolic Q-values consistently with the required ordering.'],
      ['Choose an action', 'Explore an admissible symbolic action according to the learning policy.'],
      ['Observe the abstraction', 'Retrieve the successor set and the upper and lower reward envelopes.'],
      ['Update both tables', 'Apply the corresponding extremal Bellman updates over possible successors.'],
      ['Continue and refine', 'Move to an admissible successor and later refine the symbolic policy to the concrete state space.'],
    ],
    interactive: 'Interactive abstraction explorer',
    interactiveLead: 'Change the quantization radii and inspect how the geometric enclosure changes.',
    stateRadius: 'State quantization radius η',
    actionRadius: 'Action quantization radius μ',
    lfState: 'State Lipschitz constant',
    lfAction: 'Action Lipschitz constant',
    illustrative: 'Illustrative parameters — not measured experimental data',
    calculatedRadius: 'Calculated enclosure radius',
    radiusFormula: 'r = Lᶠξ η + Lᶠᵛ μ',
    interpretation: 'Interpretation',
    narrow: 'A smaller enclosure generally means fewer candidate symbolic successors, but requires a finer partition.',
    wide: 'A wider enclosure is more conservative and may include more spurious symbolic successors.',
    scenario: 'Numerical case studies',
    scenarioLead: 'Two examples discussed in the article and examined in the mathematical report.',
    mountain: 'Mountain Car',
    mountainDesc: 'A nonlinear discrete-time model with position, velocity and bounded control.',
    mountainModel: 'Model',
    mountainParams: 'State and action domains',
    mountainFinding: 'Article-reported observation',
    mountainFindingText: 'The article presents optimistic and pessimistic controllers and reports goal-reaching behaviour in its studied configuration. The mathematical report highlights a regularity issue: the indicator reward at the target boundary is not globally Lipschitz.',
    mountainCaution: 'The reported Lipschitz constants and norm conventions require careful verification before treating them as a complete certificate.',
    vanderpol: 'Van der Pol oscillator',
    vanderpolDesc: 'A controlled nonlinear oscillator with a discrete action set.',
    vanderpolFinding: 'Article-reported observation',
    vanderpolFindingText: 'The article reports that its symbolic abstraction reaches the target region in the studied scenario, while the uniform discretization considered there exhibits oscillatory behaviour. This is a case-specific observation, not a universal superiority claim.',
    vanderpolCaution: 'The outcome depends on the grid, exploration, initialization, transition construction and stopping criteria.',
    evidence: 'Implementation and evidence',
    evidenceLead: 'A strict distinction between the paper, the independent code and verified measurements.',
    implemented: 'Implemented in the independent repository',
    implementedItems: ['Interval-based state and action quantization', 'Lipschitz successor enclosure using conservative axis-aligned boxes', 'Symbolic successor-cell intersection', 'Upper and lower reward envelopes', 'Optimistic and pessimistic Q-table updates', 'Mountain Car and Van der Pol case modules', 'Controller refinement and unit tests'],
    verified: 'Verified locally',
    verifiedItems: ['Python 3.12.3 environment', 'Two automated tests passing', 'Editable package installation'],
    notClaimed: 'Not claimed as reproduced',
    notClaimedItems: ['Exact reproduction of every numerical result in the paper', 'Complete validation of all theorem and LMI conditions', 'Validated continuous-time reachability guarantees', 'Quantum or computational speedup', 'Universal superiority over uniform discretization'],
    limitations: 'Assumptions and limitations',
    limitationsLead: 'Theoretical guarantees, numerical precision and implementation evidence are distinct.',
    limits: [
      ['Known or identified dynamics', 'Certified reachable enclosures require a sufficiently accurate model and valid Lipschitz constants.'],
      ['Global regularity', 'Global Lipschitz constants may be conservative or may not exist for discontinuous, hybrid or impact dynamics.'],
      ['Action correspondence', 'Compactness does not establish the action regularity bound used in the Q-value recurrence.'],
      ['Reward regularity', 'A discontinuous target indicator, as in the Mountain Car discussion, conflicts with a global Lipschitz reward assumption.'],
      ['Discount factor', 'The contraction argument requires 0 ≤ γ < 1. The case γ = 1 needs additional conditions, such as a finite horizon or guaranteed termination.'],
      ['Abstraction conservatism', 'Coarse cells can produce large enclosures and many spurious successors.'],
      ['Dimensionality', 'The number of grid cells grows rapidly with state-space dimension and finer resolution.'],
      ['Policy preservation', 'Close Q-values do not alone guarantee identical maximizing actions; an action-value margin is also needed.'],
      ['Stability concepts', 'A stable Lipschitz-constant recurrence is not equivalent to learning convergence or physical closed-loop stability.'],
    ],
    reproducibility: 'Reproducibility checklist',
    checklist: ['Specify the exact model, domains and units.', 'State the norms used in every Lipschitz estimate.', 'Justify the dynamics Lipschitz constants.', 'State and justify the action-correspondence regularity condition.', 'Clarify whether η and μ are cell widths or radii.', 'Document the successor-cell intersection procedure.', 'Specify reward extrema and treatment of target boundaries.', 'Report γ, learning rates, exploration, episodes and stopping rules.', 'Record seeds, initial states, repetitions and uncertainty intervals.', 'Measure runtime and memory as dimension and grid resolution change.'],
    resources: 'Scientific resources',
    resourcesLead: 'Access the original publication, independent implementation and complete mathematical study.',
    originalPaper: 'Original scientific article',
    originalPaperText: 'A. Belamfedel Alaoui and A. Saoud, CDC 2024. arXiv version 2406.01548.',
    sourceCode: 'Independent implementation',
    sourceCodeText: 'Python implementation, experiments, tests, traceability and reproducibility audit.',
    studyReport: 'In-depth mathematical study',
    studyReportText: 'Étude mathématique approfondie · 7,328 words · Critical derivations, hypotheses and mathematical audit.',
    attribution: 'Scope and attribution',
    attributionText: 'This dashboard presents an independent analysis and implementation inspired by a published article. It is not the authors’ original code. Article statements, mathematical interpretations, implementation choices and verified measurements are deliberately distinguished.',
    footer: 'SCIENTIFIC RIGOUR · TRANSPARENCY · REPRODUCIBILITY',
    open: 'Open resource',
    close: 'Close',
    sections: ['Overview', 'Mathematical framework', 'Critical audit', 'Q-value bounds', 'Algorithm', 'Interactive explorer', 'Case studies', 'Implementation evidence', 'Limitations', 'Reproducibility', 'Resources'],
  },
  FR: {
    eyebrow: 'ÉTUDE D’ARTICLE SCIENTIFIQUE · IMPLÉMENTATION INDÉPENDANTE',
    title: 'Discrétisation des espaces',
    accent: 'état–action continus',
    subtitle: 'Une approche de commande symbolique appliquée au Q-learning',
    intro: 'Une étude mathématique et computationnelle approfondie des abstractions symboliques finies pour l’apprentissage par renforcement à états et actions continus.',
    article: 'Article original',
    repository: 'Dépôt de l’implémentation',
    report: 'Rapport d’étude mathématique',
    explore: 'Explorer l’étude',
    back: 'Toutes les études',
    status: 'État de la recherche',
    statusValue: 'Implémentation indépendante · Analyse mathématique réalisée',
    overview: 'Vue d’ensemble',
    problem: 'Problématique scientifique',
    problemText: 'Le Q-learning tabulaire classique suppose un espace fini d’états et d’actions. Dans les systèmes continus, une table Q directe est généralement impossible. Une discrétisation naïve remplace chaque cellule par un point représentatif, mais ce point ne décrit pas nécessairement tous les successeurs accessibles depuis les états et actions contenus dans cette cellule.',
    question: 'Question scientifique centrale',
    questionText: 'Comment discrétiser les espaces continus d’états et d’actions tout en préservant une relation mathématiquement pertinente entre la dynamique concrète et le modèle symbolique fini ?',
    contribution: 'Contribution principale',
    contributionText: 'Remplacer un successeur représentatif unique par une transition symbolique ensembliste qui sur-approxime tous les successeurs concrets. Combiner des enveloppes de récompense et des valeurs de Bellman optimiste/pessimiste afin de raisonner sur le système continu à travers une abstraction finie.',
    distinction: 'Quatre objets à ne pas confondre',
    objects: [
      ['Système concret', 'La dynamique continue originale et ses actions admissibles.'],
      ['Abstraction symbolique', 'Un système de transition fini, généralement non déterministe.'],
      ['Valeur Q concrète', 'Une fonction de valeur définie sur les couples état–action continus.'],
      ['Bornes Q symboliques', 'Des valeurs optimistes et pessimistes calculées sur l’abstraction.'],
    ],
    pipeline: 'De la dynamique continue à l’apprentissage symbolique',
    stages: [
      ['01', 'Partitionner', 'Recouvrir les domaines continus d’états et d’actions par des cellules.'],
      ['02', 'Encadrer', 'Utiliser une borne de Lipschitz pour encadrer tous les successeurs d’un couple de cellules.'],
      ['03', 'Abstraire', 'Collecter toutes les cellules symboliques qui intersectent l’enveloppe atteignable.'],
      ['04', 'Encadrer', 'Calculer les enveloppes supérieure et inférieure de récompense.'],
      ['05', 'Apprendre', 'Mettre à jour deux tables Q symboliques optimiste et pessimiste.'],
      ['06', 'Affiner', 'Associer un état concret à sa cellule et extraire un contrôleur.'],
    ],
    math: 'Fondements mathématiques',
    mathLead: 'La fiabilité de l’abstraction dépend directement des hypothèses qui justifient les enveloppes.',
    system: 'Système dynamique concret',
    systemText: 'Un système discret en temps, à état et entrée continus :',
    lipschitz: 'Hypothèse 1 · Dynamique lipschitzienne',
    lipschitzText: 'Pour tous les couples état et action pertinents, la dynamique satisfait une borne uniforme :',
    compact: 'Hypothèse 2 · Domaines compacts',
    compactText: 'Les domaines d’états et d’actions sont supposés compacts. En dimension finie, la compacité équivaut à être fermé et borné.',
    reward: 'Hypothèse 3 · Récompense lipschitzienne',
    rewardText: 'La variation de la récompense est bornée par la distance entre les couples état–action :',
    initialization: 'Hypothèse 4 · Initialisation ordonnée',
    initializationText: 'Les valeurs symboliques initiales doivent encadrer les valeurs concrètes correspondantes :',
    abstraction: 'Abstraction symbolique ensembliste',
    abstractionText: 'Soient η et μ des rayons de quantification compatibles des états et actions. Pour les centres des cellules, une enveloppe conservative des successeurs est :',
    radius: 'Rayon de l’enveloppe',
    successor: 'Ensemble des successeurs symboliques',
    successorText: 'Toute cellule symbolique intersectant l’enveloppe est incluse. Des cellules inaccessibles peuvent être ajoutées, mais aucun successeur concret ne doit être omis.',
    rewardBounds: 'Enveloppes de récompense',
    rewardBoundsText: 'Les récompenses supérieure et inférieure sont calculées sur chaque cellule état–action. Les extrema sont atteints si la cellule pertinente est compacte et la récompense continue ; sinon, utiliser supremum et infimum.',
    bellman: 'Opérateurs de Bellman optimiste et pessimiste',
    bellmanText: 'Le contrôleur choisit une action. L’abstraction introduit un ensemble de successeurs possibles. L’extrémum intérieur représente l’optimisme ou le pessimisme ; il ne s’agit pas d’une espérance sur une distribution probabiliste.',
    upper: 'Valeur optimiste',
    lower: 'Valeur pessimiste',
    contraction: 'Condition de contraction',
    contractionText: 'Pour des espaces symboliques finis, des récompenses bornées et 0 ≤ γ < 1, les opérateurs de Bellman sont contractants pour la norme infinie, avec un facteur γ. Cela établit un point fixe unique pour chacun des opérateurs.',
    audit: 'Audit mathématique critique',
    auditLead: 'Une hypothèse subtile de l’article demande une attention supplémentaire.',
    actionRegularity: 'La borne de régularité de la correspondance d’actions',
    actionRegularityText: 'L’article utilise une constante Lₐ telle que toute paire d’actions admissibles en deux états satisfasse la borne proportionnelle suivante :',
    auditProblem: 'Pourquoi la compacité ne suffit pas',
    auditProblemText: 'La bornitude de l’ensemble d’actions donne une borne absolue sur les différences entre actions. Elle ne rend pas cette différence proportionnelle à la distance entre deux états arbitrairement proches. Pour S = [0,1], le facteur 1 / |ξ − ξ̄| n’est pas borné lorsque ξ̄ tend vers ξ.',
    auditConsequence: 'Condition supplémentaire nécessaire',
    auditConsequenceText: 'Une hypothèse de régularité sur la correspondance d’actions est nécessaire. Une sélection lipschitzienne κ(ξ) fournit la borne pour les actions sélectionnées. Une condition lipschitzienne de Hausdorff garantit l’existence d’actions proches, mais pas la borne pour toute paire arbitraire.',
    auditWarning: 'Tout théorème reposant sur cette borne hérite de cette exigence supplémentaire. La compacité seule ne permet pas de l’établir.',
    qbounds: 'Bornes des valeurs Q et précision',
    qboundsText: 'Sous les conditions de régularité et d’initialisation ordonnée, les valeurs symboliques peuvent encadrer les valeurs concrètes. L’écart est contrôlé par les résolutions d’état et d’action :',
    recurrence: 'Récurrence des constantes de Lipschitz',
    recurrenceText: 'Les constantes de régularité des itérations de la fonction Q évoluent selon :',
    precision: 'Condition suffisante de précision',
    precisionText: 'Si des majorants uniformes sont disponibles, la condition suivante suffit à borner l’écart d’abstraction par ε :',
    sufficient: 'Suffisante, mais non nécessaire',
    sufficientText: 'Cette condition peut être conservative. Un faible écart entre valeurs Q ne garantit pas non plus que l’action maximisante reste inchangée. Une garantie sur la politique nécessite aussi une marge entre les valeurs des actions.',
    lyapunov: 'Analyse de Lyapunov de la récurrence',
    lyapunovText: 'Le rapport réécrit la récurrence des constantes de Lipschitz comme un système matriciel affine. Une inégalité de Lyapunov quadratique peut établir la stabilité de la récurrence homogène, mais ne prouve ni la convergence du Q-learning stochastique ni la stabilité physique en boucle fermée.',
    algorithm: 'Exploration algorithmique',
    algorithmLead: 'Suivre la séquence logique de la procédure de Q-learning symbolique.',
    algorithmSteps: [
      ['Construire l’abstraction', 'Construire les espaces symboliques finis d’états et d’actions ainsi que leur relation de succession.'],
      ['Initialiser deux tables de valeurs', 'Initialiser les valeurs Q symboliques optimistes et pessimistes conformément à l’ordre requis.'],
      ['Choisir une action', 'Explorer une action symbolique admissible selon la politique d’apprentissage.'],
      ['Observer l’abstraction', 'Récupérer l’ensemble des successeurs et les enveloppes supérieure et inférieure de récompense.'],
      ['Mettre à jour les deux tables', 'Appliquer les mises à jour de Bellman extrémales sur les successeurs possibles.'],
      ['Poursuivre et affiner', 'Passer à un successeur admissible puis raffiner la politique symbolique vers l’espace concret.'],
    ],
    interactive: 'Explorateur interactif de l’abstraction',
    interactiveLead: 'Modifiez les rayons de quantification et observez l’évolution de l’enveloppe géométrique.',
    stateRadius: 'Rayon de quantification des états η',
    actionRadius: 'Rayon de quantification des actions μ',
    lfState: 'Constante de Lipschitz en état',
    lfAction: 'Constante de Lipschitz en action',
    illustrative: 'Paramètres illustratifs — pas des résultats expérimentaux mesurés',
    calculatedRadius: 'Rayon d’enveloppe calculé',
    radiusFormula: 'r = Lᶠξ η + Lᶠᵛ μ',
    interpretation: 'Interprétation',
    narrow: 'Une enveloppe plus petite implique généralement moins de successeurs symboliques candidats, mais exige une partition plus fine.',
    wide: 'Une enveloppe plus large est plus conservative et peut inclure davantage de successeurs symboliques superflus.',
    scenario: 'Études de cas numériques',
    scenarioLead: 'Deux exemples discutés dans l’article et examinés dans le rapport mathématique.',
    mountain: 'Mountain Car',
    mountainDesc: 'Un modèle non linéaire discret en temps, avec position, vitesse et commande bornée.',
    mountainModel: 'Modèle',
    mountainParams: 'Domaines d’état et d’action',
    mountainFinding: 'Observation rapportée dans l’article',
    mountainFindingText: 'L’article présente des contrôleurs optimiste et pessimiste et rapporte un comportement atteignant l’objectif dans la configuration étudiée. Le rapport mathématique souligne un problème de régularité : la récompense indicatrice à la frontière de la cible n’est pas globalement lipschitzienne.',
    mountainCaution: 'Les constantes de Lipschitz rapportées et les conventions de norme demandent une vérification attentive avant de les considérer comme un certificat complet.',
    vanderpol: 'Oscillateur de Van der Pol',
    vanderpolDesc: 'Un oscillateur non linéaire commandé avec un ensemble discret d’actions.',
    vanderpolFinding: 'Observation rapportée dans l’article',
    vanderpolFindingText: 'L’article rapporte que son abstraction symbolique atteint la région cible dans le scénario étudié, tandis que la discrétisation uniforme considérée présente un comportement oscillatoire. Il s’agit d’une observation propre à ce cas, pas d’une supériorité universelle.',
    vanderpolCaution: 'Le résultat dépend de la grille, de l’exploration, de l’initialisation, de la construction des transitions et des critères d’arrêt.',
    evidence: 'Implémentation et éléments de preuve',
    evidenceLead: 'Une distinction stricte entre l’article, le code indépendant et les mesures vérifiées.',
    implemented: 'Implémenté dans le dépôt indépendant',
    implementedItems: ['Quantification par intervalles des états et actions', 'Enveloppe des successeurs par Lipschitz avec boîtes alignées sur les axes', 'Intersection des cellules successeures symboliques', 'Enveloppes supérieure et inférieure de récompense', 'Mises à jour des tables Q optimiste et pessimiste', 'Modules Mountain Car et Van der Pol', 'Raffinement du contrôleur et tests unitaires'],
    verified: 'Vérifié localement',
    verifiedItems: ['Environnement Python 3.12.3', 'Deux tests automatisés réussis', 'Installation du paquet en mode éditable'],
    notClaimed: 'Non revendiqué comme reproduit',
    notClaimedItems: ['Reproduction exacte de tous les résultats numériques de l’article', 'Validation complète de tous les théorèmes et conditions LMI', 'Garanties validées d’accessibilité en temps continu', 'Accélération quantique ou computationnelle', 'Supériorité universelle sur la discrétisation uniforme'],
    limitations: 'Hypothèses et limites',
    limitationsLead: 'Garanties théoriques, précision numérique et preuves d’implémentation sont distinctes.',
    limits: [
      ['Dynamique connue ou identifiée', 'Des enveloppes atteignables certifiées nécessitent un modèle suffisamment précis et des constantes de Lipschitz valides.'],
      ['Régularité globale', 'Les constantes de Lipschitz globales peuvent être conservatives ou inexistantes pour les dynamiques discontinues, hybrides ou avec impacts.'],
      ['Correspondance d’actions', 'La compacité ne démontre pas la borne de régularité de la correspondance d’actions utilisée dans la récurrence des valeurs Q.'],
      ['Régularité de la récompense', 'Une récompense indicatrice discontinue, comme dans la discussion de Mountain Car, contredit une hypothèse de récompense globalement lipschitzienne.'],
      ['Facteur d’actualisation', 'L’argument de contraction exige 0 ≤ γ < 1. Le cas γ = 1 demande des conditions supplémentaires, comme un horizon fini ou une terminaison garantie.'],
      ['Conservatisme de l’abstraction', 'Des cellules grossières peuvent produire de grandes enveloppes et de nombreux successeurs superflus.'],
      ['Dimensionnalité', 'Le nombre de cellules augmente rapidement avec la dimension de l’espace d’état et la finesse de la résolution.'],
      ['Préservation de la politique', 'Des valeurs Q proches ne garantissent pas à elles seules la conservation de l’action maximisante ; une marge entre actions est nécessaire.'],
      ['Notions de stabilité', 'La stabilité d’une récurrence de constantes de Lipschitz n’équivaut ni à la convergence de l’apprentissage ni à la stabilité physique en boucle fermée.'],
    ],
    reproducibility: 'Liste de contrôle de reproductibilité',
    checklist: ['Préciser le modèle exact, les domaines et les unités.', 'Indiquer les normes utilisées dans chaque estimation de Lipschitz.', 'Justifier les constantes de Lipschitz de la dynamique.', 'Énoncer et justifier la régularité de la correspondance d’actions.', 'Préciser si η et μ désignent des largeurs ou des rayons de cellules.', 'Documenter le calcul des intersections de cellules successeures.', 'Spécifier les extrema de récompense et le traitement des frontières de cible.', 'Rapporter γ, les taux d’apprentissage, l’exploration, les épisodes et les arrêts.', 'Enregistrer les graines, états initiaux, répétitions et intervalles d’incertitude.', 'Mesurer le temps et la mémoire selon la dimension et la résolution.'],
    resources: 'Ressources scientifiques',
    resourcesLead: 'Accéder à la publication originale, à l’implémentation indépendante et à l’étude mathématique complète.',
    originalPaper: 'Article scientifique original',
    originalPaperText: 'A. Belamfedel Alaoui et A. Saoud, CDC 2024. Version arXiv 2406.01548.',
    sourceCode: 'Implémentation indépendante',
    sourceCodeText: 'Implémentation Python, expériences, tests, traçabilité et audit de reproductibilité.',
    studyReport: 'Étude mathématique approfondie',
    studyReportText: 'Étude mathématique approfondie · 7 328 mots · Dérivations critiques, hypothèses et audit mathématique.',
    attribution: 'Périmètre et attribution',
    attributionText: 'Ce dashboard présente une analyse et une implémentation indépendantes fondées sur un article publié. Il ne s’agit pas du code original des auteurs. Les affirmations de l’article, les interprétations mathématiques, les choix d’implémentation et les mesures vérifiées sont volontairement distingués.',
    footer: 'RIGUEUR SCIENTIFIQUE · TRANSPARENCE · REPRODUCTIBILITÉ',
    open: 'Ouvrir la ressource',
    close: 'Fermer',
    sections: ['Vue d’ensemble', 'Cadre mathématique', 'Audit critique', 'Bornes des valeurs Q', 'Algorithme', 'Explorateur interactif', 'Études de cas', 'Preuves d’implémentation', 'Limites', 'Reproductibilité', 'Ressources'],
  },
}

const mathCards = [
  { id: 'system', formula: String.raw`\xi_{k+1}=f(\xi_k,v_k)`, key: 'system' },
  { id: 'lipschitz', formula: String.raw`\|f(\xi,v)-f(\bar\xi,\bar v)\|\leq L_f^\xi\|\xi-\bar\xi\|+L_f^v\|v-\bar v\|`, key: 'lipschitz' },
  { id: 'reward', formula: String.raw`|g(\xi,v)-g(\bar\xi,\bar v)|\leq L_g^\xi\|\xi-\bar\xi\|+L_g^v\|v-\bar v\|`, key: 'reward' },
  { id: 'initialization', formula: String.raw`Q^{(0)}(s,a)\leq Q^{(0)}(\xi,v)\leq \bar Q^{(0)}(s,a)`, key: 'initialization' },
]

function Formula({ children }: { children: string }) {
  const rendered = katex.renderToString(children, {
    displayMode: true,
    throwOnError: false,
    strict: 'ignore',
    output: 'htmlAndMathml',
  })

  return (
    <div
      className="sql-formula"
      role="math"
      aria-label={children}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  )
}

function SectionTitle({ number, title, lead }: { number: string; title: string; lead?: string }) {
  return (
    <div className="sql-section-title">
      <span className="sql-section-number">{number}</span>
      <div><h2>{title}</h2>{lead && <p>{lead}</p>}</div>
    </div>
  )
}

export default function SymbolicQLearningDashboard({
  backTo = '/',
}: DashboardProps) {
  const { language, setLanguage } = useLanguage()
  const t = copy[language as Language]
  const reduceMotion = useReducedMotion()
  const [scenario, setScenario] = useState<Scenario>('mountain')
  const [expanded, setExpanded] = useState<string[]>(['lipschitz'])
  const [step, setStep] = useState(0)
  const [eta, setEta] = useState(0.2)
  const [mu, setMu] = useState(0.1)
  const [completed, setCompleted] = useState<number[]>([])

  const radius = useMemo(() => 1.5 * eta + 0.8 * mu, [eta, mu])
  const toggle = (id: string) => setExpanded((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id])
  const toggleCheck = (index: number) => setCompleted((old) => old.includes(index) ? old.filter((x) => x !== index) : [...old, index])
  const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })

  const sections = [
    ['overview', t.sections[0]], ['mathematics', t.sections[1]], ['audit', t.sections[2]],
    ['bounds', t.sections[3]], ['algorithm', t.sections[4]], ['explorer', t.sections[5]],
    ['cases', t.sections[6]], ['evidence', t.sections[7]], ['limitations', t.sections[8]],
    ['reproducibility', t.sections[9]], ['resources', t.sections[10]],
  ]

  return (
    <main className="sql-dashboard">
      <div className="sql-background-grid" aria-hidden="true" />
      <header className="sql-topbar">
        <Link to={backTo} className="sql-back"><ArrowLeft size={16} />{t.back}</Link>
        <div className="sql-top-actions">
          <span className="sql-top-label">RESEARCH / 04</span>
          <div className="sql-language" aria-label="Language">
            <button className={language === 'EN' ? 'active' : ''} onClick={() => setLanguage('EN')}>EN</button>
            <button className={language === 'FR' ? 'active' : ''} onClick={() => setLanguage('FR')}>FR</button>
          </div>
        </div>
      </header>

      <section className="sql-hero" id="top">
        <div className="sql-hero-copy">
          <div className="sql-eyebrow"><span />{t.eyebrow}</div>
          <h1>{t.title}<br /><em>{t.accent}</em></h1>
          <h2>{t.subtitle}</h2>
          <p>{t.intro}</p>
          <div className="sql-hero-actions">
            <button className="sql-primary" onClick={() => jumpTo('overview')}>{t.explore}<ArrowRight size={17} /></button>
            <a className="sql-secondary" href={articleUrl} target="_blank" rel="noreferrer">{t.article}<ExternalLink size={15} /></a>
          </div>
          <div className="sql-status"><span className="sql-status-dot" /><div><small>{t.status}</small><p>{t.statusValue}</p></div></div>
        </div>
        <div className="sql-hero-visual" aria-label="Symbolic abstraction concept illustration">
          <div className="sql-orbit sql-orbit-one" /><div className="sql-orbit sql-orbit-two" />
          <div className="sql-visual-core"><Network size={54} strokeWidth={1.1} /><span>Σ → ΣD</span></div>
          <div className="sql-visual-node node-a">ξ</div><div className="sql-visual-node node-b">v</div>
          <div className="sql-visual-node node-c">Q</div><div className="sql-visual-node node-d">Δ</div>
          <div className="sql-visual-caption">CONTINUOUS → SYMBOLIC</div>
        </div>
      </section>

      <div className="sql-layout">
        <aside className="sql-sidebar">
          <div className="sql-sidebar-label">{language === 'FR' ? 'CONTENU DE L’ÉTUDE' : 'STUDY CONTENT'}</div>
          <nav>{sections.map(([id, label], i) => (
            <button key={id} onClick={() => jumpTo(id)}><span>{String(i + 1).padStart(2, '0')}</span>{label}</button>
          ))}</nav>
          <div className="sql-sidebar-resource">
            <BookOpen size={17} /><span>{language === 'FR' ? 'Rapport mathématique' : 'Mathematical report'}</span>
            <a href={reportUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /></a>
          </div>
        </aside>

        <div className="sql-content">
          <motion.section id="overview" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
            <SectionTitle number="01" title={t.overview} />
            <div className="sql-feature-grid">
              <article className="sql-card sql-card-feature"><span className="sql-card-kicker"><Target size={15} />{t.problem}</span><p>{t.problemText}</p></article>
              <article className="sql-card"><span className="sql-card-kicker"><Lightbulb size={15} />{t.question}</span><p>{t.questionText}</p></article>
            </div>
            <article className="sql-contribution"><div><span className="sql-card-kicker"><CheckCircle2 size={15} />{t.contribution}</span><p>{t.contributionText}</p></div><Layers3 size={38} /></article>
            <h3 className="sql-subheading">{t.distinction}</h3>
            <div className="sql-object-grid">{t.objects.map(([title, text], i) => <article className="sql-object" key={title}><span>0{i + 1}</span><h4>{title}</h4><p>{text}</p></article>)}</div>
            <h3 className="sql-subheading">{t.pipeline}</h3>
            <div className="sql-pipeline">{t.stages.map(([n, title, desc], i) => <div className="sql-pipeline-step" key={n}><span>{n}</span><div><b>{title}</b><p>{desc}</p></div>{i < t.stages.length - 1 && <ArrowRight size={16} />}</div>)}</div>
          </motion.section>

          <motion.section id="mathematics" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="02" title={t.math} lead={t.mathLead} />
            <div className="sql-equation-list">
              {mathCards.map((card) => (
                <article className="sql-equation-card" key={card.id}>
                  <button className="sql-accordion-trigger" onClick={() => toggle(card.id)} aria-expanded={expanded.includes(card.id)}>
                    <span>{t[card.key as keyof typeof t] as string}</span><ChevronDown className={expanded.includes(card.id) ? 'rotated' : ''} size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded.includes(card.id) && <motion.div className="sql-accordion-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}>
                      <p>{t[`${card.key}Text` as keyof typeof t] as string}</p><Formula>{card.formula}</Formula>
                    </motion.div>}
                  </AnimatePresence>
                </article>
              ))}
            </div>
            <article className="sql-card sql-math-wide"><span className="sql-card-kicker"><Network size={15} />{t.abstraction}</span><p>{t.abstractionText}</p>
              <Formula>{String.raw`r=L_f^\xi\eta+L_f^v\mu`}</Formula>
              <Formula>{String.raw`R(s,a)=f(\xi_c,v_c)+r\mathbb B`}</Formula>
              <Formula>{String.raw`\Delta(s,a)=\{s'\in S_D:s'\cap R(s,a)\neq\emptyset\}`}</Formula>
              <h4>{t.successor}</h4><p>{t.successorText}</p>
            </article>
            <div className="sql-two-columns">
              <article className="sql-card"><span className="sql-card-kicker"><Activity size={15} />{t.rewardBounds}</span><p>{t.rewardBoundsText}</p><Formula>{String.raw`\underline g(s,a)=\min_{\xi\in s,v\in a}g(\xi,v)`}</Formula><Formula>{String.raw`\bar g(s,a)=\max_{\xi\in s,v\in a}g(\xi,v)`}</Formula></article>
              <article className="sql-card"><span className="sql-card-kicker"><Waves size={15} />{t.bellman}</span><p>{t.bellmanText}</p><Formula>{String.raw`Q^-(s,a)=\underline g(s,a)+\gamma\min_{s'\in\Delta(s,a)}\max_{a'}Q^-(s',a')`}</Formula><Formula>{String.raw`Q^+(s,a)=\bar g(s,a)+\gamma\max_{s'\in\Delta(s,a)}\max_{a'}Q^+(s',a')`}</Formula></article>
            </div>
            <div className="sql-callout"><ShieldCheck size={22} /><div><b>{t.contraction}</b><p>{t.contractionText}</p></div></div>
          </motion.section>

          <motion.section id="audit" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="03" title={t.audit} lead={t.auditLead} />
            <article className="sql-audit-card">
              <div className="sql-audit-heading"><CircleAlert size={22} /><h3>{t.actionRegularity}</h3></div>
              <p>{t.actionRegularityText}</p>
              <Formula>{String.raw`\|v-\bar v\|\leq L_A\|\xi-\bar\xi\|,\quad v\in A(\xi),\ \bar v\in A(\bar\xi)`}</Formula>
              <div className="sql-audit-grid">
                <div><b>{t.auditProblem}</b><p>{t.auditProblemText}</p></div>
                <div><b>{t.auditConsequence}</b><p>{t.auditConsequenceText}</p></div>
              </div>
              <div className="sql-warning"><CircleAlert size={18} /><p>{t.auditWarning}</p></div>
            </article>
          </motion.section>

          <motion.section id="bounds" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="04" title={t.qbounds} />
            <article className="sql-card"><p>{t.qboundsText}</p><Formula>{String.raw`\bar Q^{(k)}(s,a)-Q^{(k)}(s,a)\leq L_\xi^{(k)}\eta+L_v^{(k)}\mu`}</Formula></article>
            <h3 className="sql-subheading">{t.recurrence}</h3><p className="sql-section-lead">{t.recurrenceText}</p>
            <div className="sql-two-columns">
              <Formula>{String.raw`L_\xi^{(k)}=\gamma L_\xi^{(k-1)}L_f^\xi+\gamma L_v^{(k-1)}L_A L_f^\xi+L_g^\xi`}</Formula>
              <Formula>{String.raw`L_v^{(k)}=\gamma L_\xi^{(k-1)}L_f^v+\gamma L_v^{(k-1)}L_A L_f^v+L_g^v`}</Formula>
            </div>
            <article className="sql-card sql-precision"><span className="sql-card-kicker"><Target size={15} />{t.precision}</span><p>{t.precisionText}</p><Formula>{String.raw`L_\xi^{\max}\eta+L_v^{\max}\mu\leq\varepsilon`}</Formula><b>{t.sufficient}</b><p>{t.sufficientText}</p></article>
            <article className="sql-card"><span className="sql-card-kicker"><Activity size={15} />{t.lyapunov}</span><p>{t.lyapunovText}</p><Formula>{String.raw`z_k=A_\gamma z_{k-1}+b,\quad A_\gamma^TPA_\gamma-P\prec0,\ P\succ0`}</Formula></article>
          </motion.section>

          <motion.section id="algorithm" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="05" title={t.algorithm} lead={t.algorithmLead} />
            <div className="sql-stepper">
              <div className="sql-stepper-rail">{t.algorithmSteps.map(([title], i) => <button key={title} className={step === i ? 'selected' : step > i ? 'passed' : ''} onClick={() => setStep(i)}><span>{step > i ? <CheckCircle2 size={17} /> : String(i + 1).padStart(2, '0')}</span><small>{title}</small></button>)}</div>
              <AnimatePresence mode="wait">
                <motion.article key={step} className="sql-step-detail" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                  <span>STEP 0{step + 1} / 06</span><h3>{t.algorithmSteps[step][0]}</h3><p>{t.algorithmSteps[step][1]}</p>
                  <div className="sql-step-controls"><button disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}><ArrowLeft size={15} />Previous</button><button disabled={step === 5} onClick={() => setStep((s) => Math.min(5, s + 1))}>Next<ArrowRight size={15} /></button></div>
                </motion.article>
              </AnimatePresence>
            </div>
          </motion.section>

          <motion.section id="explorer" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="06" title={t.interactive} lead={t.interactiveLead} />
            <div className="sql-explorer">
              <div className="sql-explorer-controls">
                <div className="sql-control"><label htmlFor="eta">{t.stateRadius}<strong>{eta.toFixed(2)}</strong></label><input id="eta" type="range" min="0.05" max="0.8" step="0.05" value={eta} onChange={(e) => setEta(Number(e.target.value))} /></div>
                <div className="sql-control"><label htmlFor="mu">{t.actionRadius}<strong>{mu.toFixed(2)}</strong></label><input id="mu" type="range" min="0.05" max="0.8" step="0.05" value={mu} onChange={(e) => setMu(Number(e.target.value))} /></div>
                <div className="sql-control"><label>{t.lfState}<strong>1.50</strong></label><div className="sql-static-bar"><span style={{ width: '75%' }} /></div></div>
                <div className="sql-control"><label>{t.lfAction}<strong>0.80</strong></label><div className="sql-static-bar"><span style={{ width: '40%' }} /></div></div>
                <button className="sql-reset" onClick={() => { setEta(0.2); setMu(0.1) }}><RotateCcw size={14} />Reset</button>
              </div>
              <div className="sql-explorer-visual">
                <div className="sql-visual-topline"><span>{t.calculatedRadius}</span><strong>{radius.toFixed(3)}</strong></div>
                <div className="sql-grid-visual">
                  <div className="sql-grid-cell cell-center">f(ξc, vc)</div>
                  <div className="sql-reach-circle" style={{ width: `${Math.min(94, 28 + radius * 42)}%`, height: `${Math.min(94, 28 + radius * 42)}%` }} />
                  <div className="sql-grid-axis axis-x" /><div className="sql-grid-axis axis-y" />
                  <span className="sql-axis-label x-label">x₁</span><span className="sql-axis-label y-label">x₂</span>
                </div>
                <div className="sql-formula-caption">{t.radiusFormula}</div>
                <small>{t.illustrative}</small>
              </div>
            </div>
            <div className="sql-interpretation"><Lightbulb size={18} /><div><b>{t.interpretation}</b><p>{radius < 0.5 ? t.narrow : t.wide}</p></div></div>
          </motion.section>

          <motion.section id="cases" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="07" title={t.scenario} lead={t.scenarioLead} />
            <div className="sql-tabs"><button className={scenario === 'mountain' ? 'active' : ''} onClick={() => setScenario('mountain')}>{t.mountain}</button><button className={scenario === 'vanderpol' ? 'active' : ''} onClick={() => setScenario('vanderpol')}>{t.vanderpol}</button></div>
            <AnimatePresence mode="wait">
              <motion.article className="sql-case-card" key={scenario} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                {scenario === 'mountain' ? <>
                  <div className="sql-case-heading"><div><span className="sql-card-kicker">CASE STUDY 01</span><h3>{t.mountain}</h3><p>{t.mountainDesc}</p></div><Activity size={34} /></div>
                  <Formula>{String.raw`\xi_{k+1}=A\xi_k+\Phi(\xi_k)+Bv_k`}</Formula>
                  <Formula>{String.raw`A=\begin{bmatrix}1&1\\0&1\end{bmatrix},\quad B=\begin{bmatrix}0\\0.001\end{bmatrix}`}</Formula>
                  <div className="sql-case-params"><div><b>Position</b><span>[-1.2, 0.6]</span></div><div><b>Velocity</b><span>[-0.07, 0.07]</span></div><div><b>Action</b><span>[-1, 1]</span></div></div>
                  <h4>{t.mountainFinding}</h4><p>{t.mountainFindingText}</p><div className="sql-warning"><CircleAlert size={17} /><p>{t.mountainCaution}</p></div>
                </> : <>
                  <div className="sql-case-heading"><div><span className="sql-card-kicker">CASE STUDY 02</span><h3>{t.vanderpol}</h3><p>{t.vanderpolDesc}</p></div><Waves size={34} /></div>
                  <Formula>{String.raw`x_{k+1}=x_k+\tau v_k`}</Formula>
                  <Formula>{String.raw`v_{k+1}=v_k+\tau[\zeta(1-x_k^2)v_k-x_k+u_k]`}</Formula>
                  <div className="sql-case-params"><div><b>τ</b><span>0.01</span></div><div><b>ζ</b><span>2</span></div><div><b>Action set</b><span>{'{−1, 0, 1}'}</span></div><div><b>x domain</b><span>[-2, 2]</span></div><div><b>v domain</b><span>[-3, 3]</span></div></div>
                  <h4>{t.vanderpolFinding}</h4><p>{t.vanderpolFindingText}</p><div className="sql-warning"><CircleAlert size={17} /><p>{t.vanderpolCaution}</p></div>
                </>}
              </motion.article>
            </AnimatePresence>
          </motion.section>

          <motion.section id="evidence" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="08" title={t.evidence} lead={t.evidenceLead} />
            <div className="sql-evidence-grid">
              <article className="sql-evidence-card"><span className="sql-evidence-icon"><Code2 size={19} /></span><h3>{t.implemented}</h3><ul>{t.implementedItems.map((x) => <li key={x}><CheckCircle2 size={14} />{x}</li>)}</ul></article>
              <article className="sql-evidence-card"><span className="sql-evidence-icon"><ShieldCheck size={19} /></span><h3>{t.verified}</h3><ul>{t.verifiedItems.map((x) => <li key={x}><CheckCircle2 size={14} />{x}</li>)}</ul></article>
              <article className="sql-evidence-card evidence-caution"><span className="sql-evidence-icon"><CircleAlert size={19} /></span><h3>{t.notClaimed}</h3><ul>{t.notClaimedItems.map((x) => <li key={x}><CircleAlert size={14} />{x}</li>)}</ul></article>
            </div>
          </motion.section>

          <motion.section id="limitations" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 0, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="09" title={t.limitations} lead={t.limitationsLead} />
            <div className="sql-limit-list">{t.limits.map(([title, text], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </motion.section>

          <motion.section id="reproducibility" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="10" title={t.reproducibility} />
            <div className="sql-checklist-head"><span>{completed.length} / {t.checklist.length}</span><button onClick={() => setCompleted([])}><RotateCcw size={14} />Reset</button></div>
            <div className="sql-progress"><span style={{ width: `${completed.length / t.checklist.length * 100}%` }} /></div>
            <div className="sql-checklist">{t.checklist.map((item, i) => <label key={item} className={completed.includes(i) ? 'checked' : ''}><input type="checkbox" checked={completed.includes(i)} onChange={() => toggleCheck(i)} /><span className="sql-checkmark"><CheckCircle2 size={16} /></span>{item}</label>)}</div>
          </motion.section>

          <motion.section id="resources" className="sql-section" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle number="11" title={t.resources} lead={t.resourcesLead} />
            <div className="sql-resource-grid">
              <a className="sql-resource-card" href={articleUrl} target="_blank" rel="noreferrer"><span><BookOpen size={22} /></span><small>ARXIV · 2406.01548</small><h3>{t.originalPaper}</h3><p>{t.originalPaperText}</p><b>{t.open}<ArrowUpRight size={16} /></b></a>
              <a className="sql-resource-card" href={repositoryUrl} target="_blank" rel="noreferrer"><span><Code2 size={22} /></span><small>GITHUB · PYTHON</small><h3>{t.sourceCode}</h3><p>{t.sourceCodeText}</p><b>{t.open}<ArrowUpRight size={16} /></b></a>
              <a className="sql-resource-card resource-featured" href={reportUrl} target="_blank" rel="noreferrer"><span><FileText size={22} /></span><small>PDF · MATHEMATICAL ANALYSIS</small><h3>{t.studyReport}</h3><p>{t.studyReportText}</p><b>{t.open}<ArrowUpRight size={16} /></b></a>
            </div>
            <article className="sql-attribution"><BookOpen size={20} /><div><h3>{t.attribution}</h3><p>{t.attributionText}</p></div></article>
          </motion.section>
        </div>
      </div>
      <footer className="sql-footer"><span>KHOURDOUCH AMINE · RESEARCH STUDY 04</span><b>{t.footer}</b><button onClick={() => jumpTo('top')}><ArrowUpRight size={15} />TOP</button></footer>
    </main>
  )
}
