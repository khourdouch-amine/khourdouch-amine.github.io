import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2,
  Cpu, FlaskConical, Gauge, Layers3, Thermometer, AlertTriangle,
  Cog, Fan, FileText, Factory, RotateCcw,
} from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import PlasticRecycling3DScene from './PlasticRecycling3DScene'
import './PlasticRecyclingDashboard.css'

const phases = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Theoretical approach',
    titleFr: 'Démarche théorique',
    tag: 'FOUNDATIONS',
    tagFr: 'FONDEMENTS',
    description: 'Study of the plastic recycling process and the requirements for transforming recovered material into filament suitable for 3D printing.',
    descriptionFr: 'Étude du procédé de recyclage plastique et des exigences nécessaires à la transformation de matière récupérée en filament destiné à l’impression 3D.',
    points: ['Plastic preparation and size reduction', 'Thermal softening and extrusion principle', 'Cooling, filament continuity and winding'],
    pointsFr: ['Préparation et réduction de taille du plastique', 'Principe de ramollissement thermique et d’extrusion', 'Refroidissement, continuité du filament et bobinage'],
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Mechanical design',
    titleFr: 'Conception mécanique',
    tag: 'SYSTEM ARCHITECTURE',
    tagFr: 'ARCHITECTURE DU SYSTÈME',
    description: 'The machine architecture combines material preparation, a heated extrusion chamber, a cooling stage and a winding mechanism.',
    descriptionFr: 'L’architecture de la machine associe la préparation de la matière, une chambre d’extrusion chauffée, une étape de refroidissement et un mécanisme de bobinage.',
    points: ['Mechanical parts and assembly study', 'CATIA modelling and system integration', 'Thermal behaviour study reported in the project'],
    pointsFr: ['Étude des pièces mécaniques et de l’assemblage', 'Modélisation CATIA et intégration du système', 'Étude du comportement thermique présentée dans le projet'],
  },
  {
    number: '03',
    icon: Factory,
    title: 'System realization',
    titleFr: 'Réalisation du système',
    tag: 'MECHANICAL IMPLEMENTATION',
    tagFr: 'RÉALISATION MÉCANIQUE',
    description: 'The realization brings together the mechanical subsystems required to prepare, heat, extrude, cool and wind the recycled material.',
    descriptionFr: 'La réalisation regroupe les sous-systèmes mécaniques nécessaires à la préparation, au chauffage, à l’extrusion, au refroidissement et au bobinage de la matière recyclée.',
    points: ['Shredding and material preparation', 'Extrusion chamber and heating assembly', 'Cooling and winding mechanisms'],
    pointsFr: ['Broyage et préparation de la matière', 'Chambre d’extrusion et ensemble chauffant', 'Mécanismes de refroidissement et de bobinage'],
  },
  {
    number: '04',
    icon: Cpu,
    title: 'Embedded electronics',
    titleFr: 'Électronique embarquée',
    tag: 'CONTROL ARCHITECTURE',
    tagFr: 'ARCHITECTURE DE COMMANDE',
    description: 'An Arduino-based control arrangement connects temperature sensing, heating control and motor actuation.',
    descriptionFr: 'Une architecture de commande basée sur Arduino relie la mesure de température, le pilotage du chauffage et l’actionnement des moteurs.',
    points: ['Arduino Uno and MAX6675 temperature interface', 'K-type thermocouple and solid-state relay', 'L298N, A4988 and motor control'],
    pointsFr: ['Arduino Uno et interface de température MAX6675', 'Thermocouple type K et relais statique SSR', 'L298N, A4988 et commande des moteurs'],
  },
  {
    number: '05',
    icon: FlaskConical,
    title: 'Experimental campaign',
    titleFr: 'Campagne expérimentale',
    tag: 'COMPONENT TESTS',
    tagFr: 'ESSAIS DES COMPOSANTS',
    description: 'The report documents individual tests of the fan, stepper motor and heating cartridge before the integrated machine trials.',
    descriptionFr: 'Le rapport documente les essais individuels du ventilateur, du moteur pas à pas et de la cartouche chauffante avant les essais de la machine intégrée.',
    points: ['Figure 31 — Fan test', 'Figure 32 — Stepper motor test', 'Figure 33 — Heating cartridge test'],
    pointsFr: ['Figure 31 — Essai du ventilateur', 'Figure 32 — Essai du moteur pas à pas', 'Figure 33 — Essai de la cartouche chauffante'],
  },
  {
    number: '06',
    icon: Gauge,
    title: 'Results and analysis',
    titleFr: 'Résultats et analyse',
    tag: 'MEASUREMENTS',
    tagFr: 'MESURES',
    description: 'The experimental study reports a maximum heating-cartridge temperature of 216°C, reached during a 25-minute stable operating period.',
    descriptionFr: 'L’étude expérimentale rapporte une température maximale de 216 °C pour la cartouche chauffante, atteinte pendant une période de fonctionnement stable de 25 minutes.',
    points: ['216°C maximum measured cartridge temperature', 'Temperature evolution and voltage-dependent speed tests', 'Filament quality and winding observations'],
    pointsFr: ['216 °C : température maximale mesurée de la cartouche', 'Évolution thermique et essais de vitesse selon la tension', 'Observations sur la qualité du filament et le bobinage'],
  },
  {
    number: '07',
    icon: AlertTriangle,
    title: 'Limitations and perspectives',
    titleFr: 'Limites et perspectives',
    tag: 'CRITICAL ASSESSMENT',
    tagFr: 'ÉVALUATION CRITIQUE',
    description: 'The final test did not demonstrate stable filament production. The report identifies insufficient solidification and irregular extrusion as remaining issues.',
    descriptionFr: 'L’essai final n’a pas démontré une production stable du filament. Le rapport identifie une solidification insuffisante et une extrusion irrégulière comme problèmes persistants.',
    points: ['Filament insufficiently solidified at the outlet', 'Irregular extrusion from the DC motor system', 'Further thermal, flow-rate and diameter characterization required'],
    pointsFr: ['Solidification insuffisante du filament à la sortie', 'Extrusion irrégulière liée au système à moteur continu', 'Caractérisation thermique, du débit et du diamètre à approfondir'],
  },
]

