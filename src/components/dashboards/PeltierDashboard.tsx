import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  Download,
  Fan,
  FlaskConical,
  Sun,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts'
import { useLanguage } from '../../context/useLanguage'
import './PeltierDashboard.css'

const freeData = [
  { voltage: '3 V', cold: 19.0, hot: 33.0, delta: 13.9, current: 0.83, minimum: 16.3, duration: 30 },
  { voltage: '6 V', cold: 27.3, hot: 54.1, delta: 26.8, current: 1.48, minimum: 16.5, duration: 28 },
  { voltage: '9 V', cold: 39.6, hot: 76.5, delta: 36.9, current: 1.98, minimum: 19.6, duration: 28 },
  { voltage: '12 V', cold: 50.1, hot: 99.0, delta: 48.9, current: 2.42, minimum: 20.0, duration: 14 },
]

const radiatorData = [
  { voltage: '3 V', cold: 13.1, hot: 26.4, delta: 13.3, current: 0.96, minimum: 13.1, duration: 30 },
  { voltage: '6 V', cold: 13.7, hot: 35.4, delta: 21.7, current: 1.77, minimum: 9.8, duration: 50 },
  { voltage: '9 V', cold: 20.7, hot: 48.7, delta: 28.0, current: 2.54, minimum: 14.0, duration: 50 },
  { voltage: '12 V', cold: 32.8, hot: 61.2, delta: 28.4, current: 3.03, minimum: 13.9, duration: 50 },
]

const comparisonData = freeData.map((item, index) => ({
  voltage: item.voltage,
  free: item.cold,
  radiator: radiatorData[index].cold,
}))

const deltaData = freeData.map((item, index) => ({
  voltage: item.voltage,
  free: item.delta,
  radiator: radiatorData[index].delta,
}))

const ventilationData = [
  { configuration: 'Extraction P', cold: 30, hot: 63 },
  { configuration: 'Soufflage N', cold: 10, hot: 36.6 },
  { configuration: 'Soufflage N · 10 cm', cold: 10, hot: 36.6 },
]

const experiments = [
  {
    number: '01',
    title: 'Free operation',
    titleFr: 'Fonctionnement libre',
    subtitle: 'Baseline characterization',
    subtitleFr: 'Caractérisation initiale',
    description:
      'The Peltier module is tested without a heat sink. The hot side continues to heat up, while the cold side eventually rises above ambient temperature.',
    descriptionFr:
      'Le module Peltier fonctionne sans dissipateur. La face chaude continue de s’échauffer, tandis que la face froide finit par dépasser la température ambiante.',
    finding: '99 °C',
    findingLabel: 'Hot-side temperature at 12 V',
    findingLabelFr: 'Température chaude à 12 V',
    image: '/projects/peltier/images/experimental-setup-01.png',
  },
  {
    number: '02',
    title: 'Hot-side heat sink',
    titleFr: 'Radiateur sur la face chaude',
    subtitle: 'Passive heat dissipation',
    subtitleFr: 'Dissipation thermique passive',
    description:
      'A finned radiator is mounted on the hot side. Both temperatures are reduced, but the cold side still exceeds ambient temperature at 6, 9 and 12 V at the end of the tests.',
    descriptionFr:
      'Un radiateur à ailettes est installé sur la face chaude. Les deux températures diminuent, mais la face froide dépasse encore la température ambiante à 6, 9 et 12 V en fin de mesure.',
    finding: '28.4 °C',
    findingLabel: 'Final temperature difference at 12 V',
    findingLabelFr: 'Écart thermique final à 12 V',
    image: '/projects/peltier/images/experimental-setup-02.png',
  },
  {
    number: '03',
    title: 'Fan orientation',
    titleFr: 'Orientation du ventilateur',
    subtitle: 'Forced convection optimization',
    subtitleFr: 'Optimisation de la convection forcée',
    description:
      'Blowing ambient air onto the radiator performs substantially better than extracting hot air. Moving the fan 10 cm away produces practically identical reported results.',
    descriptionFr:
      'Le soufflage d’air ambiant sur le radiateur est nettement plus efficace que l’extraction d’air chaud. Éloigner le ventilateur de 10 cm donne des résultats rapportés pratiquement identiques.',
    finding: '10 °C',
    findingLabel: 'Reported cold-side stabilized temperature',
    findingLabelFr: 'Température froide stabilisée rapportée',
    image: '/projects/peltier/images/experimental-setup-03.png',
  },
  {
    number: '04',
    title: 'Extreme ambient heat',
    titleFr: 'Chaleur ambiante extrême',
    subtitle: 'Simulated summer conditions',
    subtitleFr: 'Simulation de conditions estivales',
    description:
      'A 1000 W projector simulates an ambient thermal condition of approximately 45 °C. The cold side reaches about 17 °C and the hot side stabilizes around 46.3 °C.',
    descriptionFr:
      'Un projecteur de 1000 W simule une condition thermique ambiante d’environ 45 °C. La face froide atteint environ 17 °C et la face chaude se stabilise autour de 46,3 °C.',
    finding: '45 °C',
    findingLabel: 'Simulated ambient temperature',
    findingLabelFr: 'Température ambiante simulée',
  },
]

function PeltierDashboard() {
  const { language } = useLanguage()
  const isFr = language === 'FR'
  const [activeExperiment, setActiveExperiment] = useState(0)
  const [comparisonMode, setComparisonMode] = useState<'cold' | 'hot'>('cold')

  const t = {
    back: isFr ? 'Retour au portfolio' : 'Back to portfolio',
    eyebrow: isFr ? 'ÉTUDE EXPÉRIMENTALE · 2023–2024' : 'EXPERIMENTAL STUDY · 2023–2024',
    title: isFr ? 'Pompe à chaleur Peltier' : 'Peltier Heat Pump',
    subtitle: isFr
      ? 'Caractérisation thermique, dissipation et optimisation expérimentale d’un module thermoélectrique.'
      : 'Thermal characterization, heat dissipation and experimental optimization of a thermoelectric module.',
    explore: isFr ? 'Explorer les expériences' : 'Explore experiments',
    report: isFr ? 'Consulter le rapport PFE' : 'Open experimental report',
    overview: isFr ? 'Vue d’ensemble' : 'Overview',
    overviewText: isFr
      ? 'L’objectif est d’évaluer la capacité d’un module Peltier à produire et maintenir un refroidissement utile, puis d’étudier l’influence du dissipateur, du ventilateur et de la chaleur ambiante.'
      : 'The objective is to evaluate a Peltier module’s ability to produce and maintain useful cooling, then investigate the effects of the heat sink, fan and ambient heat.',
    experiments: isFr ? 'Protocole expérimental' : 'Experimental protocol',
    experimentsText: isFr
      ? 'Quatre configurations successives permettent d’identifier les limites du fonctionnement libre et les améliorations apportées par la dissipation thermique.'
      : 'Four successive configurations identify the limits of free operation and the improvements provided by thermal dissipation.',
    results: isFr ? 'Résultats quantitatifs' : 'Quantitative results',
    resultsText: isFr
      ? 'Les tableaux ci-dessous reprennent les valeurs finales mesurées dans le rapport original.'
      : 'The tables below reproduce the final measured values from the original report.',
    free: isFr ? 'Sans radiateur' : 'Without heat sink',
    radiator: isFr ? 'Avec radiateur' : 'With heat sink',
    cold: isFr ? 'Face froide' : 'Cold side',
    hot: isFr ? 'Face chaude' : 'Hot side',
    delta: isFr ? 'Gradient thermique ΔT' : 'Temperature difference ΔT',
    current: isFr ? 'Courant moyen' : 'Mean current',
    minimum: isFr ? 'Température froide minimale' : 'Minimum cold-side temperature',
    duration: isFr ? 'Durée' : 'Duration',
    voltage: isFr ? 'Tension' : 'Voltage',
    compare: isFr ? 'Comparaison des températures finales' : 'Final temperature comparison',
    choose: isFr ? 'Grandeur à comparer' : 'Select quantity',
    coldComparison: isFr ? 'Face froide' : 'Cold side',
    hotComparison: isFr ? 'Face chaude' : 'Hot side',
    ventilation: isFr ? 'Comparaison des configurations de ventilation' : 'Fan configuration comparison',
    ventilationNote: isFr
      ? 'Valeurs approximatives rapportées dans le texte du PFE, à 12 V. Elles ne représentent pas une série temporelle numérisée.'
      : 'Approximate values reported in the PFE text at 12 V. They are not digitized time-series data.',
    extreme: isFr ? 'Essai en chaleur extrême' : 'Extreme heat test',
    extremeText: isFr
      ? 'Le projecteur de 1000 W est placé à 40 cm. Le radiateur est porté à environ 45 °C avant la mise en marche simultanée du module Peltier et du ventilateur. La face froide est protégée par une enceinte à cinq parois en polystyrène.'
      : 'The 1000 W projector is placed 40 cm away. The heat sink is brought to approximately 45 °C before the Peltier module and fan are switched on. The cold side is protected by a five-wall polystyrene enclosure.',
    conclusion: isFr ? 'Bilan expérimental' : 'Experimental findings',
    conclusionText: isFr
      ? 'Le résultat le plus déterminant est l’orientation du ventilateur : souffler l’air ambiant sur le radiateur permet de maintenir la face froide autour de 10 °C dans les conditions de l’expérience 3. Le système reste également fonctionnel lors de l’essai à 45 °C ambiants simulés.'
      : 'The most decisive result is fan orientation: blowing ambient air onto the heat sink keeps the cold side around 10 °C under experiment 3 conditions. The system also remains operational in the simulated 45 °C ambient test.',
    gallery: isFr ? 'Photographies expérimentales' : 'Experimental photographs',
    reportTitle: isFr ? 'Rapport de projet de fin d’études' : 'Final-year project report',
    reportText: isFr
      ? 'Rapport original contenant le protocole, les montages, les figures expérimentales et l’analyse complète.'
      : 'Original report containing the protocol, experimental setups, figures and full analysis.',
    download: isFr ? 'Ouvrir / télécharger le rapport PDF' : 'Open / download PDF report',
    note: isFr
      ? 'Les valeurs des tableaux sont reproduites depuis le rapport. Les valeurs des expériences 3 et 4 sont des estimations textuelles indiquées comme telles. Aucune série temporelle synthétique n’est présentée comme une mesure.'
      : 'Tabulated values are reproduced from the report. Experiment 3 and 4 values are textual estimates and are labelled accordingly. No synthetic time series is presented as measured data.',
    year: '2023–2024',
  }

  const active = experiments[activeExperiment]
  const activeTitle = isFr ? active.titleFr : active.title
  const activeDescription = isFr ? active.descriptionFr : active.description
  const activeFindingLabel = isFr ? active.findingLabelFr : active.findingLabel

  return (
    <main className="peltier-dashboard">
      <header className="peltier-topbar">
        <Link to="/" className="peltier-back">
          <ArrowLeft size={16} />
          {t.back}
        </Link>
        <span className="peltier-topbar-label">ENGINEERING RESEARCH / 05</span>
        <span className="peltier-year">{t.year}</span>
      </header>

      <section className="peltier-hero">
        <div className="peltier-hero-grid">
          <motion.div
            className="peltier-hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="peltier-eyebrow"><span />{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p className="peltier-hero-subtitle">{t.subtitle}</p>
            <div className="peltier-hero-actions">
              <a href="#experiments" className="peltier-button peltier-button-primary">
                {t.explore}<ArrowDown size={16} />
              </a>
              <a
                href="/projects/peltier/documents/rapport-pfe-peltier.pdf"
                target="_blank"
                rel="noreferrer"
                className="peltier-button peltier-button-ghost"
              >
                <Download size={16} />{t.report}
              </a>
            </div>
            <div className="peltier-hero-meta">
              <span>CEAA · {t.year}</span>
              <span>{isFr ? 'Thermoélectricité' : 'Thermoelectricity'}</span>
              <span>{isFr ? 'Étude expérimentale' : 'Experimental study'}</span>
            </div>
          </motion.div>

          <motion.div
            className="peltier-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="peltier-orbit peltier-orbit-one" />
            <div className="peltier-orbit peltier-orbit-two" />
            <div className="peltier-module">
              <div className="peltier-module-hot"><span>HOT</span><Thermometer /></div>
              <div className="peltier-module-core"><Zap size={34} /></div>
              <div className="peltier-module-cold"><span>COLD</span><Thermometer /></div>
            </div>
            <div className="peltier-visual-caption">
              <span>ΔT = Tc − Tf</span>
              <small>{isFr ? 'Transfert thermoélectrique' : 'Thermoelectric heat transfer'}</small>
            </div>
          </motion.div>
        </div>
        <div className="peltier-hero-bottom">
          <span>01 / 04</span>
          <span>{isFr ? 'CARACTÉRISATION THERMIQUE' : 'THERMAL CHARACTERIZATION'}</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="peltier-section peltier-overview">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">01 — {t.overview}</span>
          <h2>{isFr ? 'Comprendre le système.' : 'Understanding the system.'}</h2>
          <p>{t.overviewText}</p>
        </div>
        <div className="peltier-overview-grid">
          <motion.article className="peltier-info-card" whileHover={{ y: -5 }}>
            <Thermometer />
            <span className="peltier-card-kicker">01 / THERMAL</span>
            <h3>{isFr ? 'Deux faces thermiques' : 'Two thermal sides'}</h3>
            <p>{isFr ? 'Une face absorbe la chaleur, l’autre la rejette. Les températures Tf et Tc décrivent leur évolution.' : 'One side absorbs heat while the other rejects it. Temperatures Tf and Tc describe their evolution.'}</p>
          </motion.article>
          <motion.article className="peltier-info-card" whileHover={{ y: -5 }}>
            <Zap />
            <span className="peltier-card-kicker">02 / ELECTRICAL</span>
            <h3>{isFr ? 'Alimentation continue' : 'DC electrical input'}</h3>
            <p>{isFr ? 'Les essais sont conduits à 3, 6, 9 et 12 V, avec mesure du courant moyen traversant le module.' : 'Tests are conducted at 3, 6, 9 and 12 V, with mean current measured through the module.'}</p>
          </motion.article>
          <motion.article className="peltier-info-card" whileHover={{ y: -5 }}>
            <Wind />
            <span className="peltier-card-kicker">03 / DISSIPATION</span>
            <h3>{isFr ? 'Gestion de la chaleur' : 'Heat management'}</h3>
            <p>{isFr ? 'Radiateur et ventilation limitent l’échauffement de la face chaude et la conduction thermique vers la face froide.' : 'The heat sink and fan limit hot-side heating and thermal conduction towards the cold side.'}</p>
          </motion.article>
        </div>
        <div className="peltier-equation">
          <span>{isFr ? 'Gradient thermique mesuré' : 'Measured temperature difference'}</span>
          <strong>ΔT = T<sub>c</sub> − T<sub>f</sub></strong>
          <small>{isFr ? 'Température chaude moins température froide' : 'Hot-side temperature minus cold-side temperature'}</small>
        </div>
      </section>

      <section className="peltier-section peltier-experiments" id="experiments">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">02 — {t.experiments}</span>
          <h2>{isFr ? 'Quatre étapes expérimentales.' : 'Four experimental stages.'}</h2>
          <p>{t.experimentsText}</p>
        </div>
        <div className="peltier-experiment-layout">
          <div className="peltier-experiment-tabs">
            {experiments.map((experiment, index) => (
              <button
                type="button"
                key={experiment.number}
                className={activeExperiment === index ? 'active' : ''}
                onClick={() => setActiveExperiment(index)}
              >
                <span>{experiment.number}</span>
                <span>{isFr ? experiment.titleFr : experiment.title}</span>
                <span className="peltier-tab-arrow">↗</span>
              </button>
            ))}
          </div>
          <motion.article
            className={`peltier-experiment-detail${active.image ? "" : " peltier-experiment-detail--no-image"}`}
            key={activeExperiment}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {active.image && (
              <div className="peltier-experiment-image">
                <img src={active.image} alt={activeTitle} />
                <span>EXPERIMENT {active.number}</span>
              </div>
            )}
            <div className="peltier-experiment-copy">
              <span className="peltier-card-kicker">{isFr ? active.subtitleFr : active.subtitle}</span>
              <h3>{activeTitle}</h3>
              <p>{activeDescription}</p>
              <div className="peltier-finding">
                <strong>{active.finding}</strong>
                <span>{activeFindingLabel}</span>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="peltier-section peltier-data-section">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">03 — {t.results}</span>
          <h2>{isFr ? 'Les mesures, sans approximation.' : 'Measurements, without fabrication.'}</h2>
          <p>{t.resultsText}</p>
        </div>

        <div className="peltier-chart-grid">
          <article className="peltier-chart-card peltier-chart-wide">
            <div className="peltier-chart-heading">
              <div>
                <span className="peltier-card-kicker">TABLE 1 / TABLE 2</span>
                <h3>{t.compare}</h3>
              </div>
              <div className="peltier-chart-toggle">
                <button className={comparisonMode === 'cold' ? 'active' : ''} onClick={() => setComparisonMode('cold')} type="button">{t.coldComparison}</button>
                <button className={comparisonMode === 'hot' ? 'active' : ''} onClick={() => setComparisonMode('hot')} type="button">{t.hotComparison}</button>
              </div>
            </div>
            <div className="peltier-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 5" stroke="#26394b" vertical={false} />
                  <XAxis dataKey="voltage" stroke="#8193a5" tickLine={false} axisLine={false} />
                  <YAxis stroke="#8193a5" tickLine={false} axisLine={false} unit="°C" />
                  <Tooltip contentStyle={{ background: '#102237', border: '1px solid #29445a', borderRadius: 10 }} />
                  <Legend />
                  <Bar dataKey="free" name={t.free} fill="#f29b62" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="radiator" name={t.radiator} fill="#43c6bd" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="peltier-chart-caption">{isFr ? `Comparaison de la température ${comparisonMode === 'cold' ? 'froide' : 'chaude'} finale pour chaque tension.` : `Comparison of final ${comparisonMode} temperature at each voltage.`}</p>
          </article>

          <article className="peltier-chart-card">
            <div className="peltier-chart-heading">
              <div>
                <span className="peltier-card-kicker">TABLE 1 / TABLE 2</span>
                <h3>{t.delta}</h3>
              </div>
            </div>
            <div className="peltier-chart peltier-chart-small">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={deltaData} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 5" stroke="#26394b" vertical={false} />
                  <XAxis dataKey="voltage" stroke="#8193a5" tickLine={false} axisLine={false} />
                  <YAxis stroke="#8193a5" tickLine={false} axisLine={false} unit="°C" />
                  <Tooltip contentStyle={{ background: '#102237', border: '1px solid #29445a', borderRadius: 10 }} />
                  <Legend />
                  <Line type="monotone" dataKey="free" name={t.free} stroke="#f29b62" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="radiator" name={t.radiator} stroke="#43c6bd" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="peltier-chart-caption">{isFr ? 'Gradient thermique final reporté dans les tableaux.' : 'Final temperature difference reported in the tables.'}</p>
          </article>

          <article className="peltier-chart-card">
            <div className="peltier-chart-heading">
              <div>
                <span className="peltier-card-kicker">TABLE 1 / TABLE 2</span>
                <h3>{t.current}</h3>
              </div>
            </div>
            <div className="peltier-chart peltier-chart-small">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={freeData.map((item, index) => ({ voltage: item.voltage, free: item.current, radiator: radiatorData[index].current }))} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 5" stroke="#26394b" vertical={false} />
                  <XAxis dataKey="voltage" stroke="#8193a5" tickLine={false} axisLine={false} />
                  <YAxis stroke="#8193a5" tickLine={false} axisLine={false} unit=" A" />
                  <Tooltip contentStyle={{ background: '#102237', border: '1px solid #29445a', borderRadius: 10 }} />
                  <Legend />
                  <Line type="monotone" dataKey="free" name={t.free} stroke="#f29b62" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="radiator" name={t.radiator} stroke="#43c6bd" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="peltier-chart-caption">{isFr ? 'Courants moyens indiqués dans les tableaux 1 et 2.' : 'Mean currents listed in Tables 1 and 2.'}</p>
          </article>
        </div>

        <div className="peltier-table-wrap">
          <div className="peltier-table-title">
            <h3>{isFr ? 'Tableaux expérimentaux' : 'Experimental tables'}</h3>
            <span>{isFr ? 'Valeurs finales du rapport' : 'Final values from the report'}</span>
          </div>
          <div className="peltier-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>{t.voltage}</th><th>{t.current}</th><th>{t.minimum}</th>
                  <th>{t.cold}</th><th>{t.hot}</th><th>ΔT</th><th>{t.duration}</th>
                </tr>
              </thead>
              <tbody>
                {freeData.map((item) => (
                  <tr key={item.voltage}>
                    <td>{item.voltage}</td><td>{item.current.toFixed(2)} A</td>
                    <td>{item.minimum.toFixed(1)} °C</td><td>{item.cold.toFixed(1)} °C</td>
                    <td>{item.hot.toFixed(1)} °C</td><td>{item.delta.toFixed(1)} °C</td>
                    <td>{item.duration} min</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="peltier-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>{t.voltage}</th><th>{t.current}</th><th>{t.minimum}</th>
                  <th>{t.cold}</th><th>{t.hot}</th><th>ΔT</th><th>{t.duration}</th>
                </tr>
              </thead>
              <tbody>
                {radiatorData.map((item) => (
                  <tr key={item.voltage}>
                    <td>{item.voltage}</td><td>{item.current.toFixed(2)} A</td>
                    <td>{item.minimum.toFixed(1)} °C</td><td>{item.cold.toFixed(1)} °C</td>
                    <td>{item.hot.toFixed(1)} °C</td><td>{item.delta.toFixed(1)} °C</td>
                    <td>{item.duration} min</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="peltier-section peltier-ventilation">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">04 — {t.ventilation}</span>
          <h2>{isFr ? 'Le sens du flux change tout.' : 'Airflow direction changes everything.'}</h2>
          <p>{isFr ? 'Les essais à 12 V montrent l’intérêt du soufflage d’air ambiant directement sur le radiateur.' : 'Tests at 12 V show the benefit of blowing ambient air directly onto the heat sink.'}</p>
        </div>
        <div className="peltier-ventilation-grid">
          {ventilationData.map((item, index) => (
            <motion.article className="peltier-vent-card" key={item.configuration} whileHover={{ y: -5 }}>
              <div className="peltier-vent-icon">{index === 0 ? <Fan /> : <Wind />}</div>
              <span className="peltier-card-kicker">CONFIGURATION 0{index + 1}</span>
              <h3>{item.configuration}</h3>
              <div className="peltier-vent-values">
                <div><strong>{item.cold}°C</strong><span>{t.cold}</span></div>
                <div><strong>{item.hot}°C</strong><span>{t.hot}</span></div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="peltier-data-note">{t.ventilationNote}</p>
      </section>

      <section className="peltier-extreme">
        <div className="peltier-extreme-icon"><Sun size={30} /></div>
        <div className="peltier-extreme-copy">
          <span className="peltier-section-index">05 — {t.extreme}</span>
          <h2>{isFr ? 'Un environnement simulé à 45 °C.' : 'A simulated 45 °C environment.'}</h2>
          <p>{t.extremeText}</p>
        </div>
        <div className="peltier-extreme-stats">
          <div><strong>1000 W</strong><span>{isFr ? 'Projecteur' : 'Projector'}</span></div>
          <div><strong>17 °C</strong><span>{isFr ? 'Minimum côté froid' : 'Cold-side minimum'}</span></div>
          <div><strong>46.3 °C</strong><span>{isFr ? 'Stabilisation côté chaud' : 'Hot-side stabilization'}</span></div>
          <div><strong>19.5 °C</strong><span>ΔT {isFr ? 'stabilisé' : 'stabilized'}</span></div>
        </div>
      </section>

      <section className="peltier-section peltier-gallery">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">06 — {t.gallery}</span>
          <h2>{isFr ? 'Le dispositif expérimental.' : 'The experimental setup.'}</h2>
        </div>
        <div className="peltier-gallery-grid">
          <figure><img src="/projects/peltier/images/experimental-setup-01.png" alt="Peltier experimental setup 1" /><figcaption>{isFr ? 'Montage expérimental — configuration initiale' : 'Experimental setup — initial configuration'}</figcaption></figure>
          <figure><img src="/projects/peltier/images/experimental-setup-02.png" alt="Peltier experimental setup 2" /><figcaption>{isFr ? 'Photographie complémentaire du dispositif' : 'Additional photograph of the setup'}</figcaption></figure>
          <figure><img src="/projects/peltier/images/experimental-setup-03.png" alt="Peltier experimental setup 3" /><figcaption>{isFr ? 'Montage et instrumentation' : 'Setup and instrumentation'}</figcaption></figure>
        </div>
      </section>

      <section className="peltier-section peltier-conclusion">
        <div className="peltier-section-heading">
          <span className="peltier-section-index">07 — {t.conclusion}</span>
          <h2>{isFr ? 'De l’observation à l’optimisation.' : 'From observation to optimization.'}</h2>
          <p>{t.conclusionText}</p>
        </div>
        <div className="peltier-conclusion-points">
          <div><span>01</span><p>{isFr ? 'Le fonctionnement libre entraîne un échauffement excessif.' : 'Free operation leads to excessive heating.'}</p></div>
          <div><span>02</span><p>{isFr ? 'Le radiateur réduit les températures, mais reste insuffisant seul.' : 'The heat sink lowers temperatures but is insufficient alone.'}</p></div>
          <div><span>03</span><p>{isFr ? 'Le soufflage d’air frais est la configuration de ventilation la plus efficace.' : 'Blowing fresh air is the most effective fan configuration.'}</p></div>
          <div><span>04</span><p>{isFr ? 'Le montage reste opérationnel lors de l’essai à 45 °C simulés.' : 'The setup remains operational during the simulated 45 °C test.'}</p></div>
        </div>
      </section>

      <section className="peltier-report">
        <div className="peltier-report-icon"><FlaskConical size={30} /></div>
        <div className="peltier-report-copy">
          <span className="peltier-section-index">DOCUMENTATION / PDF</span>
          <h2>{t.reportTitle}</h2>
          <p>{t.reportText}</p>
        </div>
        <a
          href="/projects/peltier/documents/rapport-pfe-peltier.pdf"
          target="_blank"
          rel="noreferrer"
          className="peltier-button peltier-button-primary"
        >
          <Download size={17} />{t.download}
        </a>
      </section>

      <footer className="peltier-footer">
        <p>{t.note}</p>
        <div><span>PROJECT 05</span><span>2023–2024</span><span>CEAA · UNIVERSITÉ IBN TOFAÏL</span></div>
      </footer>
    </main>
  )
}

export default PeltierDashboard
