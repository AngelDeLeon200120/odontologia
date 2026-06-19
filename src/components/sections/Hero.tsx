import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Torus, MeshDistortMaterial, Float, Sphere } from '@react-three/drei'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Star, Clock } from 'lucide-react'
import * as THREE from 'three'

function ToothOrb() {
  const meshRef = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
    meshRef.current.rotation.y += 0.004
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.12
  })
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.4, 64, 64]}>
        <MeshDistortMaterial
          color="#0ea5e9"
          attach="material"
          distort={0.25}
          speed={1.5}
          roughness={0}
          metalness={0.15}
          transparent
          opacity={0.13}
        />
      </Sphere>
    </Float>
  )
}

function OrbitRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((state) => {
    ref.current.rotation.z = state.clock.elapsedTime * speed
    ref.current.rotation.x = Math.PI / 4 + Math.sin(state.clock.elapsedTime * 0.2) * 0.1
  })
  return (
    <Torus ref={ref} args={[radius, 0.015, 16, 100]}>
      <meshStandardMaterial color={color} transparent opacity={0.35} />
    </Torus>
  )
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#7dd3fc" />
      <pointLight position={[-3, 2, 2]} intensity={0.8} color="#0ea5e9" />
      <ToothOrb />
      <OrbitRing radius={2.2} speed={0.3} color="#0ea5e9" />
      <OrbitRing radius={2.8} speed={-0.18} color="#38bdf8" />
      <OrbitRing radius={1.7} speed={0.45} color="#7dd3fc" />
    </>
  )
}

const stats = [
  { icon: Shield, value: '15+', label: 'Años de experiencia' },
  { icon: Star, value: '4.9', label: 'Calificación promedio' },
  { icon: Clock, value: '24/7', label: 'Atención de emergencias' },
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 120])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  const scrollToCita = () => {
    document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToServicios = () => {
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-sky-50/40 to-blue-50/60"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* 3D Canvas — right side */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="absolute right-0 top-0 w-full lg:w-1/2 h-full pointer-events-none"
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene3D />
        </Canvas>
      </motion.div>

      {/* Large decorative blob */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-sky-200/30 to-blue-300/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 bottom-0 w-96 h-96 rounded-full bg-sky-100/40 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 lg:py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-wide uppercase mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            Clínica Dental Premium · Ciudad de Guatemala
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-slate-900 mb-6"
          >
            Tu sonrisa<br />
            <span className="gradient-text">perfecta</span><br />
            comienza aquí
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg text-slate-500 leading-relaxed mb-10 max-w-lg"
          >
            Tecnología dental de vanguardia, atención personalizada y resultados
            que transforman vidas. Más de 15 años cuidando las sonrisas más
            importantes de Guatemala.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <Button size="lg" onClick={scrollToCita}>
              <span className="relative z-10 flex items-center gap-2">
                Agenda tu Cita Gratis
                <ArrowRight size={18} />
              </span>
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToServicios}>
              Ver Servicios
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-sky-100 shadow-sm"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center">
                  <stat.icon size={18} className="text-sky-500" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 leading-none">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Hero image — right panel */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 z-0"
      >
        <div className="relative w-[480px] h-[560px] rounded-3xl overflow-hidden shadow-2xl shadow-sky-200/50">
          <img
            src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=900&q=80"
            alt="Dentista profesional"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sky-900/30 to-transparent" />

          {/* Floating card 1 */}
          <motion.div
            className="absolute bottom-6 left-6 glass rounded-2xl p-4 flex items-center gap-3"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <div className="text-white text-sm font-semibold">100% Garantizado</div>
              <div className="text-white/70 text-xs">Resultados comprobados</div>
            </div>
          </motion.div>

          {/* Floating card 2 */}
          <motion.div
            className="absolute top-6 right-6 glass rounded-2xl p-3 text-center"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <div className="flex gap-0.5 justify-center mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill="#fbbf24" className="text-amber-400" />
              ))}
            </div>
            <div className="text-white text-xs font-medium">+2,400 Pacientes</div>
            <div className="text-white/60 text-[10px]">satisfechos</div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-400 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-sky-400 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}
