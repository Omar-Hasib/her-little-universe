import { useState } from 'react'
import { LockKeyhole, UnlockKeyhole, Sparkles } from 'lucide-react'

export default function Secret() {
  const [password,setPassword] = useState('')
  const [unlocked,setUnlocked] = useState(false)
  const [error,setError] = useState(false)
  const unlock = (e) => { e.preventDefault(); setError(false); if(password === 'tawhi') setUnlocked(true); else setError(true) }
  return <div className="inner-page secret-page">
    <div className="page-intro"><span className="eyebrow">A LITTLE HIDDEN CORNER</span><h1>The secret <em>garden.</em></h1><p>A tiny corner with a little mystery.</p></div>
    <div className="secret-card glass">
      {!unlocked ? <><div className="secret-icon"><LockKeyhole size={31}/></div><h2>Only for curious hearts</h2><p>Enter the demo password to reveal this little note.</p><form onSubmit={unlock}><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter demo password" aria-label="Demo password"/><button className="primary-button">Unlock <UnlockKeyhole size={15}/></button></form>{error && <small className="error-text">That isn't the demo password. Try again.</small>}<small className="security-note">Demo only: password is “tawhi”. This frontend-only gate is NOT secure or private.</small></> :
      <div className="secret-reveal"><Sparkles size={30}/><h2>A little note for Tawhi</h2><p> To my sweetest Tawhi, I love you so muchhh, my Tawhi, my Lokkhi, my Pookie, my everything! ❤️I wish you endless happiness, countless reasons to smile, and all the beautiful things this world has to offer. May your dreams come true, your heart always stay peaceful, and your days be filled with warmth and love.Never stop being the wonderful person you are. You deserve every little bit of happiness, every beautiful opportunity, and every good thing life has waiting for you.Keep smiling, my Lokkhi. I'll always be cheering for you.💗 </p><span>♡</span></div>}
    </div>
  </div>
} 



