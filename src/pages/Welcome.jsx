import { motion } from 'framer-motion'
import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { tawhi } from '../data/tawhiData'
import PhotoFrame from '../components/PhotoFrame'

export default function Welcome() {
  const navigate = useNavigate()
  const enter = () => { sessionStorage.setItem('tawhi-entered', 'yes'); navigate('/') }
  return <div className="welcome-screen">
    <div className="welcome-glow glow-one"/><div className="welcome-glow glow-two"/>
    <motion.div className="welcome-card glass-strong" initial={{opacity:0,scale:.94,y:20}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.8,ease:'easeOut'}}>
      <div className="welcome-kicker"><Sparkles size={14}/> A SPECIAL LITTLE PLACE <Sparkles size={14}/></div>
      <PhotoFrame src={tawhi.profileImage} alt={tawhi.fullName} className="welcome-photo"/>
      <p className="eyebrow">WELCOME TO</p>
      <h1>Her Little <em>Universe</em></h1>
      <div className="welcome-name">{tawhi.fullName}</div>
      <p className="welcome-copy">{tawhi.tagline}</p>
      <p className="welcome-subcopy">{tawhi.welcomeMessage}</p>
      <motion.button className="primary-button" onClick={enter} whileHover={{scale:1.04}} whileTap={{scale:.97}}>
        Enter your little universe <ArrowRight size={17}/>
      </motion.button>
      <div className="welcome-foot"><Heart size={12} fill="currentColor"/> a tiny universe, just for you <Heart size={12} fill="currentColor"/></div>
    </motion.div>
  </div>
}