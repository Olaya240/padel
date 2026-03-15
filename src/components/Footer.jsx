import { motion } from 'framer-motion'
import { Instagram, Twitter, Facebook } from 'lucide-react'

const links = {
  Pages: ['Home', 'About', 'Services', 'Pricing', 'Testimonials'],
  Company: ['Blog', 'Careers', 'Press', 'Partners'],
}

export default function Footer() {
  return (
    <footer className="bg-neon pt-16 pb-8">
      <div className="max-container">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-bg/20">
          {/* Logo + tagline */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-bg flex items-center justify-center">
                <span className="font-sans font-black text-neon text-xl leading-none">P</span>
              </div>
              <span className="font-sans font-black text-4xl text-bg tracking-tight">Padelo</span>
            </div>
            <p className="text-bg/70 font-body text-base leading-relaxed max-w-xs mb-6">
              Rackets, laughs, and good times. The padel community built for people who love the game and the moments around it.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-bg/15 hover:bg-bg/25 flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={18} className="text-bg" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-sans font-bold text-bg text-sm tracking-widest uppercase mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-bg/70 hover:text-bg font-body text-sm transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-bg/60 text-sm font-body">© 2025 Padelo. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-bg/60 hover:text-bg text-sm font-body transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
