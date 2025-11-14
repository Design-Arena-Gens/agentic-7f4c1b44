'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import styles from './page.module.css'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const cameraX = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.8])

  const [audioStarted, setAudioStarted] = useState(false)

  const knights = [
    { name: "Sir Aldric", position: "left", speaking: false },
    { name: "Lord Commander", position: "center", speaking: true },
    { name: "Sir Gareth", position: "right-1", speaking: false },
    { name: "Sir Baldwin", position: "right-2", speaking: false },
    { name: "Sir Edmund", position: "left-2", speaking: false },
  ]

  const startExperience = () => {
    setAudioStarted(true)
  }

  return (
    <>
      {!audioStarted && (
        <div className={styles.startScreen}>
          <motion.button
            className={styles.startButton}
            onClick={startExperience}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Enter the Council
          </motion.button>
        </div>
      )}

      <div className={styles.container} ref={containerRef}>
        <motion.div
          className={styles.scene}
          style={{ x: cameraX, opacity }}
        >
          {/* Background stone walls */}
          <div className={styles.walls}>
            <div className={styles.wallLeft}></div>
            <div className={styles.wallRight}></div>
          </div>

          {/* Banners */}
          <div className={styles.banners}>
            <motion.div
              className={styles.banner}
              animate={{ rotateZ: [0, 1, 0, -1, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className={styles.bannerCrest}>⚔️</div>
            </motion.div>
            <motion.div
              className={`${styles.banner} ${styles.bannerRight}`}
              animate={{ rotateZ: [0, -1, 0, 1, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
            >
              <div className={styles.bannerCrest}>🛡️</div>
            </motion.div>
          </div>

          {/* Upper gallery spectators */}
          <div className={styles.gallery}>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.spectator}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{
                  duration: 3,
                  delay: i * 0.3,
                  repeat: Infinity
                }}
              />
            ))}
          </div>

          {/* Candlelight effects */}
          <div className={styles.candles}>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.candle}
                style={{
                  left: `${10 + i * 7}%`,
                  top: `${30 + (i % 3) * 15}%`
                }}
                animate={{
                  opacity: [0.6, 1, 0.7, 1, 0.6],
                  scale: [1, 1.1, 0.9, 1.05, 1],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  delay: Math.random() * 2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>

          {/* Main table */}
          <div className={styles.table}>
            {/* Food and drinks */}
            <div className={styles.tableItems}>
              <div className={styles.goblet} style={{ left: '20%' }} />
              <div className={styles.goblet} style={{ left: '40%' }} />
              <div className={styles.goblet} style={{ left: '60%' }} />
              <div className={styles.goblet} style={{ left: '80%' }} />
              <div className={styles.plate} style={{ left: '30%' }} />
              <div className={styles.plate} style={{ left: '70%' }} />
            </div>
          </div>

          {/* Knights */}
          <div className={styles.knights}>
            {knights.map((knight, i) => (
              <motion.div
                key={knight.name}
                className={`${styles.knight} ${knight.speaking ? styles.speaking : ''} ${styles[knight.position]}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: knight.speaking ? [-2, 2, -2] : 0,
                }}
                transition={{
                  opacity: { delay: i * 0.2 },
                  y: knight.speaking ? {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  } : {}
                }}
              >
                <div className={styles.armor}>
                  <div className={styles.helmet} />
                  <div className={styles.chestplate} />
                  {knight.speaking && (
                    <motion.div
                      className={styles.gesturingArm}
                      animate={{
                        rotateZ: [0, -15, 10, -5, 0],
                        y: [0, -10, -5, -8, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </div>
                <div className={styles.nameTag}>{knight.name}</div>
              </motion.div>
            ))}
          </div>

          {/* Standing knight (Lord Commander) */}
          <motion.div
            className={styles.standingKnight}
            animate={{
              y: [-3, 3, -3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className={styles.ornateArmor}>
              <div className={styles.ornateHelmet} />
              <div className={styles.ornateChestplate} />
              <motion.div
                className={styles.pointingArm}
                animate={{
                  rotateZ: [-20, -10, -25, -15, -20],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />
            </div>
          </motion.div>

          {/* Dramatic shadows */}
          <div className={styles.shadows}>
            <motion.div
              className={styles.shadow}
              animate={{
                opacity: [0.3, 0.5, 0.3],
                scaleX: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
          </div>

          {/* Speech bubbles and dialogue */}
          <motion.div
            className={styles.dialogue}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className={styles.speechBubble}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              "We must reinforce our naval forces immediately! The Li Forces advance upon our shores. Our fleet cannot withstand another assault without reinforcements!"
            </motion.div>
          </motion.div>

          {/* Atmospheric particles */}
          <div className={styles.particles}>
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.particle}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, -40, -60],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  delay: Math.random() * 5,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Scroll to explore the scene ↓
        </motion.div>

        {/* Environmental details text */}
        <div className={styles.sceneDescription}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            Grand Medieval War Council | Ultra High-Fidelity Scene
          </motion.p>
        </div>
      </div>
    </>
  )
}
