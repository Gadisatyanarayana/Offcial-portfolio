'use client'

import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'

const items = [
  { icon: <FaGithub />, link: 'https://github.com/Gadisatyanarayana-github' },
  { icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/gadi-satya-narayana-270b31296' },
  { icon: <FaPhoneAlt />, link: 'tel:6304211149' },
  { icon: <FaEnvelope />, link: 'mailto:satyanarayana@example.com' },
  { icon: <FaWhatsapp />, link: 'https://wa.me/916304211149' }
]

type MacDockProps = {
  inline?: boolean
}

export default function MacDock({ inline = false }: MacDockProps) {
  return (
    <div className={inline ? 'mx-auto mt-6 w-fit' : 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50'}>
      <div className="flex gap-4 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10">
        {items.map((item, i) => (
          <motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.4 }}
            className="premium-hover p-3 rounded-xl bg-white/5 text-gray-300 hover:text-emerald-400 transition"
          >
            {item.icon}
          </motion.a>
        ))}
      </div>
    </div>
  )
}
