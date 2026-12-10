import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MailOpen, X, Heart } from 'lucide-react'
import { tawhi } from '../data/tawhiData'

export default function Letters() {
  const [opened,setOpened] = useState(null)
  return <div className="inner-page">
    <div className="page-intro"><span className="eyebrow">SEALED WITH A LITTLE LOVE</span><h1>Letters for <em>Tawhi.</em></h1><p>Little notes for different moods, moments, and days.</p></div>
    <div className="letter-grid">
      {tawhi.letters.map((letter,i)=><motion.button key={i} className={`letter-card glass letter-${i%3}`} onClick={()=>setOpened(letter)} whileHover={{y:-7,rotate:i%2?1:-1}}>
        <div className="envelope-art"><div className="envelope-flap"/><MailOpen size={30}/><span>♡</span></div>
        <span className="eyebrow">A NOTE FOR YOU · 0{i+1}</span><h3>{letter.title}</h3><p>{letter.subtitle}</p><span className="letter-open">Open this letter ↗</span>
      </motion.button>)}
    </div>
    <AnimatePresence>{opened && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setOpened(null)}>
      <motion.article className="letter-modal" initial={{y:25,scale:.96}} animate={{y:0,scale:1}} exit={{y:20,scale:.97}} onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={()=>setOpened(null)}><X/></button><div className="letter-seal"><Heart fill="currentColor"/></div><span className="eyebrow">A LETTER FOR TAWHI</span><h2>{opened.title}</h2><p className="letter-body">{opened.body}</p><div className="letter-signoff">with warmth <span>♡</span></div>
      </motion.article>
    </motion.div>}</AnimatePresence>
  </div>
}