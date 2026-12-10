import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Home, Image, Mail, Gift, Menu, X, Sparkles, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import Decorations from './Decorations'
import { tawhi } from '../data/tawhiData'

const links = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/letters', label: 'Letters', icon: Mail },
  { to: '/surprises', label: 'Surprises', icon: Gift },
  { to: '/secret', label: 'Secret corner', icon: Sparkles }
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('tawhi-theme') === 'dark')
  const location = useLocation()
  useEffect(() => { localStorage.setItem('tawhi-theme', dark ? 'dark' : 'light') }, [dark])
  const handlePointerMove = (event) => {
    const el = event.currentTarget
    el.style.setProperty('--pointer-x', `${event.clientX}px`)
    el.style.setProperty('--pointer-y', `${event.clientY}px`)
  }
  return <div className={`app-shell ${dark ? 'theme-dark' : ''}`} onPointerMove={handlePointerMove}>
    <Decorations />
    <header className="topbar glass">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Heart size={17} fill="currentColor" /></span>
        <span><b>her little universe</b><small>made for {tawhi.nickname}</small></span>
      </NavLink>
      <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={15} /> {label}
        </NavLink>)}
      </nav>
      <div className="topbar-tools"><button className="theme-toggle icon-button" onClick={() => setDark(value => !value)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><span className="topbar-sparkle"><Sparkles size={18}/></span></div>
    </header>
    <AnimatePresence mode="wait">
      <motion.main key={location.pathname} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.28}} className="page-wrap">
        <Outlet />
      </motion.main>
    </AnimatePresence>
    <footer className="footer">
      <span>Made with a little extra sparkle</span><Heart size={13} fill="currentColor"/><span>for {tawhi.nickname}</span>
    </footer>
  </div>
}