function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-hand text-2xl text-clay">Buka tiap hari, jam 7 pagi</span>
          <h1 className="font-display text-4xl md:text-6xl leading-tight text-coffee mt-2">
            Kopi yang bikin senja terasa lebih lama.
          </h1>
          <p className="text-coffee/70 mt-6 text-lg leading-relaxed max-w-md">
            Kedai kecil di sudut kota, nyeduh biji kopi lokal pilihan setiap
            pagi. Tempat pas buat kerja santai atau ngobrol lama sama teman.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#lokasi" className="bg-clay text-cream px-6 py-3 rounded-full font-medium hover:bg-coffee transition-colors">
              Lihat Lokasi
            </a>
            <a href="#menu" className="border border-coffee/30 text-coffee px-6 py-3 rounded-full font-medium hover:bg-coffee/5 transition-colors">
              Lihat Menu
            </a>
          </div>
        </div>

        <div className="bg-coffee text-cream rounded-2xl p-8 rotate-2 shadow-xl">
          <p className="font-hand text-xl text-clay mb-4">Favorit hari ini</p>
          <ul className="space-y-3 font-mono text-sm">
            <li className="flex items-baseline gap-2">
              <span>Kopi Susu Senja</span>
              <span className="flex-1 border-b border-dotted border-cream/30" />
              <span>18k</span>
            </li>
            <li className="flex items-baseline gap-2">
              <span>Es Kopi Kelapa</span>
              <span className="flex-1 border-b border-dotted border-cream/30" />
              <span>22k</span>
            </li>
            <li className="flex items-baseline gap-2">
              <span>Cold Brew Klasik</span>
              <span className="flex-1 border-b border-dotted border-cream/30" />
              <span>20k</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero