const hours = [
  { day: 'Senin – Jumat', time: '07.00 – 21.00' },
  { day: 'Sabtu – Minggu', time: '08.00 – 22.00' },
]

function Location() {
  return (
    <section id="lokasi" className="bg-sage/10 py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <span className="font-hand text-2xl text-clay">Datang Langsung</span>
            <h2 className="font-display text-3xl md:text-4xl text-coffee mt-2 mb-6">
              Kami tunggu di sini.
            </h2>
            <p className="text-coffee/70 leading-relaxed mb-8">
              Jl. Mawar Senja No. 12, Semarang. Parkiran cukup buat motor dan
              mobil, ada juga area outdoor buat yang bawa hewan peliharaan.
            </p>

            <div className="space-y-3">
              {hours.map((h) => (
                <div key={h.day} className="flex items-baseline gap-2">
                  <span className="font-medium text-coffee">{h.day}</span>
                  <span className="flex-1 border-b border-dotted border-coffee/20" />
                  <span className="font-mono text-sm text-coffee/70">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-coffee/5 rounded-2xl aspect-[4/3] flex items-center justify-center border border-coffee/10">
            <span className="font-hand text-2xl text-coffee/40">peta lokasi</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location