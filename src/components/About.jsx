function About() {
  return (
    <section id="tentang" className="bg-cream py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl aspect-[4/3] overflow-hidden border border-coffee/10">
            <img
              src="/kopisenja.png"
              alt="Suasana kedai Kopi Senja"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <span className="font-hand text-2xl text-clay">Cerita Kami</span>
            <h2 className="font-display text-3xl md:text-4xl text-coffee mt-2 mb-6">
              Dari dapur rumah, jadi kedai favorit.
            </h2>
            <p className="text-coffee/70 leading-relaxed mb-4">
              Kopi Senja mulai dari hobi nyeduh kopi di rumah tahun 2021.
              Sekarang jadi tempat kumpul warga sekitar, mahasiswa yang ngerjain
              tugas, sampai pekerja yang butuh me-time sore hari.
            </p>
            <p className="text-coffee/70 leading-relaxed">
              Semua biji kopi kami ambil dari petani lokal di Jawa Tengah,
              dipanggang sendiri tiap minggu biar rasanya selalu segar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
