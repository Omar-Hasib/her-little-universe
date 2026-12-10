import { Camera } from 'lucide-react'
export default function PhotoFrame({src, alt='Photo placeholder', className=''}) {
  return <div className={`photo-frame ${className}`}>
    {src ? <img src={src} alt={alt} loading="lazy" /> : <div className="photo-placeholder">
      <div className="placeholder-orbit">♡</div><Camera size={27}/><span>Add Tawhi's photo</span><small>Replace this placeholder with a real photo</small>
    </div>}
  </div>
}