const experiments = [
  {
    src: '/projects/recycling/experiments/experiment-01.png',
    figure: 'PHOTO 01',
    page: 'Original photograph',
    pageFr: 'Photographie originale',
    title: 'Experimental photograph 01',
    titleFr: 'Photographie expérimentale 01',
  },
  {
    src: '/projects/recycling/experiments/experiment-02.png',
    figure: 'PHOTO 02',
    page: 'Original photograph',
    pageFr: 'Photographie originale',
    title: 'Experimental photograph 02',
    titleFr: 'Photographie expérimentale 02',
  },
  {
    src: '/projects/recycling/experiments/experiment-03.png',
    figure: 'PHOTO 03',
    page: 'Original photograph',
    pageFr: 'Photographie originale',
    title: 'Experimental photograph 03',
    titleFr: 'Photographie expérimentale 03',
  },
]

function PlasticRecyclingDashboard() {
  const { language } = useLanguage()
  const isFr = language === 'FR'
  const [activePhase, setActivePhase] = useState(0)
  const [activeExperiment, setActiveExperiment] = useState(0)
  const phase = phases[activePhase]
  const PhaseIcon = phase.icon

  return (
    <main className="recycling-dashboard">
      <header className="recycling-topbar">
        <Link className="recycling-brand" to="/">
          <span className="recycling-brand-mark">KA<span>.</span></span>
          <span>ENGINEERING RESEARCH</span>
        </Link>
        <Link className="recycling-back" to="/">
          <ArrowLeft size={16} />
          {isFr ? 'Retour au portfolio' : 'Back to portfolio'}
        </Link>
      </header>

      <section className="recycling-hero">
        <div className="recycling-hero-grid" />
        <motion.div
          className="recycling-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="recycling-eyebrow">
            <span>ENGINEERING PROJECT / 2024–2025</span>
            <span>{isFr ? 'PROTOTYPE MÉCATRONIQUE' : 'MECHATRONIC PROTOTYPE'}</span>
          </div>
          <h1>
            {isFr
              ? <>Plastic recycling<span> &</span><br />filament production</>
              : <>Plastic recycling<span> &</span><br />filament production</>}
          </h1>
          <p className="recycling-hero-subtitle">
            {isFr
              ? 'Conception mécanique · Électronique embarquée · Transformation des matériaux'
              : 'Mechanical design · Embedded electronics · Material processing'}
          </p>
          <p className="recycling-hero-description">
            {isFr
              ? 'Parcours technique interactif retraçant la démarche théorique, la conception, la réalisation et les essais expérimentaux d’une machine de recyclage plastique pour filament d’impression 3D.'
              : 'An interactive technical journey through the theoretical approach, design, realization and experimental testing of a plastic recycling machine for 3D-printing filament.'}
          </p>
          <div className="recycling-hero-meta">
            <span><Cog size={15} /> {isFr ? 'Conception & réalisation' : 'Design & realization'}</span>
            <span><Thermometer size={15} /> {isFr ? 'Étude thermique' : 'Thermal study'}</span>
            <span><Cpu size={15} /> {isFr ? 'Commande embarquée' : 'Embedded control'}</span>
          </div>
        </motion.div>
        <div className="recycling-hero-index">
          <span>PROJECT FILE</span>
          <strong>06<span>/</span>26</strong>
          <small>MECHATRONICS</small>
        </div>
      </section>

      <section className="recycling-overview">
        <div>
          <span className="recycling-section-kicker">PROJECT JOURNEY / 07 PHASES</span>
          <h2>{isFr ? 'Du concept à l’essai final' : 'From concept to final testing'}</h2>
        </div>
        <p>
          {isFr
            ? 'Explorez les étapes du projet dans l’ordre de la démarche présentée dans le rapport PFE.'
            : 'Explore the project stages in the order of the approach documented in the final-year project report.'}
        </p>
      </section>

      <section className="recycling-timeline-section">
        <div className="recycling-timeline" role="tablist" aria-label={isFr ? 'Phases du projet' : 'Project phases'}>
          {phases.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                className={`recycling-phase-tab ${activePhase === index ? 'active' : ''}`}
                key={item.number}
                type="button"
                role="tab"
                aria-selected={activePhase === index}
                onClick={() => setActivePhase(index)}
              >
                <span className="recycling-phase-number">{item.number}</span>
                <Icon size={18} />
                <span className="recycling-phase-tab-title">{isFr ? item.titleFr : item.title}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            className="recycling-phase-detail"
            key={phase.number}
            role="tabpanel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <div className="recycling-phase-detail-head">
              <span>{phase.number} / 07 — {isFr ? phase.tagFr : phase.tag}</span>
              <PhaseIcon size={27} />
            </div>
            <h3>{isFr ? phase.titleFr : phase.title}</h3>
            <p>{isFr ? phase.descriptionFr : phase.description}</p>
            <ul>
              {(isFr ? phase.pointsFr : phase.points).map((point) => (
                <li key={point}><CheckCircle2 size={16} />{point}</li>
              ))}
            </ul>
            <div className="recycling-phase-controls">
              <button type="button" disabled={activePhase === 0} onClick={() => setActivePhase((v) => v - 1)}>
                <ArrowLeft size={15} /> {isFr ? 'Précédent' : 'Previous'}
              </button>
              <span>{String(activePhase + 1).padStart(2, '0')} / 07</span>
              <button type="button" disabled={activePhase === phases.length - 1} onClick={() => setActivePhase((v) => v + 1)}>
                {isFr ? 'Suivant' : 'Next'} <ArrowRight size={15} />
              </button>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      <section className="recycling-system-section">
        <div className="recycling-section-heading">
          <span>02 / SYSTEM OVERVIEW</span>
          <h2>{isFr ? 'Architecture de la machine' : 'Machine architecture'}</h2>
          <p>{isFr ? 'Une chaîne fonctionnelle allant de la préparation du plastique jusqu’au bobinage.' : 'A functional chain from plastic preparation to filament winding.'}</p>
        </div>
        <div className="recycling-system-flow">
          {[
            { icon: Layers3, name: isFr ? 'Broyeur' : 'Shredder', sub: isFr ? 'Préparation' : 'Preparation' },
            { icon: Thermometer, name: isFr ? 'Extrusion' : 'Extrusion', sub: isFr ? 'Chauffage' : 'Heating' },
            { icon: Fan, name: isFr ? 'Refroidissement' : 'Cooling', sub: isFr ? 'Solidification' : 'Solidification' },
            { icon: RotateCcw, name: isFr ? 'Bobinage' : 'Winding', sub: isFr ? 'Enroulement' : 'Spooling' },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <div className="recycling-system-node" key={item.name}>
                <span className="recycling-system-node-index">0{index + 1}</span>
                <Icon size={25} />
                <strong>{item.name}</strong>
                <small>{item.sub}</small>
              </div>
            )
          })}
        </div>
        <p className="recycling-illustration-note">
          {isFr
            ? 'Architecture fonctionnelle schématique — illustration explicative, non assimilable à une simulation ou à une reconstruction CAO validée.'
            : 'Schematic functional architecture — explanatory illustration, not a simulation or validated CAD reconstruction.'}
        </p>
      </section>

      <PlasticRecycling3DScene language={language} />

      <section className="recycling-experiments-section">
        <div className="recycling-section-heading">
          <span>03 / EXPERIMENTAL RECORD</span>
          <h2>{isFr ? 'Essais expérimentaux' : 'Experimental tests'}</h2>
          <p>{isFr ? 'Trois photographies issues du rapport original, présentées avec leurs références.' : 'Three photographs from the original report, presented with their references.'}</p>
        </div>
        <div className="recycling-experiment-gallery">
          <div className="recycling-experiment-main">
            <img
              src={experiments[activeExperiment].src}
              alt={isFr ? experiments[activeExperiment].titleFr : experiments[activeExperiment].title}
            />
            <div className="recycling-experiment-caption">
              <span>{experiments[activeExperiment].figure}</span>
              <div>
                <strong>{isFr ? experiments[activeExperiment].titleFr : experiments[activeExperiment].title}</strong>
                <small>{isFr ? experiments[activeExperiment].pageFr : experiments[activeExperiment].page}</small>
              </div>
            </div>
          </div>
          <div className="recycling-experiment-selectors">
            {experiments.map((item, index) => (
              <button
                type="button"
                key={item.figure}
                className={activeExperiment === index ? 'active' : ''}
                onClick={() => setActiveExperiment(index)}
                aria-label={isFr ? item.titleFr : item.title}
                aria-pressed={activeExperiment === index}
              >
                <img src={item.src} alt="" />
                <span>{item.figure}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="recycling-results-section">
        <div className="recycling-section-heading">
          <span>04 / EXPERIMENTAL FINDINGS</span>
          <h2>{isFr ? 'Résultats documentés' : 'Documented results'}</h2>
        </div>
        <div className="recycling-result-grid">
          <article>
            <Thermometer size={22} />
            <strong>216 <small>°C</small></strong>
            <span>{isFr ? 'Température maximale mesurée' : 'Maximum measured temperature'}</span>
            <p>{isFr ? 'Cartouche chauffante, fonctionnement stable pendant 25 minutes.' : 'Heating cartridge, stable operation for 25 minutes.'}</p>
          </article>
          <article>
            <Gauge size={22} />
            <strong>28 <small>min</small></strong>
            <span>{isFr ? 'Durée d’un montage expérimental' : 'Experimental setup duration'}</span>
            <p>{isFr ? 'Durée mentionnée dans les conditions expérimentales du rapport.' : 'Duration stated in the report experimental conditions.'}</p>
          </article>
          <article>
            <AlertTriangle size={22} />
            <strong>{isFr ? 'Irrégulière' : 'Irregular'}</strong>
            <span>{isFr ? 'Extrusion finale' : 'Final extrusion'}</span>
            <p>{isFr ? 'L’essai final rapporte une extrusion non régulière et une solidification insuffisante.' : 'The final test reports irregular extrusion and insufficient solidification.'}</p>
          </article>
        </div>
        <div className="recycling-limitations">
          <div><AlertTriangle size={20} /><strong>{isFr ? 'Limites constatées dans le rapport' : 'Limitations reported in the study'}</strong></div>
          <ul>
            <li>{isFr ? 'Le filament sortait sous forme liquide, sans solidification suffisante.' : 'The filament exited in liquid form, without sufficient solidification.'}</li>
            <li>{isFr ? 'La machine à courant continu n’assurait pas une extrusion régulière.' : 'The DC motor system did not ensure regular extrusion.'}</li>
          </ul>
        </div>
      </section>

      <section className="recycling-report-section">
        <div className="recycling-report-icon"><FileText size={28} /></div>
        <div>
          <span>PROJECT DOCUMENTATION / PFE REPORT</span>
          <h2>{isFr ? 'Rapport de projet' : 'Project report'}</h2>
          <p>{isFr ? 'Consulter le rapport original contenant la démarche, la conception, la réalisation et les résultats expérimentaux.' : 'Read the original report covering the approach, design, realization and experimental results.'}</p>
        </div>
        <a href="/projects/recycling/PFE-Recycling-Machine-Report.pdf" target="_blank" rel="noreferrer">
          {isFr ? 'Ouvrir le rapport PDF' : 'Open project report'} <ArrowUpRight size={17} />
        </a>
      </section>

      <footer className="recycling-footer">
        <span>ENGINEERING RESEARCH PORTFOLIO</span>
        <span>{isFr ? 'Étude de projet mécatronique · 2024–2025' : 'Mechatronics project study · 2024–2025'}</span>
      </footer>
    </main>
  )
}

export default PlasticRecyclingDashboard
