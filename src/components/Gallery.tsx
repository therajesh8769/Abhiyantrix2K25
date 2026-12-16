import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const galleryImages = [
  { src: "/images/gallery/20250322_145829.jpg", caption: "RC Plane Team" },
  { src: "/images/abx.jpeg", caption: "Abhiyantrix Event" },
  { src: "/images/gallery/IMG-20250323-WA0121.jpg", caption: "Prize Distribution" },
  { src: "/images/grnd.jpeg", caption: "Ground Activities" },
  { src: "/images/gallery/20250323_143743.jpg", caption: "Event Highlights" },
  { src: "/images/image.png", caption: "Abhiyantrix Moments" },
  { src: "/images/gallery/IMG-20250322-WA0056.jpg", caption: "Competition Day" },
  { src: "/images/grp.jpeg", caption: "Group Photo" },
  { src: "/images/gallery/20250323_231123.jpg", caption: "Evening Ceremony" },
  { src: "/images/image copy.png", caption: "Event Snapshots" },
  { src: "/images/gallery/IMG-20250323-WA0125.jpg", caption: "Award Winners" },
  { src: "/images/image copy 2.png", caption: "Highlights" },
  { src: "/images/gallery/20250322_140608.jpg", caption: "On the Field" },
  { src: "/images/image copy 3.png", caption: "Past Editions" },
  { src: "/images/gallery/20250323_233705.jpg", caption: "Team Spirit" },
  { src: "/images/image copy 4.png", caption: "Event Activities" },
  { src: "/images/gallery/20250323_233819.jpg", caption: "Closing Ceremony" },
  { src: "/images/image copy 5.png", caption: "Memorable Moments" },
  { src: "/images/gallery/20250323_234321.jpg", caption: "Celebrations" },
  { src: "/images/mehul.jpeg", caption: "Coordinators" },
]

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
  }

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 mb-3">
            Gallery
          </h2>
          <p className="text-gray-400 text-sm tracking-widest uppercase">
            Moments from Previous Editions
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05 }}
              className="break-inside-avoid group cursor-pointer relative overflow-hidden rounded-xl border border-white/[0.06] hover:border-blue-400/30 transition-all duration-300"
              onClick={() => openLightbox(index)}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white text-sm font-medium p-4">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors z-10"
            >
              <X size={28} />
            </button>

            <button
              onClick={goPrev}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 p-2 text-white/60 hover:text-white transition-colors z-10"
            >
              <ChevronLeft size={36} />
            </button>

            <button
              onClick={goNext}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 p-2 text-white/60 hover:text-white transition-colors z-10"
            >
              <ChevronRight size={36} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].caption}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
              <p className="text-white/80 text-sm mt-4 font-medium">
                {galleryImages[lightboxIndex].caption}
                <span className="text-gray-500 ml-3">{lightboxIndex + 1} / {galleryImages.length}</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
