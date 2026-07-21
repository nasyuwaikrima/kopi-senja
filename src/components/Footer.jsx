const contacts = [
  { label: 'WhatsApp', value: '0812-3456-7890', href: 'https://wa.me/6281234567890' },
  { label: 'Instagram', value: '@kopisenja.id', href: 'https://instagram.com/kopisenja.id' },
  { label: 'Email', value: 'halo@kopisenja.id', href: 'mailto:halo@kopisenja.id' },
]

function Footer() {
  return (
    <footer id="kontak" className="bg-coffee text-cream py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="font-hand text-2xl text-clay">Mau Pesan?</span>
            <h2 className="font-display text-3xl md:text-4xl mt-2 mb-6">Hubungi kami langsung.</h2>
            <p className="text-cream/60 leading-relaxed max-w-sm">
              Buat pesan grup, sewa tempat, atau kerja sama supplier, chat kami aja lewat WhatsApp atau Instagram.
            </p>
          </div>

          <div className="space-y-4">
            {contacts.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-baseline gap-2 group">
                <span className="text-cream/50 text-sm w-24 shrink-0">{c.label}</span>
                <span className="flex-1 border-b border-dotted border-cream/20" />
                <span className="font-mono text-sm group-hover:text-clay transition-colors">{c.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-cream/10 mt-14 pt-6 flex flex-col md:flex-row justify-between gap-2 text-cream/40 text-sm">
          <span>© 2026 Kopi Senja. Semua hak dilindungi.</span>
          <span className="font-hand text-base text-clay">dibuat dengan secangkir kopi ☕</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer