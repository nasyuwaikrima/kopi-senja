import { useState } from 'react'

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Kontak', href: '#kontak' },
]

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-coffee/10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-display text-2xl text-coffee">
          Kopi Senja
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-coffee/80 hover:text-clay transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#kontak" className="text-sm font-medium bg-clay text-cream px-4 py-2 rounded-full hover:bg-coffee transition-colors">
            Pesan Sekarang
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 w-7" aria-label="Buka menu" aria-expanded={open}>
          <span className={`h-0.5 bg-coffee transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`h-0.5 bg-coffee transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 bg-coffee transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <nav className="flex flex-col px-6 pb-4 gap-3">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-coffee/80 py-1">
              {link.label}
            </a>
          ))}
          <a href="#kontak" onClick={() => setOpen(false)} className="text-center bg-clay text-cream px-4 py-2 rounded-full mt-1">
            Pesan Sekarang
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Nav