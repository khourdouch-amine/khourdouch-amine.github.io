export type PaperFidelity =
  | 'not-started'
  | 'partial-reproduction'
  | 'faithful-reproduction'
  | 'independent-implementation'

export interface ResearchPaper {
  id: string
  number: string
  title: string
  slug: string
  fidelity: PaperFidelity
  authors: string | null
  year: string | null
  publication: string | null
  doi: string | null
  sourceUrl: string | null
  repositoryUrl: string | null
  equationsPdf: string | null
  simulationPdf: string | null
  implementationPdf: string | null
}

export const researchPapers: ResearchPaper[] = [
  {
    id: 'paper-01',
    number: '01',
    title: 'Scenario Convex Programs for Dexterous Manipulation under Modeling Uncertainties',
    slug: 'scenario-convex-programs-dexterous-manipulation',
    fidelity: 'not-started',
    authors: 'Berk Altiner, Adnane Saoud, Alex Caldas, Maria Makarov',
    year: '2024',
    publication: 'IEEE 20th International Conference on Automation Science and Engineering (CASE 2024), pp. 3490–3497',
    doi: '10.1109/CASE59546.2024.10711673',
    sourceUrl: 'https://arxiv.org/abs/2407.11392',
    repositoryUrl: null,
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
  {
    id: 'paper-02',
    number: '02',
    title: 'Monotonicity-Based Symbolic Control for Safety in Driving Scenarios',
    slug: 'monotonicity-based-symbolic-control',
    fidelity: 'independent-implementation',
    authors: 'Stanley W. Smith, Adnane Saoud, Murat Arcak',
    year: '2022',
    publication: 'IEEE Control Systems Letters, Vol. 6, pp. 830–835 (2022); Berkeley technical report UCB/EECS-2021-5',
    doi: '10.1109/LCSYS.2021.3086568',
    sourceUrl: 'https://www2.eecs.berkeley.edu/Pubs/TechRpts/2021/EECS-2021-5.html',
    repositoryUrl: 'https://github.com/khourdouch-amine/Monotonicity-Based-Symbolic-Control',
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
  {
    id: 'paper-03',
    number: '03',
    title: 'Controller Synthesis of Collaborative Signal Temporal Logic Tasks for Multi-Agent Systems via Assume-Guarantee Contracts',
    slug: 'collaborative-stl-assume-guarantee-contracts',
    fidelity: 'not-started',
    authors: 'Siyuan Liu, Adnane Saoud, Dimos V. Dimarogonas',
    year: '2025',
    publication: 'IEEE Transactions on Automatic Control, Vol. 70, Issue 9, pp. 5894–5909',
    doi: '10.1109/TAC.2025.3549288',
    sourceUrl: 'https://ieeexplore.ieee.org/document/10918825',
    repositoryUrl: null,
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
  {
    id: 'paper-04',
    number: '04',
    title: 'How to Discretize Continuous State-Action Spaces in Q-Learning: A Symbolic Control Approach',
    slug: 'discretizing-continuous-state-action-spaces',
    fidelity: 'independent-implementation',
    authors: 'Sadek Belamfedel Alaoui, Adnane Saoud',
    year: '2024',
    publication: '2024 IEEE 63rd Conference on Decision and Control (CDC), pp. 6734–6739',
    doi: null,
    sourceUrl: 'https://arxiv.org/abs/2406.01548',
    repositoryUrl: 'https://github.com/khourdouch-amine/symbolic-q-learning-reproduction',
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
  {
    id: 'paper-05',
    number: '05',
    title: 'Safety Verification of Neural-Network-Based Controllers: A Set Invariance Approach',
    slug: 'safety-verification-neural-network-controllers',
    fidelity: 'not-started',
    authors: 'Louis Jouret, Adnane Saoud, Sorin Olaru',
    year: '2023',
    publication: 'IEEE Control Systems Letters',
    doi: '10.1109/LCSYS.2023.3342088',
    sourceUrl: 'https://arxiv.org/abs/2312.11352',
    repositoryUrl: null,
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
  {
    id: 'paper-06',
    number: '06',
    title: 'Symbolic Control: Unveiling Free Robustness Margins',
    slug: 'symbolic-control-free-robustness-margins',
    fidelity: 'not-started',
    authors: 'Youssef Ait Si, Antoine Girard, Adnane Saoud',
    year: '2025',
    publication: 'European Journal of Control, Article 101296',
    doi: '10.1016/j.ejcon.2025.101296',
    sourceUrl: 'https://arxiv.org/abs/2507.12339',
    repositoryUrl: null,
    equationsPdf: null,
    simulationPdf: null,
    implementationPdf: null,
  },
]
