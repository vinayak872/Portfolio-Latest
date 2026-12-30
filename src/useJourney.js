import { useLayoutEffect, useState } from 'react'
import { useMotionValue } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { zones } from './content'

gsap.registerPlugin(ScrollTrigger)

export function useMedia(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches)
  useLayoutEffect(() => {
    const media = matchMedia(query)
    const sync = () => setMatches(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [query])
  return matches
}

export function useJourney(reduced) {
  const progress = useMotionValue(0)
  const [active, setActive] = useState(0)
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target?.parentElement.id === 'track') target.scrollIntoView({ behavior: 'instant' })
  }, [])
  useLayoutEffect(() => {
    const driver = { station: 0 }
    const tween = gsap.to(driver, {
      station: zones.length - 1,
      ease: 'none',
      onUpdate() {
        // GSAP rounds normalized scroll progress. Snap near-integer stops to avoid subpixel text.
        const nearest = Math.round(driver.station)
        progress.set(Math.abs(nearest - driver.station) < 0.001 ? nearest : driver.station)
        setActive(nearest)
      },
      scrollTrigger: {
        trigger: '#track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? true : 0.38,
      },
    })
    // Keep the same section in view across rotation and keyboard resizes.
    const align = () => {
      const index = Math.round(progress.get())
      document.getElementById('track').children[index].scrollIntoView({ behavior: 'instant' })
      tween.scrollTrigger.refresh()
    }
    window.addEventListener('resize', align)
    return () => {
      window.removeEventListener('resize', align)
      tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [progress, reduced])
  return { progress, active }
}
