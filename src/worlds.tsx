import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { motionAllowed } from '@originlabsbr/halora/motion'
import { LAND, LIGHTS, PLACES } from './brazil'
import type { Copy, ProjectId } from './copy'

/* Each project is shown in the world of the product itself: its colors, its letters, its mark and a scene with what
   it does. What the scenes say is what the products show in their own pages, with their own made-up examples. */

const at = (index: number): CSSProperties => ({ '--i': index }) as CSSProperties

/** A scene waits until a good part of it is on the screen, plays once and stays. Without motion it is born finished. */
function useStage() {
  const ref = useRef<HTMLDivElement>(null)
  // Born finished, as it is written in the HTML; before the first paint of React it goes to wait, if there is motion.
  const [stage, setStage] = useState<'wait' | 'play' | 'still'>('still')
  useLayoutEffect(() => setStage(motionAllowed() && 'IntersectionObserver' in window ? 'wait' : 'still'), [])
  useEffect(() => {
    if (stage !== 'wait' || !ref.current) return
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) setStage('play') }, { threshold: 0.35 })
    observer.observe(ref.current)
    const show = () => setStage('still')
    window.addEventListener('beforeprint', show)
    return () => { observer.disconnect(); window.removeEventListener('beforeprint', show) }
  }, [stage])
  return { ref, 'data-stage': stage }
}

/* Marks */
const CapoMark = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <rect width="48" height="48" rx="14" fill="var(--w-accent)" />
    <path fill="#fff" d="M7 29.5h6.1l4.2-7.4a4.8 4.8 0 0 1 4.1-2.4h7.2c1.7 0 3.2.9 4.1 2.4l3.9 7.4H41c.9 0 1.7.8 1.7 1.7v5.4c0 1-.8 1.8-1.8 1.8h-2.3a5.1 5.1 0 0 0-10.1 0H19.6a5.1 5.1 0 0 0-10.1 0H7.2c-1 0-1.8-.8-1.8-1.8v-5.4c0-.9.7-1.7 1.6-1.7Z" />
    <path fill="#cfe0ff" d="M19.3 27.7h11.5l-2.2-4.2a1.4 1.4 0 0 0-1.2-.7h-5.8c-.5 0-.9.3-1.2.7l-2.2 4.2Z" />
    <path className="capo-hood" fill="#cfe0ff" d="M32.6 29.8 37.4 19.4l2.6 1.9-3.6 8.5z" />
    <g fill="var(--w-accent)"><circle cx="14.5" cy="38" r="3.8" /><circle cx="33.5" cy="38" r="3.8" /></g>
    <g fill="#cfe0ff"><circle cx="14.5" cy="38" r="1.4" /><circle cx="33.5" cy="38" r="1.4" /></g>
  </svg>
)
const HaldenMark = () => <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="15" fill="#1e2125" /><path fill="#fff" d="M18 16h8v32h-8zM38 16h8v32h-8zM28.5 28h7v8h-7z" /></svg>
const HEART = 'M32 50C20 41 13 34 13 25.5 13 19.6 17.6 15 23.3 15c3.7 0 6.9 2 8.7 5.2C33.800 17 37 15 40.700 15 46.400 15 51 19.600 51 25.500 51 34 44 41 32 50Z'
const BemMark = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <defs><linearGradient id="bem-mark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d49a7b" /><stop offset="1" stopColor="#9a4f3e" /></linearGradient></defs>
    <rect width="64" height="64" rx="15" fill="url(#bem-mark)" /><path className="bem-heart" d={HEART} fill="#fff8f1" />
  </svg>
)
const LicitaMark = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs><linearGradient id="licita-mark" x2="1" y2="1"><stop stopColor="#3a70ff" /><stop offset="1" stopColor="#1a45d6" /></linearGradient></defs>
    <rect width="48" height="48" rx="13" fill="url(#licita-mark)" />
    <path fill="#fff" d="M12.2 10h3.4a2.2 2.2 0 0 1 2.2 2.2v15.5a2.5 2.5 0 0 0 2.5 2.5h15.5a2.2 2.2 0 0 1 2.2 2.2v3.4a2.2 2.2 0 0 1-2.2 2.2H13.8A3.8 3.8 0 0 1 10 34.2v-22A2.2 2.2 0 0 1 12.2 10Z" />
    <path fill="#ffd02e" d="M23.5 10h7.8L38 16.7v7.8a2.3 2.3 0 0 1-2.3 2.3H23.5a2.3 2.3 0 0 1-2.3-2.3V12.3A2.3 2.3 0 0 1 23.5 10Z" />
    <path fill="#fff6cf" d="M31.3 10 38 16.7h-4.7a2 2 0 0 1-2-2Z" />
  </svg>
)
/** The ring of Halora in one color, so that it changes with the brand. */
const Ring = () => <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false"><path d="M50.300 38.500A19.500 19.500 0 1 0 36.500 51" stroke="var(--ha-accent)" strokeWidth="7" strokeLinecap="round" /><circle cx="44" cy="44" r="4.500" fill="var(--ha-text)" /></svg>

