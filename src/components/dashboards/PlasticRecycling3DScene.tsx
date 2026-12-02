import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { Group } from 'three'
import './PlasticRecycling3DScene.css'

type Language = 'EN' | 'FR'
type SceneMode = 'architecture' | 'operation' | 'thermal'

function Shredder({ active }: { active: boolean }) {
  const rollers = useRef<Group>(null)

  useFrame((_, delta) => {
    if (active && rollers.current) {
      rollers.current.rotation.x += delta * 2.1
    }
  })

  return (
    <group position={[-3.05, 0, 0]}>
      {/* Hopper */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.22, 0.85, 4, 1, true]} />
        <meshStandardMaterial color="#73869A" metalness={0.65} roughness={0.38} side={2} />
      </mesh>
      <mesh position={[0, 2.28, 0]}>
        <boxGeometry args={[1.05, 0.09, 0.9]} />
        <meshStandardMaterial color="#AAB8C5" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Shredder housing */}
      <mesh position={[0, 0.67, 0]} castShadow>
        <boxGeometry args={[1.25, 0.82, 1.05]} />
        <meshStandardMaterial color="#354B61" metalness={0.72} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.67, 0.54]}>
        <boxGeometry args={[1.05, 0.59, 0.035]} />
        <meshStandardMaterial color="#172A3D" metalness={0.3} roughness={0.55} />
      </mesh>

      {/* Rotating cutting rollers */}
      <group ref={rollers} position={[0, 0.67, 0.59]}>
        {[-0.24, 0.24].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.19, 0.19, 0.66, 24]} />
              <meshStandardMaterial color="#A6B5C3" metalness={0.88} roughness={0.23} />
            </mesh>
            {Array.from({ length: 8 }, (_, i) => (
              <mesh
                key={i}
                position={[
                  Math.cos(i * Math.PI / 4) * 0.19,
                  Math.sin(i * Math.PI / 4) * 0.19,
                  0,
                ]}
                rotation={[0, 0, i * Math.PI / 4]}
              >
                <boxGeometry args={[0.12, 0.07, 0.57]} />
                <meshStandardMaterial color="#D3A66C" metalness={0.8} roughness={0.26} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Supporting frame */}
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, -0.02, 0]}>
          <boxGeometry args={[0.13, 0.55, 0.85]} />
          <meshStandardMaterial color="#536B80" metalness={0.65} />
        </mesh>
      ))}
    </group>
  )
}

function ExtrusionUnit({ mode, active }: { mode: SceneMode; active: boolean }) {
  const screw = useRef<Group>(null)
  const heated = mode === 'thermal'

  useFrame((_, delta) => {
    if (active && screw.current) {
      screw.current.rotation.x += delta * 2.8
    }
  })

  return (
    <group position={[-0.45, 0.65, 0]}>
      {/* Extrusion barrel */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.39, 0.39, 2.65, 40, 1, true]} />
        <meshStandardMaterial
          color={heated ? '#C36B43' : '#657D91'}
          metalness={0.82}
          roughness={0.28}
          side={2}
        />
      </mesh>

      {/* Internal screw and helical elements */}
      <group ref={screw}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.13, 0.13, 2.55, 24]} />
          <meshStandardMaterial color="#D1DCE5" metalness={0.92} roughness={0.2} />
        </mesh>
        {Array.from({ length: 17 }, (_, i) => (
          <mesh
            key={i}
            position={[-1.12 + i * 0.14, 0, 0]}
            rotation={[0, 0, i * 0.46]}
          >
            <torusGeometry args={[0.23, 0.035, 8, 20]} />
            <meshStandardMaterial color="#D5A15D" metalness={0.82} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Heating bands */}
      {[-0.8, -0.25, 0.3, 0.85].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.405, 0.075, 12, 40]} />
          <meshStandardMaterial
            color={heated ? '#FF754C' : '#D5A15D'}
            emissive={heated ? '#F04C23' : '#000000'}
            emissiveIntensity={heated ? 1.2 : 0}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Motor and coupling */}
      <mesh position={[-1.72, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.55, 32]} />
        <meshStandardMaterial color="#40586D" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[-1.43, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 0.16, 24]} />
        <meshStandardMaterial color="#D5A15D" metalness={0.9} />
      </mesh>

      {/* Nozzle */}
      <mesh position={[1.45, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.2, 0.45, 24]} />
        <meshStandardMaterial color="#D4DEE7" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Support frame */}
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, -0.57, 0]}>
          <boxGeometry args={[0.16, 0.45, 0.85]} />
          <meshStandardMaterial color="#50677C" metalness={0.65} />
        </mesh>
      ))}
    </group>
  )
}

function CoolingStation({ active }: { active: boolean }) {
  const fan = useRef<Group>(null)

  useFrame((_, delta) => {
    if (active && fan.current) {
      fan.current.rotation.x += delta * 4
    }
  })

  return (
    <group position={[2.05, 0.65, 0]}>
      {/* Cooling frame */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[0.85, 1.05, 0.85]} />
        <meshStandardMaterial color="#31495F" metalness={0.65} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.95, 0.09, 0.95]} />
        <meshStandardMaterial color="#9EAFBE" metalness={0.78} />
      </mesh>

      {/* Fan housing */}
      <group position={[0, -0.2, 0.49]}>
        <mesh>
          <torusGeometry args={[0.31, 0.055, 12, 36]} />
          <meshStandardMaterial color="#9EAFBE" metalness={0.8} />
        </mesh>
        <group ref={fan}>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh key={i} rotation={[0, 0, i * Math.PI * 2 / 7]}>
              <boxGeometry args={[0.09, 0.34, 0.045]} />
              <meshStandardMaterial color="#36B9C7" metalness={0.55} roughness={0.3} />
            </mesh>
          ))}
        </group>
        <mesh position={[0, 0, 0.04]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#D3A66C" metalness={0.85} />
        </mesh>
      </group>

      {/* Airflow indicators */}
      {[-0.27, 0, 0.27].map((x) => (
        <mesh key={x} position={[x, 0.5, 0.55]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#43D9E4" />
        </mesh>
      ))}
    </group>
  )
}

function WindingUnit({ active }: { active: boolean }) {
  const spool = useRef<Group>(null)

  useFrame((_, delta) => {
    if (active && spool.current) {
      spool.current.rotation.z += delta * 1.5
    }
  })

  return (
    <group position={[3.8, 1.15, 0]}>
      {/* Spool axle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.9, 24]} />
        <meshStandardMaterial color="#C5D0DA" metalness={0.9} />
      </mesh>

      <group ref={spool}>
        {[-0.37, 0.37].map((z) => (
          <mesh key={z} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.65, 0.65, 0.09, 40]} />
            <meshStandardMaterial color="#657D91" metalness={0.65} roughness={0.35} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.68, 32]} />
          <meshStandardMaterial color="#D0A06B" metalness={0.65} roughness={0.4} />
        </mesh>

        {/* Wound filament rings */}
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} position={[0, 0, -0.29 + i * 0.095]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42 + (i % 3) * 0.035, 0.025, 8, 48]} />
            <meshStandardMaterial color="#E2A65E" metalness={0.45} roughness={0.32} />
          </mesh>
        ))}
      </group>

      {/* Spool stand */}
      <mesh position={[0, -0.83, 0]}>
        <boxGeometry args={[0.2, 1.05, 0.85]} />
        <meshStandardMaterial color="#536B80" metalness={0.7} />
      </mesh>
      <mesh position={[0, -1.38, 0]}>
        <boxGeometry args={[0.9, 0.12, 1.05]} />
        <meshStandardMaterial color="#72879A" metalness={0.7} />
      </mesh>
    </group>
  )
}

function FilamentPath() {
  return (
    <mesh position={[0, 0.65, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 2.15, 12]} />
      <meshStandardMaterial
        color="#E7A65D"
        emissive="#A85B29"
        emissiveIntensity={0.25}
        metalness={0.35}
      />
    </mesh>
  )
}

function RecyclingMachineScene({ mode, animate }: { mode: SceneMode; animate: boolean }) {
  const thermal = mode === 'thermal'

  return (
    <>
      <color attach="background" args={['#081321']} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 7, 6]} intensity={2} />
      <pointLight position={[-3, 2, 2]} color="#20C9B8" intensity={12} />
      <pointLight
        position={[-0.5, 1, -1]}
        color={thermal ? '#FF6542' : '#D49B5D'}
        intensity={thermal ? 18 : 5}
      />

      <Shredder active={animate} />
      <ExtrusionUnit mode={mode} active={animate} />
      <CoolingStation active={animate} />
      <WindingUnit active={animate} />
      <FilamentPath />

      {/* Ground platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]} receiveShadow>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial color="#0B1928" roughness={0.92} />
      </mesh>

      <gridHelper args={[14, 28, '#244156', '#142B3D']} position={[0, -0.88, 0]} />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.075}
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  )
}

function PlasticRecycling3DScene({ language }: { language: Language }) {
  const [mode, setMode] = useState<SceneMode>('architecture')
  const [motionEnabled, setMotionEnabled] = useState(true)
  const isFr = language === 'FR'

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotionEnabled(!media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const labels = {
    title: isFr ? 'Exploration 3D de la machine' : '3D machine exploration',
    subtitle: isFr
      ? 'Modèle procédural illustratif · Chaîne de recyclage plastique'
      : 'Illustrative procedural model · Plastic recycling process',
    architecture: isFr ? 'Architecture' : 'Architecture',
    operation: isFr ? 'Fonctionnement' : 'Operation',
    thermal: isFr ? 'Thermique' : 'Thermal',
    hint: isFr
      ? 'Glisser pour tourner · Molette pour zoomer'
      : 'Drag to rotate · Scroll to zoom',
    note: isFr
      ? 'Modèle 3D procédural à vocation explicative. Les formes et dimensions sont schématiques et ne constituent pas une reconstruction CAO fidèle ou un jumeau numérique validé de la machine réalisée.'
      : 'Explanatory procedural 3D model. Shapes and dimensions are schematic and do not constitute a faithful CAD reconstruction or a validated digital twin of the realized machine.',
    badge: isFr ? 'SCÈNE INTERACTIVE' : 'INTERACTIVE SCENE',
  }

  return (
    <section className="plastic-3d-section">
      <div className="plastic-3d-heading">
        <div>
          <span>INTERACTIVE MECHATRONIC MODEL</span>
          <h2>{labels.title}</h2>
          <p>{labels.subtitle}</p>
        </div>
        <div className="plastic-3d-live">
          <i />
          {labels.badge}
        </div>
      </div>

      <div className="plastic-3d-frame">
        <Canvas
          frameloop={motionEnabled ? 'always' : 'demand'}
          dpr={[1, 1.35]}
          camera={{ position: [5.4, 4.1, 8.8], fov: 43 }}
          gl={{ antialias: true, alpha: false }}
        >
          <RecyclingMachineScene mode={mode} animate={motionEnabled && mode !== 'architecture'} />
        </Canvas>

        <div className="plastic-3d-controls">
          {([
            ['architecture', labels.architecture],
            ['operation', labels.operation],
            ['thermal', labels.thermal],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={mode === value ? 'active' : ''}
              onClick={() => setMode(value)}
              aria-pressed={mode === value}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="plastic-3d-hint">{labels.hint}</div>
        <div className="plastic-3d-legend">
          <span><i className="plastic-legend-metal" /> {isFr ? 'Structure mécanique' : 'Mechanical structure'}</span>
          <span><i className="plastic-legend-heat" /> {isFr ? 'Zone chauffante' : 'Heating zone'}</span>
          <span><i className="plastic-legend-filament" /> {isFr ? 'Filament' : 'Filament'}</span>
        </div>
      </div>

      <p className="plastic-3d-note">{labels.note}</p>
    </section>
  )
}

export default PlasticRecycling3DScene
