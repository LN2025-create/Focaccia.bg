import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from '@/styles/Home.module.css'
import { useEffect, useState } from 'react'

const OPEN_HOUR = 9
const CLOSE_HOUR = 22

function openingText(now) {
  const h = now.getHours()
  const isOpen = h >= OPEN_HOUR && h < CLOSE_HOUR
  if (isOpen) return 'ОТВОРЕНО'
  return `ЗАТВОРЕНО • ще отвори в ${String(OPEN_HOUR).padStart(2,'0')}:00`
}

export default function Home() {
  const [status, setStatus] = useState('')

  useEffect(() => {
    const update = () => setStatus(openingText(new Date()))
    update()
    const t = setInterval(update, 60 * 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <Head>
        <title>Focaccia Bansko</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Най-добрата фокача в Банско!" />
      </Head>
      <Header />
      <main className={styles.hero}>
        <div className={styles.overlay}/>
        <div className={styles.center}>
          <p className={styles.badge}>{status}</p>
          <h1 className={styles.title}>Добре дошли във Focaccia Bansko</h1>
          <p className={styles.subtitle}>Най-добрата фокача в Банско!</p>
          <div className={styles.rating}>
            <span className={styles.g}>Google</span>&nbsp;4.9 ★★★★★ <span>(72)</span>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
