import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Flower2, Heart, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { tawhi } from '../data/tawhiData'
import PhotoFrame from '../components/PhotoFrame'
import MusicPlayer from '../components/MusicPlayer'

const reveal = { hidden:{opacity:0,y:24}, show:{opacity:1,y:0,transition:{duration:.6}} }
export default function Home() {
  return <div className="home-page">
    <section className="hero-section">
      <div className="hero-copy">
        <div className="pill-label"><Sparkles size={14}/> A LITTLE PLACE FOR SOMEONE SPECIAL</div>
        <motion.h1 initial="hidden" animate="show" variants={reveal}>A universe full of <em>little lovely things.</em></motion.h1>
        <p className="hero-lead">Welcome, <strong>{tawhi.nickname}</strong>. {tawhi.introduction}</p>
        <div className="hero-actions">
          <a className="primary-button" href="#about">Explore your universe <ArrowDown size={16}/></a>
          <Link className="text-link" to="/gallery">See the gallery <ArrowRight size={15}/></Link>
        </div>
        <div className="hero-note"><Heart size={14} fill="currentColor"/> Curated with care, especially for you.</div>
      </div>
      <div className="hero-visual">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <div className="hero-photo-wrap"><PhotoFrame src={tawhi.profileImage} alt={tawhi.fullName} className="hero-photo"/></div>
        <span className="sticker sticker-heart"><Heart fill="currentColor" size={19}/></span>
        <span className="sticker sticker-flower"><Flower2 size={25}/></span>
        <span className="sticker sticker-star"><Star fill="currentColor" size={17}/></span>
        <div className="photo-caption glass"><span>✿</span> a little moment of lovely</div>
      </div>
    </section>

    <section className="welcome-strip glass">
      <div className="strip-icon"><Sparkles/></div>
      <div><b>Dear {tawhi.nickname},</b><p>This space is a tiny collection of appreciation, happy details, and thoughtful surprises.</p></div>
      <span className="strip-flower">✿</span>
    </section>

    <section className="section-block" id="about">
      <div className="section-heading"><div><span className="eyebrow">A LITTLE INTRODUCTION</span><h2>Get to know <em>the lovely you.</em></h2></div><span className="heading-doodle">♡</span></div>
      <div className="about-grid">
        <div className="about-photo-card glass"><PhotoFrame src={tawhi.profileImage} alt={tawhi.fullName}/><span className="photo-tag">the one and only ✿</span></div>
        <div className="about-text glass">
          <span className="mini-label">HELLO, {tawhi.nickname.toUpperCase()}</span>
          <h3>{tawhi.fullName}</h3>
          <p>{tawhi.about}</p>
          <div className="trait-list">{tawhi.traits.map((t,i)=><span key={i}><Heart size={12} fill="currentColor"/>{t}</span>)}</div>
          <Link to="/gallery" className="inline-link">Explore her little world <ArrowRight size={15}/></Link>
        </div>
      </div>
    </section>

    <section className="section-block">
      <div className="section-heading"><div><span className="eyebrow">A FEW LITTLE THINGS</span><h2>Things I adore <em>about you.</em></h2></div><Link to="/letters" className="text-link">Read a letter <ArrowRight size={15}/></Link></div>
      <div className="adore-grid">
        {tawhi.adoredThings.slice(0,4).map((item,i)=><motion.article key={item.title} className={`adore-card glass adore-${i}`} whileHover={{y:-7,rotate:i%2?1:-1}} transition={{type:'spring',stiffness:250}}>
          <div className="adore-icon">{['☀','♡','✧','❀'][i]}</div><h3>{item.title}</h3><p>{item.text}</p><span className="card-number">0{i+1}</span>
        </motion.article>)}
      </div>
    </section>

    <section className="surprise-banner">
      <div className="banner-sparkle">✧</div><div><span className="eyebrow">A LITTLE MAGIC AWAITS</span><h2>There are surprises <em>with your name on them.</em></h2><p>Some things are more fun when you discover them yourself.</p></div>
      <Link to="/surprises" className="primary-button">Find a surprise <Sparkles size={16}/></Link>
    </section>
    <MusicPlayer/>
  </div>
}