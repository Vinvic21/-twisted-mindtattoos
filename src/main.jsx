import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const name = 'Twisted Mind Tattoos'
const street = '2410 NW 23rd St'
const city = 'Oklahoma City, OK 73107'
const phone = '+1 405-430-5858'
const tel = 'tel:+14054305858'
const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${name}, ${street}, ${city}`)
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
// [file, style, description]
const work = [
  ['dragon', 'colour', 'Dragon with flowers and red koi on a thigh'],
  ['medusa', 'grey', 'Black and grey Medusa with a rose on an upper arm'],
  ['crown-of-thorns', 'colour', 'Christ with a crown of thorns and red accents on a lower leg'],
  ['money-portrait', 'grey', 'Banknote portrait with lettering on an upper arm'],
  ['cupcake', 'colour', 'Bright cupcake with a sign reading Ruby’s'],
  ['statue-rose', 'grey', 'Hooded figure, crucifix and rose on a forearm'],
  ['eagle', 'grey', 'Eagle head and feathers on a shoulder'],
  ['rose-hand', 'colour', 'Traditional red rose on a hand'],
  ['skull-flowers', 'grey', 'Skull wreathed in flowers on a thigh'],
  ['gothic-lettering', 'grey', 'Blackletter lettering on a forearm'],
  ['tree', 'colour', 'Tree with coloured leaves on a forearm'],
  ['butterfly-rose', 'grey', 'Butterfly, rose and paw print on a thigh'],
  ['sun-stone', 'grey', 'Geometric stone-carving design on an elbow'],
]
const filters = [['all', 'All work'], ['colour', 'Colour'], ['grey', 'Black and grey']]
const services = [
  ['Portraits and realism', 'Bring a clear reference photo and talk it through with an artist.'],
  ['Sleeves and large pieces', 'Plan an arm or leg piece as one design.'],
  ['Cover-ups', 'Show the shop your old tattoo and ask what can go over it.'],
  ['Lettering and colour', 'Names, script, blackletter and bright illustrative designs.'],
]
const links = [['work', 'Work'], ['services', 'Services'], ['shop', 'The shop'], ['visit', 'Visit']]

function App() {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [pick, setPick] = useState(null)
  const dialog = useRef(null)
  const shown = work.filter(w => filter === 'all' || w[1] === filter)
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/Chicago' }).format(new Date())

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [filter])
  useEffect(() => { if (pick) dialog.current.showModal() }, [pick])

  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <a className="brand" href="#main">Twisted Mind</a>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" className={open ? 'open' : ''}>
        {links.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <a className="btn call" href={tel}>Call the shop</a>
    </header>
    <main id="main">
      <section className="hero">
        <div className="bg" />
        <div className="plate">
          <h1>Twisted Mind <span>Tattoos</span></h1>
          <p>A tattoo shop on NW 23rd Street, Oklahoma City. Open daily, 12 to 9.</p>
          <a className="btn" href={tel}>Call {phone}</a>
          <a className="btn ghost" href={map} target="_blank" rel="noreferrer">Get directions</a>
        </div>
      </section>
      <div className="ribbon" aria-hidden="true" />
      <section id="work">
        <h2>Tattoo work</h2>
        <div className="filters">
          {filters.map(([k, t]) => <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{t}</button>)}
        </div>
        <div className="work">
          {shown.map(w => <button className="reveal" key={w[0]} onClick={() => setPick(w)} aria-label={'Enlarge: ' + w[2]}>
            <img src={`/images/${w[0]}.webp`} alt={w[2]} loading="lazy" /></button>)}
        </div>
        <dialog ref={dialog} onClose={() => setPick(null)} onClick={() => dialog.current.close()}>
          {pick && <><img src={`/images/${pick[0]}.webp`} alt={pick[2]} /><p>{pick[2]}</p><button className="btn">Close</button></>}
        </dialog>
      </section>
      <section id="services">
        <h2>What to ask us for</h2>
        <ul className="services">{services.map(([t, d]) => <li className="reveal" key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>
      <div className="ribbon" aria-hidden="true" />
      <section id="shop" className="split">
        <div>
          <h2>The shop</h2>
          <p>Art on the walls, painted lettering and a mural. Twisted Mind Tattoos is LGBTQ+ friendly.</p>
        </div>
        <div className="pair">
          <img className="reveal" src="/images/interior.webp" alt="Shop wall with framed art and a painted-face poster on a wooden door" loading="lazy" />
          <img className="reveal" src="/images/lettering-art.webp" alt="Painted blackletter panels in black, white and gold above a skull" loading="lazy" />
        </div>
      </section>
      <section id="visit" className="split">
        <div>
          <h2>Visit</h2>
          <address>{name}<br />{street}<br />{city}<br /><a href={tel}>{phone}</a></address>
          <a className="btn" href={map} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>
        <div>
          <table>
            <caption>Opening hours (Central Time)</caption>
            <tbody>{days.map(d => <tr key={d} className={d === today ? 'today' : ''}><th scope="row">{d}</th><td>12 pm – 9 pm</td></tr>)}</tbody>
          </table>
          <p>Holiday hours may differ, so please call first.</p>
        </div>
      </section>
    </main>
    <footer>© {new Date().getFullYear()} {name} · {street}, {city} · <a href={tel}>{phone}</a></footer>
  </>)
}
createRoot(document.getElementById('root')).render(<App />)
