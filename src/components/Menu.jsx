const categories = [
  {
    name: 'Kopi Susu',
    items: [
      { name: 'Kopi Susu Senja', desc: 'signature, gula aren', price: '18k' },
      { name: 'Kopi Susu Original', desc: 'susu full cream', price: '16k' },
      { name: 'Kopi Susu Vanilla', desc: 'vanilla latte manis', price: '19k' },
    ],
  },
  {
    name: 'Kopi Hitam',
    items: [
      { name: 'Americano', desc: 'panas / dingin', price: '15k' },
      { name: 'Cold Brew Klasik', desc: 'diseduh dingin 12 jam', price: '20k' },
      { name: 'V60 Manual Brew', desc: 'biji pilihan minggu ini', price: '25k' },
    ],
  },
  {
    name: 'Non-Kopi',
    items: [
      { name: 'Es Kopi Kelapa', desc: 'santan kelapa segar', price: '22k' },
      { name: 'Matcha Latte', desc: 'matcha grade A', price: '20k' },
      { name: 'Coklat Senja', desc: 'dark chocolate, susu', price: '18k' },
    ],
  },
]

function Menu() {
  return (
    <section id="menu" className="bg-coffee text-cream py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <span className="font-hand text-2xl text-clay">Daftar Menu</span>
        <h2 className="font-display text-3xl md:text-5xl mt-2 mb-14">
          Apa yang mau diseduh hari ini?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {categories.map((cat) => (
            <div key={cat.name}>
              <h3 className="font-display text-xl text-clay mb-5 pb-2 border-b border-cream/20">
                {cat.name}
              </h3>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium">{item.name}</span>
                      <span className="flex-1 border-b border-dotted border-cream/30" />
                      <span className="font-mono text-sm">{item.price}</span>
                    </div>
                    <p className="text-cream/50 text-sm mt-0.5">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu