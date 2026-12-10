import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles, Heart, WandSparkles, RotateCcw } from 'lucide-react'
import { tawhi } from '../data/tawhiData'

export default function Surprises() {
  const [revealed,setRevealed] = useState({})
  const [random,setRandom] = useState(null)
  const toggle = (i) => setRevealed(old=>({...old,[i]:!old[i]}))
  const showRandom = () => setRandom(tawhi.surprises[Math.floor(Math.random()*tawhi.surprises.length)])
  return <div className="inner-page">
    <div className="page-intro"><span className="eyebrow">PSST... A LITTLE MAGIC</span><h1>Surprise <em>universe.</em></h1><p>Little treasures are tucked away here. Go on, discover them.</p></div>
    <div className="surprise-grid">
      {tawhi.surprises.map((item,i)=><motion.article key={i} className={`surprise-card glass surprise-${i%3}`} whileHover={{y:-6}}>
        <div className="gift-illustration"><span className="gift-bow">✧</span><Gift size={43}/><span className="gift-heart">♡</span></div>
        <span className="eyebrow">MYSTERY {String(i+1).padStart(2,'0')}</span>
        <h3>{item.title}</h3>
        <AnimatePresence mode="wait">{revealed[i] ? <motion.p key="message" className="revealed-message" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>{item.message}</motion.p> : <motion.p key="hidden" className="hidden-message">A tiny surprise is waiting inside...</motion.p>}</AnimatePresence>
        <button className="secondary-button" onClick={()=>toggle(i)}>{revealed[i] ? 'Hide surprise' : 'Open surprise'} <Sparkles size={15}/></button>
      </motion.article>)}
    </div>
    <div className="random-surprise glass"><div className="random-icon"><WandSparkles/></div><div><span className="eyebrow">THE UNEXPECTED BUTTON</span><h2>Need a little <em>extra magic?</em></h2><p>{random ? random.message : 'Tap below and let the universe pick a little message for you.'}</p></div><button className="primary-button" onClick={showRandom}><RotateCcw size={16}/> Surprise me</button></div>
  </div>
}