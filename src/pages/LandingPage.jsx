import React from 'react';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

export default function LandingPage() {
  const categories = [
    { name: "Makanan Berat", count: "120 Menu", icon: "🍱", grad: "from-[#ac57f11a] to-[#ac57f105]" },
    { name: "Minuman Segar", count: "85 Menu", icon: "🍹", grad: "from-[#3e76f61a] to-[#3e76f605]" },
    { name: "Cemilan", count: "45 Menu", icon: "🍿", grad: "from-[#f1b2571a] to-[#f1b25705]" },
    { name: "Dessert", count: "30 Menu", icon: "🍰", grad: "from-[#57f1ac1a] to-[#57f1ac05]" },
  ];

  const featuredMenu = [
    { id: 1, name: "Sate Ayam Madura", price: "Rp 25.000", img: "https://images.unsplash.com/photo-1529692236671-f1f6e9460272?w=500" },
    { id: 2, name: "Rendang Daging Sapi", price: "Rp 35.000", img: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500" },
    { id: 3, name: "Soto Betawi Asli", price: "Rp 20.000", img: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500" },
  ];

  const testimonials = [
    { name: "Yazid", text: "Rendangnya juara dunia!", av: "https://avatar.iran.liara.run/public/1" },
    { name: "Adelia", text: "Sate ayamnya empuk banget.", av: "https://avatar.iran.liara.run/public/2" },
    { name: "Naufal", text: "Packaging sangat rapi.", av: "https://avatar.iran.liara.run/public/3" },
    { name: "Wulan", text: "Minumannya seger pol!", av: "https://avatar.iran.liara.run/public/4" },
    { name: "Farid", text: "Harga ramah kantong mahasiswa.", av: "https://avatar.iran.liara.run/public/5" },
  ];

  return (
    <div className="bg-[#151521] text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative py-20 px-6 flex flex-col items-center text-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3e76f6] rounded-full blur-[150px] opacity-10"></div>
        <div className="max-w-4xl relative z-10">
          <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
            Cita Rasa <span className="bg-gradient-to-r from-[#ac57f1] to-[#3e76f6] bg-clip-text text-transparent">Nusantara</span>
          </h1>
          <p className="text-[#acacac] text-lg mb-10">SedapHub menyajikan kuliner autentik dengan standar kelas dunia.</p>
          
          <div className="bg-[#242435]/60 backdrop-blur-md p-2 rounded-2xl border border-[#ffffff14] flex flex-col md:flex-row gap-2 max-w-2xl mx-auto shadow-2xl">
            <div className="flex items-center flex-1 px-4 border-b md:border-b-0 md:border-r border-[#ffffff14]">
              <FaSearch className="text-[#3e76f6] mr-2" />
              <input type="text" placeholder="Cari menu..." className="bg-transparent py-4 w-full focus:outline-none" />
            </div>
            <button className="bg-gradient-to-r from-[#ac57f1] to-[#3e76f6] px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all">
              Cari Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 px-6 md:px-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <div key={i} className={`p-8 rounded-3xl border border-[#ffffff14] bg-gradient-to-br ${cat.grad} hover:-translate-y-2 transition-all cursor-pointer`}>
            <div className="text-4xl mb-4">{cat.icon}</div>
            <h3 className="font-bold text-lg">{cat.name}</h3>
            <p className="text-[#acacac] text-xs font-bold tracking-widest">{cat.count}</p>
          </div>
        ))}
      </section>

      {/* FEATURED MENU (PRODUK UNGGULAN - 30 Poin) */}
      <section className="py-20 px-6 md:px-20 bg-[#1c1c2b]">
        <h2 className="text-3xl font-black mb-12 italic">Menu <span className="text-[#3e76f6]">Populer</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredMenu.map((menu) => (
            <div key={menu.id} className="bg-[#242435] p-5 rounded-[2.5rem] border border-[#ffffff0a] group hover:border-[#3e76f666] transition-all">
              <img src={menu.img} className="w-full h-52 object-cover rounded-[2rem] mb-6 group-hover:scale-105 transition-all" alt={menu.name} />
              <h4 className="font-bold text-xl mb-4">{menu.name}</h4>
              <div className="flex justify-between items-center border-t border-[#ffffff0a] pt-4">
                <span className="text-[#3e76f6] font-black text-xl">{menu.price}</span>
                <button className="bg-[#ffffff0a] px-5 py-2 rounded-xl text-xs font-bold hover:bg-white hover:text-black transition-all">PESAN</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS (ULASAN PENGGUNA - 20 Poin) */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-3xl font-black mb-12 text-center italic">Apa Kata <span className="text-[#ac57f1]">Mereka?</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#242435] p-6 rounded-2xl border border-[#ffffff14] text-center hover:scale-105 transition-all">
              <img src={t.av} className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-[#ac57f1]" alt={t.name} />
              <h5 className="font-bold text-sm mb-2">{t.name}</h5>
              <p className="text-[11px] text-[#acacac] italic leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}