"use client"

import { Ref, forwardRef, useState, useEffect } from "react"
import { motion, useMotionValue } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export const PhotoGallery = ({
  animationDelay = 0.3,
  photos: customPhotos,
}: {
  animationDelay?: number
  photos?: Array<{ id: number; order: number; x: string; y: string; zIndex: number; direction: Direction; src: string }>
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const visibilityTimer = setTimeout(() => setIsVisible(true), animationDelay * 1000)
    const animationTimer = setTimeout(() => setIsLoaded(true), (animationDelay + 0.4) * 1000)
    return () => {
      clearTimeout(visibilityTimer)
      clearTimeout(animationTimer)
    }
  }, [animationDelay])

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }

  const photoVariants = {
    hidden: () => ({ x: 0, y: 0, rotate: 0, scale: 1 }),
    visible: (custom: { x: string; y: string; order: number }) => ({
      x: custom.x,
      y: custom.y,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 12,
        mass: 1,
        delay: custom.order * 0.15,
      },
    }),
  }

  const defaultPhotos = [
    {
      id: 1, order: 0, x: "-280px", y: "15px", zIndex: 50,
      direction: "left" as Direction,
      src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=400&fit=crop&q=80",
    },
    {
      id: 2, order: 1, x: "-140px", y: "32px", zIndex: 40,
      direction: "left" as Direction,
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=400&fit=crop&q=80",
    },
    {
      id: 3, order: 2, x: "0px", y: "8px", zIndex: 30,
      direction: "right" as Direction,
      src: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop&q=80",
    },
    {
      id: 4, order: 3, x: "140px", y: "22px", zIndex: 20,
      direction: "right" as Direction,
      src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&h=400&fit=crop&q=80",
    },
    {
      id: 5, order: 4, x: "280px", y: "44px", zIndex: 10,
      direction: "left" as Direction,
      src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=400&fit=crop&q=80",
    },
  ]

  const photos = customPhotos || defaultPhotos

  return (
    <div className="mt-12 relative">
      <p className="text-xs my-2 text-center font-semibold uppercase tracking-widest text-sky-500">
        Galería de Resultados
      </p>
      <h3 className="mx-auto max-w-2xl justify-center bg-gradient-to-r from-slate-900 via-sky-800 to-slate-900 bg-clip-text py-3 text-center text-3xl md:text-5xl font-extrabold text-transparent tracking-tight">
        Sonrisas que <span className="text-sky-500">transformamos</span>
      </h3>
      <div className="relative mb-8 h-[300px] w-full items-center justify-center lg:flex">
        <motion.div
          className="relative mx-auto flex w-full max-w-5xl justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.div
            className="relative flex w-full justify-center"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            <div className="relative h-[200px] w-[200px]">
              {[...photos].reverse().map((photo) => (
                <motion.div
                  key={photo.id}
                  className="absolute left-0 top-0"
                  style={{ zIndex: photo.zIndex }}
                  variants={photoVariants}
                  custom={{ x: photo.x, y: photo.y, order: photo.order }}
                >
                  <Photo
                    width={200}
                    height={200}
                    src={photo.src}
                    alt="Resultado dental"
                    direction={photo.direction}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="flex w-full justify-center">
        <Button variant="outline">Ver Todos los Resultados</Button>
      </div>
    </div>
  )
}

function getRandomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

type Direction = "left" | "right"

export const Photo = ({
  src,
  alt,
  className,
  direction,
  width,
  height,
}: {
  src: string
  alt: string
  className?: string
  direction?: Direction
  width: number
  height: number
}) => {
  const [rotation, setRotation] = useState<number>(0)
  const x = useMotionValue(100)
  const y = useMotionValue(100)

  useEffect(() => {
    setRotation(getRandomInRange(1, 4) * (direction === "left" ? -1 : 1))
  }, [direction])

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileTap={{ scale: 1.15, zIndex: 9999 }}
      whileHover={{ scale: 1.08, rotateZ: 2 * (direction === "left" ? -1 : 1), zIndex: 9999 }}
      whileDrag={{ scale: 1.1, zIndex: 9999 }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width, height,
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        touchAction: "none",
      }}
      className={cn(className, "relative mx-auto shrink-0 cursor-grab active:cursor-grabbing")}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left)
        y.set(e.clientY - rect.top)
      }}
      onMouseLeave={() => { x.set(100); y.set(100) }}
      draggable={false}
      tabIndex={0}
    >
      <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-lg shadow-sky-100/50 border-2 border-white">
        <img
          className={cn("rounded-2xl object-cover w-full h-full")}
          src={src}
          alt={alt}
          draggable={false}
        />
      </div>
    </motion.div>
  )
}