/* Capô Aberto: a plate goes in, a report comes out. The product speaks Portuguese, and so does its example. */
const REPORT = [['warn', 'Gravame', 'Alienação ativa'], ['warn', 'Multas', 'R$ 195,23'], ['good', 'Roubo e furto', 'Sem apontamentos'], ['good', 'Leilão', 'Sem apontamentos'], ['good', 'Recall de fábrica', 'Sem apontamentos']] as const
function CapoScene({ label }: { label: string }) {
  return (
    <div className="scene scene-capo" role="img" aria-label={label} lang="pt-BR" {...useStage()}>
      <div className="plate">
        <div className="plate-top"><i /><b>BRASIL</b><svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#009739" /><path d="M14 2.800 25.200 10 14 17.200 2.800 10Z" fill="#fedd00" /><circle cx="14" cy="10" r="4.300" fill="#012169" /></svg></div>
        <div className="plate-text">{[...'ABC1D23'].map((letter, index) => <span key={index} style={at(index)}>{letter}</span>)}</div>
      </div>
      <div className="sheet">
        <div className="sheet-head"><b>Chevrolet Onix 1.0 LT</b><span>2021 · dados fictícios</span></div>
        <ul role="list">
          {REPORT.map(([tone, name, value], index) => (
            <li key={name} data-tone={tone} style={at(index)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tone === 'good' ? 'm6 12.500 4 4L18 8' : 'M12 6.500v6.500M12 17v.01'} /></svg>
              <span>{name}</span><b>{value}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* Bem-casado: the card of the table, and the photos that arrive on the wall. The couple is the example of its own page. */
const QR = 'M0 0h7v1h-7zM8 0h2v1h-2zM12 0h4v1h-4zM18 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h4v1h-4zM13 1h3v1h-3zM17 1h1v1h-1zM19 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h5v1h-5zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h3v1h-3zM14 3h2v1h-2zM17 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM12 4h2v1h-2zM15 4h1v1h-1zM18 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM12 5h3v1h-3zM17 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM9 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM3 8h7v1h-7zM12 8h7v1h-7zM21 8h1v1h-1zM24 8h1v1h-1zM26 8h3v1h-3zM0 9h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM11 9h2v1h-2zM14 9h1v1h-1zM17 9h4v1h-4zM23 9h2v1h-2zM26 9h2v1h-2zM4 10h1v1h-1zM6 10h1v1h-1zM14 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM0 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM14 11h2v1h-2zM17 11h9v1h-9zM28 11h1v1h-1zM4 12h3v1h-3zM9 12h1v1h-1zM11 12h1v1h-1zM13 12h2v1h-2zM20 12h1v1h-1zM22 12h2v1h-2zM28 12h1v1h-1zM0 13h2v1h-2zM5 13h1v1h-1zM7 13h1v1h-1zM11 13h2v1h-2zM18 13h1v1h-1zM22 13h7v1h-7zM0 14h2v1h-2zM4 14h1v1h-1zM6 14h7v1h-7zM14 14h2v1h-2zM17 14h3v1h-3zM23 14h2v1h-2zM26 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM2 15h2v1h-2zM5 15h1v1h-1zM9 15h1v1h-1zM13 15h2v1h-2zM16 15h1v1h-1zM18 15h1v1h-1zM21 15h4v1h-4zM26 15h1v1h-1zM28 15h1v1h-1zM0 16h2v1h-2zM5 16h2v1h-2zM11 16h1v1h-1zM15 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM25 16h1v1h-1zM0 17h2v1h-2zM4 17h2v1h-2zM7 17h1v1h-1zM9 17h2v1h-2zM17 17h1v1h-1zM19 17h2v1h-2zM24 17h1v1h-1zM26 17h2v1h-2zM0 18h3v1h-3zM4 18h4v1h-4zM9 18h1v1h-1zM11 18h4v1h-4zM16 18h1v1h-1zM18 18h2v1h-2zM21 18h2v1h-2zM25 18h1v1h-1zM28 18h1v1h-1zM0 19h4v1h-4zM5 19h1v1h-1zM7 19h1v1h-1zM12 19h2v1h-2zM15 19h2v1h-2zM18 19h5v1h-5zM24 19h3v1h-3zM0 20h2v1h-2zM3 20h1v1h-1zM5 20h6v1h-6zM12 20h2v1h-2zM18 20h10v1h-10zM8 21h1v1h-1zM13 21h1v1h-1zM16 21h3v1h-3zM20 21h1v1h-1zM24 21h2v1h-2zM0 22h7v1h-7zM8 22h1v1h-1zM12 22h2v1h-2zM15 22h2v1h-2zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM11 23h3v1h-3zM16 23h1v1h-1zM18 23h3v1h-3zM24 23h1v1h-1zM27 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h2v1h-2zM13 24h1v1h-1zM15 24h3v1h-3zM19 24h7v1h-7zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h3v1h-3zM12 25h1v1h-1zM14 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM11 26h1v1h-1zM13 26h1v1h-1zM16 26h1v1h-1zM18 26h2v1h-2zM21 26h1v1h-1zM23 26h2v1h-2zM26 26h3v1h-3zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM11 27h5v1h-5zM19 27h1v1h-1zM22 27h5v1h-5zM28 27h1v1h-1zM0 28h7v1h-7zM8 28h2v1h-2zM14 28h1v1h-1zM16 28h5v1h-5zM24 28h2v1h-2z'
const Heart = () => <svg viewBox="8 10 48 44" aria-hidden="true"><path d={HEART} fill="currentColor" /></svg>
const COUPLE = <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 86Q26 77 50 83T100 80V100H0Z" fill="rgba(70,32,24,.45)" /><g fill="rgba(42,20,16,.82)"><circle cx="45" cy="56" r="4.400" /><path d="M39.600 100 40 70q0-7.600 5-8.200 5 .6 5.400 7.600L51 100Z" /><circle cx="55.600" cy="55.600" r="4" /><path d="M49.600 100q2.400-17 3.600-29 .8-7 4.400-7.400 3.400.6 3.800 6.800 1.600 13 9.600 29.600Z" /></g></svg>
const BOUQUET = <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="rgba(96,120,80,.75)"><ellipse cx="34" cy="58" rx="12" ry="5" transform="rotate(-30 34 58)" /><ellipse cx="68" cy="60" rx="12" ry="5" transform="rotate(30 68 60)" /></g><path d="M47 64 44 96M53 64l3 32M50 64v32" stroke="rgba(90,110,70,.8)" strokeWidth="2" /><circle cx="50" cy="46" r="11" fill="#f7e9de" /><circle cx="37" cy="52" r="9" fill="#efb9b0" /><circle cx="63" cy="52" r="9" fill="#f3cdb8" /><circle cx="43" cy="36" r="8" fill="#f2d1c7" /><circle cx="58" cy="36" r="8" fill="#e8a59b" /></svg>
const PARTY = <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-4 18Q25 40 50 22T104 26" stroke="rgba(255,230,200,.35)" strokeWidth=".8" fill="none" /><g fill="#ffe2b4">{[[8, 24], [20, 30], [32, 31], [44, 26], [56, 21], [68, 21], [80, 23], [92, 25]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.800" />)}</g><g fill="rgba(30,14,20,.7)"><circle cx="38" cy="62" r="5" /><path d="M30 100q0-26 8-30 8 4 9 30Z" /><circle cx="60" cy="60" r="4.600" /><path d="M52 100q1-24 8-30 9 4 12 30Z" /></g></svg>
const GLASSES = <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="rgba(255,250,240,.5)" stroke="rgba(255,255,255,.75)" strokeWidth="1.200"><path d="M33 22h14l-3 30q-4 4-8 0Z" transform="rotate(-12 40 50)" /><path d="M53 22h14l-3 30q-4 4-8 0Z" transform="rotate(12 60 50)" /></g><path d="M34.600 55 30 78M65.400 55 70 78M22 80h16M62 80h16" stroke="rgba(255,255,255,.7)" strokeWidth="1.600" /></svg>
const PHOTOS: [string, ReactNode][] = [['dance', PARTY], ['champ', GLASSES], ['floral', BOUQUET], ['terra', null], ['candle', PARTY], ['sky', COUPLE]]
function BemScene({ label }: { label: string }) {
  return (
    <div className="scene scene-bem" role="img" aria-label={label} lang="pt-BR" {...useStage()}>
      <div className="wall-phone"><div className="wall">
        <div className="wall-hero photo-sunset">{COUPLE}<p><small>Nosso casamento</small><b>Marina <i>&amp;</i> Rafael</b></p></div>
        <div className="wall-title"><span>Todas as fotos</span><span className="swap"><i>247</i><i>248</i></span></div>
        <div className="wall-grid">{PHOTOS.map(([kind, art], index) => <div className={`photo-${kind}`} style={at(index)} key={kind}>{art}</div>)}</div>
        <span className="wall-send">Enviar fotos</span>
      </div></div>
      <div className="table-card"><div>
        <small>Compartilhe o nosso dia</small><b>Marina <i>&amp;</i> Rafael</b>
        <svg viewBox="0 0 29 29" shapeRendering="crispEdges" aria-hidden="true"><path d={QR} fill="currentColor" /></svg>
        <em>Mesa 7</em>
      </div></div>
      <div className="wall-news"><div className="photo-floral">{BOUQUET}</div><p><b>Nova foto da Ju</b><span>agora mesmo no mural</span></p></div>
      <span className="wall-hearts">{[0, 1, 2].map((index) => <i style={at(index)} key={index}><Heart /></i>)}</span>
    </div>
  )
}

/* Halden: agents at work, one that stops to ask, and the answer given from the phone. */
function HaldenScene({ label, copy }: { label: string; copy: Copy['halden'] }) {
  return (
    <div className="scene scene-halden" role="img" aria-label={label} {...useStage()}>
      <div className="pillars">{Array.from({ length: 15 }, (_, index) => <i key={index} style={at(index)} />)}</div>
      <div className="desk">
        <p className="desk-title"><b>{copy.sessions}</b><span>{copy.live}</span></p>
        <ul role="list" className="desk-tree">
          {copy.rows.map(([name, doing], index) => <li key={name} style={at(index)} data-depth={[0, 1, 1, 2][index]}><i className="lamp" /><b>{name}</b><span className="swap"><i>{doing}</i><i>{copy.done}</i></span><em><u /></em></li>)}
        </ul>
      </div>
      <div className="ask"><small>{copy.needs}</small><p>{copy.question}</p><div><span className="ask-yes">{copy.yes}</span><span>{copy.no}</span></div></div>
    </div>
  )
}

/* Licitação na Mão: a word is asked, the map lights where it is wanted, and three notices say how much. The places are
   the ones of a real day, the three notices are made up. The product speaks Portuguese. */
const NOTICES = [
  { side: 'east', at: [780, 654], to: [846, 838], value: 'R$ 48.200,00', where: 'Viçosa, MG', left: 'Fecha em 4 dias', tone: 'soon' },
  { side: 'west', at: [575, 723], to: [330, 790], value: 'R$ 126.900,00', where: 'Londrina, PR', left: 'Fecha em 12 dias', tone: 'calm' },
  { side: 'north', at: [879, 259], to: [872, 130], value: 'R$ 35.750,00', where: 'Quixadá, CE', left: 'Fecha amanhã', tone: 'now' },
] as const
function LicitaScene({ label }: { label: string }) {
  return (
    <div className="scene scene-licita" role="img" aria-label={label} lang="pt-BR" {...useStage()}>
      <div className="lookup">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <b>{[...'software'].map((letter, index) => <span key={index} style={at(index)}>{letter}</span>)}</b><u>Procurar</u>
      </div>
      <div className="brazil">
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          <path className="brazil-land" d={LAND} />
          <path className="brazil-places" d={PLACES} />
          {LIGHTS.map((lights, index) => <g className="brazil-lights" key={index} style={at(index)}><path d={lights} /><path d={lights} /></g>)}
          {NOTICES.map(({ side, at: [x, y], to }, index) => <g className="brazil-line" key={side} style={at(index)}><path pathLength={1} d={`M${x} ${y}L${to.join(' ')}`} /><circle cx={x} cy={y} r="13" /></g>)}
        </svg>
        {NOTICES.map(({ side, value, where, left, tone }, index) => <p className={`notice notice-${side}`} data-tone={tone} key={side} style={at(index)}><b>{value}</b><span>{where}</span><em>{left}</em></p>)}
      </div>
    </div>
  )
}

/* Halora: the real components of the design system. One attribute changes the brand, and here the visitor changes it. */
const BRANDS = [['halora', '#ff4d00'], ['ocean', '#2563eb'], ['forest', '#65a30d'], ['mono', '#71717a']] as const
function HaloraScene({ label, copy }: { label: string; copy: Copy['halora'] }) {
  const stage = useStage(), playing = stage['data-stage'] === 'play'
  const [brand, setBrand] = useState<string>('halora')
  const [dark, setDark] = useState(true)
  const [touched, setTouched] = useState(false)
  // It shows once by itself what the buttons do, and never takes the board back from who touched it.
  useEffect(() => {
    if (!playing || touched) return
    const timers = ['ocean', 'forest', 'halora'].map((name, index) => window.setTimeout(() => setBrand(name), 1300 * (index + 1)))
    return () => timers.forEach(clearTimeout)
  }, [playing, touched])
  return (
    <div className="scene scene-halora" role="group" aria-label={label} {...stage}>
      <div className="board" data-brand={brand} data-theme={dark ? 'dark' : 'light'}>
        <div className="board-top"><Ring /><span className="board-code">data-brand="{brand}"</span></div>
        <p className="board-title">{copy.title}</p>
        <div className="board-row" aria-hidden="true"><span className="ha-button ha-button--primary ha-button--sm">{copy.primary}</span><span className="ha-button ha-button--secondary ha-button--sm">{copy.secondary}</span></div>
        <div className="board-row" aria-hidden="true"><span className="ha-tag">{copy.tags[0]}</span><span className="ha-tag">{copy.tags[1]}</span><span className="ha-tag">AA</span></div>
        <div className="board-tones" aria-hidden="true">{['accent-fill', 'accent', 'accent-light', 'glow', 'teal', 'text'].map((name) => <i key={name} style={{ background: `var(--ha-${name})` }} />)}</div>
      </div>
      <div className="board-hand">
        <div role="group" aria-label={copy.brand}>{BRANDS.map(([name, color]) => <button type="button" key={name} aria-pressed={brand === name} aria-label={name} title={name} onClick={() => { setTouched(true); setBrand(name) }}><i style={{ background: color }} /></button>)}</div>
        <button type="button" className="board-theme" aria-pressed={!dark} onClick={() => { setTouched(true); setDark(!dark) }}>{dark ? copy.light : copy.dark}</button>
      </div>
    </div>
  )
}

export function Mark({ id }: { id: ProjectId }) {
  return id === 'capo' ? <CapoMark /> : id === 'halden' ? <HaldenMark /> : id === 'bem' ? <BemMark /> : id === 'licita' ? <LicitaMark /> : <Ring />
}
export function Scene({ id, label, copy }: { id: ProjectId; label: string; copy: Copy }) {
  return id === 'capo' ? <CapoScene label={label} /> : id === 'halden' ? <HaldenScene label={label} copy={copy.halden} /> : id === 'bem' ? <BemScene label={label} /> : id === 'licita' ? <LicitaScene label={label} /> : <HaloraScene label={label} copy={copy.halora} />
}
