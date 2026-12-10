import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'
import { tawhi } from '../data/tawhiData'
import PhotoFrame from '../components/PhotoFrame'

export default function Gallery() {
  const [active,setActive] = useState(null)
  const photos = tawhi.gallery
  const move = (dir) => setActive((active + dir + photos.length) % photos.length)
  return <div className="inner-page">
    <div className="page-intro"><span className="eyebrow">A LITTLE SCRAPBOOK</span><h1>Her lovely <em>moments.</em></h1><p>A gallery of memories, snapshots, and little moments worth keeping.</p></div>
    <div className="gallery-note glass"><ImageIcon size={17}/><span><h2 className="text-center font-bold">
   Welcome to My Lokkhi's Little Universe, Made Just for Tawhi </h2></span></div>
    <div className="masonry-grid">
      {photos.map((photo,i)=><motion.button key={i} className={`masonry-item masonry-${i%3}`} onClick={()=>setActive(i)} whileHover={{y:-5}} layout>
        <PhotoFrame src={photo.src} alt={photo.caption}/>
        <div className="masonry-caption"><b>{photo.caption}</b><small>{photo.note}</small></div>
      </motion.button>)}
    </div>
    <AnimatePresence>
      {active !== null && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
        <button className="lightbox-close" onClick={()=>setActive(null)}><X/></button>
        <button className="lightbox-arrow left" onClick={e=>{e.stopPropagation();move(-1)}}><ChevronLeft/></button>
        <div className="lightbox-content" onClick={e=>e.stopPropagation()}><PhotoFrame src={photos[active].src} alt={photos[active].caption}/><h3>{photos[active].caption}</h3><p>{photos[active].note}</p></div>
        <button className="lightbox-arrow right" onClick={e=>{e.stopPropagation();move(1)}}><ChevronRight/></button>
      </motion.div>}
    </AnimatePresence>
  </div>
}