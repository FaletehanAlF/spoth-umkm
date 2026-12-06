import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ElementType, RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText as GSAPSplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP)

type SplitResult = Record<'chars' | 'words' | 'lines', HTMLElement[]> & { masks?: HTMLElement[] }

const DEFAULT_FROM = { opacity: 0, y: 40 }
const DEFAULT_TO = { opacity: 1, y: 0 }

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const fontsAreLoaded = () =>
  typeof document !== 'undefined' && (!document.fonts || document.fonts.status === 'loaded')

const getEffect = (effect: string, em: number) => {
  switch (effect) {
    case 'fade':
      return { from: { opacity: 0 }, to: { opacity: 1 }, ease: 'power2.inOut' }
    case 'blur':
      return {
        from: { opacity: 0, filter: `blur(${Math.round(em * 1.4) / 10}px)` },
        to: { opacity: 1, filter: 'blur(0px)' },
        ease: 'power2.out',
      }
    case 'flip': {
      const setup = { transformPerspective: em * 6, transformOrigin: '50% 100%' }
      return {
        from: { ...setup, opacity: 0, rotationX: -90 },
        to: { ...setup, opacity: 1, rotationX: 0 },
        ease: 'power3.out',
      }
    }
    case 'pop':
      return { from: { opacity: 0, scale: 0 }, to: { opacity: 1, scale: 1 }, ease: 'back.out(1.6)' }
    case 'skew':
      return {
        from: { transformOrigin: '50% 100%', opacity: 0, x: -em * 0.4, skewX: -24 },
        to: { transformOrigin: '50% 100%', opacity: 1, x: 0, skewX: 0 },
        ease: 'expo.out',
      }
    default:
      return { from: { ...DEFAULT_FROM }, to: { ...DEFAULT_TO }, ease: 'power3.out' }
  }
}

type Props = {
  text: string
  className?: string
  delay?: number
  duration?: number
  ease?: string
  splitType?: string
  from?: object
  to?: object
  threshold?: number
  rootMargin?: string
  textAlign?: string
  tag?: string
  display?: 'inline-block' | 'block'
  staggerFrom?: string
  mask?: boolean
  effect?: string
  trigger?: string
  loop?: boolean
  loopDelay?: number
  hoverEffect?: string
  color?: string
  accentColor?: string
  onLetterAnimationComplete?: () => void
}

export function SplitText({
  text,
  className = '',
  delay = 50,
  duration = 1.25,
  ease,
  splitType = 'chars',
  from,
  to,
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'p',
  display = 'inline-block',
  staggerFrom = 'start',
  mask = false,
  effect = 'rise',
  trigger = 'view',
  loop = false,
  loopDelay = 1.5,
  hoverEffect = 'none',
  color,
  accentColor,
  onLetterAnimationComplete,
}: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const completedTextRef = useRef<string | null>(null)
  const onCompleteRef = useRef(onLetterAnimationComplete)
  const liveRef = useRef({ trigger, hoverEffect, accentColor })
  const [fontsLoaded, setFontsLoaded] = useState(fontsAreLoaded)
  const [ready, setReady] = useState(false)

  useIsoLayoutEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete
    liveRef.current = { trigger, hoverEffect, accentColor }
  })

  useEffect(() => {
    if (fontsLoaded) return undefined
    let active = true
    document.fonts.ready.then(() => {
      if (active) setFontsLoaded(true)
    })
    return () => {
      active = false
    }
  }, [fontsLoaded])

  useGSAP(
    () => {
      const el = ref.current
      if (!el || !text || !fontsLoaded) return
      el.getBoundingClientRect()
      if (!fontsAreLoaded()) {
        setFontsLoaded(false)
        return
      }

      const finish = () => {
        if (completedTextRef.current === text) return
        completedTextRef.current = text
        onCompleteRef.current?.()
      }

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setReady(true)
        finish()
        return
      }

      const startPct = (1 - threshold) * 100
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin)
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px'
      const sign =
        marginValue === 0
          ? ''
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`
      const start = `top ${startPct}%${sign}`
      const unit = splitType.includes('chars')
        ? 'chars'
        : splitType.includes('words')
          ? 'words'
          : 'lines'

      const em = parseFloat(getComputedStyle(el).fontSize) || 16
      const custom = from !== undefined || to !== undefined
      const look = getEffect(effect, em)
      const fromVars = custom ? { ...(from || DEFAULT_FROM) } : look.from
      const toVars = custom ? { ...(to || DEFAULT_TO) } : look.to
      const easing = ease || (custom ? 'power3.out' : look.ease)
      const settle = custom ? 'willChange' : 'transform,filter,willChange'
      const exit = Math.max(0.35, duration * 0.55)

      let pieces: HTMLElement[] = []
      let movers: HTMLElement[] = []
      let order: ReturnType<typeof gsap.utils.distribute> = gsap.utils.distribute({
        each: delay / 1000,
        from: staggerFrom as gsap.utils.DistributeConfig['from'],
      })
      let revealed = completedTextRef.current === text
      let intro: gsap.core.Timeline | null = null
      let busy: gsap.core.Timeline | null = null
      let queued: gsap.core.Tween | null = null
      const springs: { y: number; v: number }[] = []

      const reveal = (initial: boolean, vars: gsap.TimelineVars) => {
        const accent = liveRef.current.accentColor
        const tl = gsap.timeline(vars)
        tl.fromTo(
          pieces,
          { ...fromVars, willChange: 'transform, opacity' },
          { ...toVars, duration, ease: easing, stagger: order, immediateRender: initial },
          0,
        )
        if (accent) {
          tl.fromTo(
            pieces,
            { color: accent },
            {
              color: getComputedStyle(el).color,
              duration: duration * 0.7,
              ease: 'power1.inOut',
              stagger: order,
              immediateRender: initial,
            },
            duration * 0.3,
          )
        }
        tl.set(pieces, { clearProps: accent ? `${settle},color` : settle })
        return tl
      }

      const cycle = () => {
        if (busy || !revealed || !pieces.length) return
        queued?.kill()
        queued = null
        const accent = liveRef.current.accentColor
        const out = gsap.timeline()
        out.fromTo(
          pieces,
          { ...toVars, willChange: 'transform, opacity' },
          { ...fromVars, duration: exit, ease: 'power2.in', stagger: order, immediateRender: false },
          0,
        )
        if (accent) out.to(pieces, { color: accent, duration: exit, ease: 'power1.in', stagger: order }, 0)
        busy = gsap
          .timeline({
            onComplete: () => {
              busy = null
              queue()
            },
          })
          .add(out, 0)
          .add(reveal(false, {}), exit)
      }

      const queue = () => {
        queued?.kill()
        queued = loop ? gsap.delayedCall(loopDelay, cycle) : null
      }

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === 'lines',
        mask: mask ? unit : undefined,
        linesClass: 'split-line',
        wordsClass: 'split-word',
        charsClass: 'split-char',
        reduceWhiteSpace: false,
        onSplit: (self) => {
          const split = self as unknown as SplitResult
          const key = unit as 'chars' | 'words' | 'lines'
          pieces = ([split[key], split.chars, split.words, split.lines].find((list) => list && list.length) || []) as HTMLElement[]
          movers = (mask && split.masks?.length === pieces.length ? split.masks : pieces) as HTMLElement[]
          order = gsap.utils.distribute({
            each: delay / 1000,
            from: staggerFrom as gsap.utils.DistributeConfig['from'],
          })
          springs.length = 0
          if (busy && busy !== intro) {
            busy.kill()
            busy = null
          }
          if (revealed) return undefined
          intro = reveal(true, {
            scrollTrigger:
              trigger === 'load'
                ? undefined
                : { trigger: el, start, once: true, fastScrollEnd: true, anticipatePin: 0.4 },
            onComplete: () => {
              revealed = true
              intro = null
              busy = null
              finish()
              queue()
            },
          })
          busy = intro
          return intro
        },
      })
      setReady(true)
      if (revealed) queue()

      return () => {
        queued?.kill()
        busy?.kill()
        movers.forEach((node) => {
          node.style.translate = ''
        })
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill()
        })
        splitInstance.revert()
      }
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        staggerFrom,
        mask,
        effect,
        trigger,
        loop,
        loopDelay,
        fontsLoaded,
      ],
      scope: ref,
      revertOnUpdate: true,
    },
  )

  const Tag = (tag || 'p') as ElementType
  const clip =
    hoverEffect === 'none' && (from !== undefined || to !== undefined || effect === 'rise' || effect === 'fade')

  return (
    <Tag
      key={text}
      ref={ref as RefObject<HTMLElement>}
      className={`split-parent ${className}`}
      style={{
        textAlign: textAlign as CSSProperties['textAlign'],
        overflow: clip ? 'hidden' : 'visible',
        display,
        whiteSpace: 'normal',
        wordWrap: 'break-word',
        color,
        visibility: ready ? undefined : 'hidden',
      }}
    >
      {text}
    </Tag>
  )
}