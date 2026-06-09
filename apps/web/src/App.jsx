import React, { useState, useEffect } from 'react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Navigation Bar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-white shadow-xl' : 'bg-surface/80 backdrop-blur-md shadow-lg'}`}>
        <nav className="flex justify-between items-center px-md py-base w-full max-w-max-width mx-auto">
          <div className="text-headline-md font-headline-md font-bold text-primary">DriveEase</div>
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-lg">
            <a className="font-body-md text-body-md text-primary border-b-2 border-primary pb-1 transition-colors" href="#armada">Armada</a>
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Riwayat Sewa</a>
          </div>
          <div className="flex items-center space-x-md">
            <button className="hidden md:flex items-center space-x-xs text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">account_circle</span>
              <span className="font-label-md text-label-md">Profile</span>
            </button>
            <button className="md:hidden text-primary">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="pt-[64px]">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          {/* Background Image with Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" alt="A premium high-speed highway scene at dusk with blurred motion lights of luxury cars passing by. The overall atmosphere is sophisticated and corporate, utilizing deep blue tones and sharp cinematic lighting. The image captures a sense of modern mobility and elite travel, perfectly aligned with a professional car rental brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM8Qa8imZ4CafnOvc5zR8KUq22Z08qh6ZParxTHWCKg9s0rr46NUJASBdBAxbgA-D2NBFigZpYbBcOSnDJPz_zmywrUc6Eipgiujf3I4dTu8ySwLMfp6Xg-VBPxBryNBaRPgOfgGNFFJ4QpG3xWIPWdsyo98jlEa3nBlxJWBJjWh5q6ximpS8Fpv_juFnPu3MZ0zLjxMGPHMCPgqYtAEnzdRsE--O9syCpg9te4z80slro3sloABkJQOVmiCfeV9MKK7cUGrQtQdE"/>
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          {/* Content */}
          <div className="relative z-10 w-full max-w-max-width mx-auto px-md grid lg:grid-cols-2 gap-lg items-center">
            <div className="text-white space-y-md">
              <h1 className="font-display-lg text-display-lg md:text-display-lg max-w-xl leading-tight">
                Sewa Mobil Mudah, Cepat, dan Terpercaya
              </h1>
              <p className="font-body-lg text-body-lg text-white/90 max-w-lg">
                Nikmati perjalanan premium dengan armada terbaru dan layanan pelanggan 24/7. DriveEase hadir untuk menemani setiap kilometer petualangan Anda.
              </p>
              <div className="flex flex-wrap gap-md pt-base">
                <a className="bg-white text-primary px-xl py-md rounded-lg font-button text-button hover:bg-surface-container-low transition-all duration-300 transform active:scale-95 shadow-lg" href="#armada">
                  Lihat Armada
                </a>
                <a className="border-2 border-white text-white px-xl py-md rounded-lg font-button text-button hover:bg-white/10 transition-all duration-300 transform active:scale-95 backdrop-blur-sm" href="#">
                  Masuk Sekarang
                </a>
              </div>
            </div>
            {/* Floating Booking Widget (Visual Only) */}
            <div className="hidden lg:block">
              <div className="glass-card p-lg rounded-xl shadow-2xl space-y-md">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Cari Mobil Impian</h3>
                <div className="grid grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant">Lokasi Penjemputan</label>
                    <div className="flex items-center p-base bg-white border border-outline-variant rounded-lg">
                      <span className="material-symbols-outlined text-primary mr-xs">location_on</span>
                      <input className="bg-transparent border-none outline-none focus:ring-0 text-body-sm w-full" placeholder="Kota atau Bandara" type="text" />
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant">Tanggal Sewa</label>
                    <div className="flex items-center p-base bg-white border border-outline-variant rounded-lg">
                      <span className="material-symbols-outlined text-primary mr-xs">calendar_today</span>
                      <input className="bg-transparent border-none outline-none focus:ring-0 text-body-sm w-full" placeholder="Pilih Tanggal" type="text" />
                    </div>
                  </div>
                </div>
                <button className="w-full bg-primary text-on-primary py-md rounded-lg font-button text-button shadow-md hover:brightness-110 transition-all">
                  Cari Sekarang
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-xl bg-surface-container-low">
          <div className="max-w-max-width mx-auto px-md">
            <div className="text-center mb-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Mengapa Memilih DriveEase?</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Layanan penyewaan kendaraan dengan standar kelas dunia.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-lg">
              {/* Feature 1 */}
              <div className="bg-white p-lg rounded-xl border border-outline-variant hover:border-primary transition-colors group">
                <div className="w-16 h-16 bg-primary-fixed rounded-lg flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-xs">Booking Mudah</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Sistem pemesanan online 24 jam dengan konfirmasi instan tanpa ribet.</p>
              </div>
              {/* Feature 2 */}
              <div className="bg-white p-lg rounded-xl border border-outline-variant hover:border-primary transition-colors group">
                <div className="w-16 h-16 bg-secondary-fixed rounded-lg flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary text-3xl">directions_car</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-xs">Armada Terawat</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Seluruh kendaraan kami melewati inspeksi berkala untuk keamanan perjalanan Anda.</p>
              </div>
              {/* Feature 3 */}
              <div className="bg-white p-lg rounded-xl border border-outline-variant hover:border-primary transition-colors group">
                <div className="w-16 h-16 bg-primary-fixed rounded-lg flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl">bolt</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-xs">Proses Cepat</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Pengambilan dan pengembalian unit dilakukan hanya dalam waktu kurang dari 15 menit.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Armada Populer Section */}
        <section className="py-xl bg-surface" id="armada">
          <div className="max-w-max-width mx-auto px-md">
            <div className="flex justify-between items-end mb-lg">
              <div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">Armada Populer</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Pilihan kendaraan terfavorit pelanggan kami bulan ini.</p>
              </div>
              <a className="text-primary font-button text-button flex items-center hover:underline" href="#">
                Lihat Semua <span className="material-symbols-outlined ml-xs">arrow_forward</span>
              </a>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {/* Featured Car Card */}
              <div className="bg-white rounded-xl overflow-hidden car-card-shadow transition-all group border border-outline-variant">
                <div className="aspect-[1.79] bg-surface-container overflow-hidden">
                  <img alt="Toyota Avanza 2024" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8FKb8mg8paFegXqopyZAyVnIlBqYUfS9AFR3siGfPKIsfr1TxsOkArT_yOydt2zfzmeHLCxPT2Dc0bpjkgE2XngbAg5g6YuulhO-euCCFX9i0ZMwheQcLfj5nRmWEm_eEftSe0ontrqD-acySXlPvpou4tK5T7twjzAUvA44E9jBy23lsCTXQIOTVEWy8IblnopmvLp-ng2oks_hu_2HJ7k1HGdD2F4owM2Lc0mvNZ0vIl0xNUPvqzVBVYu5AkrK_FnE38fWaglk"/>
                </div>
                <div className="p-md space-y-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Toyota Avanza 2024</h3>
                      <span className="inline-flex items-center px-base py-xs rounded-full bg-green-100 text-green-700 font-label-md text-[12px] mt-xs">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-xs"></span> Tersedia
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-headline-sm text-headline-sm text-primary">Rp 450rb</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">/ hari</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-xs pt-base border-t border-outline-variant">
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">group</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">7 Kursi</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Manual</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">local_gas_station</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Bensin</span>
                    </div>
                  </div>
                  <div className="flex gap-md pt-xs">
                    <button className="flex-1 bg-primary text-on-primary py-base rounded-lg font-button text-button hover:brightness-110 transition-all">
                      Sewa Sekarang
                    </button>
                    <button className="px-md py-base border border-primary text-primary rounded-lg font-button text-button hover:bg-primary-fixed transition-colors">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
              {/* Repeatable Item 2 (Mock) */}
              <div className="bg-white rounded-xl overflow-hidden car-card-shadow transition-all group border border-outline-variant">
                <div className="aspect-[1.79] bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="A clean, studio-shot portrait of a modern black SUV, possibly a luxury crossover. The lighting is crisp and highlights the sleek lines of the vehicle against a soft grey background. The car looks polished and new, conveying a sense of premium status and high-end automotive quality, perfect for a high-tier rental category." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBikyyNrgFNhpCWMvEVNpmcdKk5x07ONrW7i0EjwVsLeeNHByF1FeZLsIQ7EOwGNEHE2k5AQGzbGlPOOmwyFbXVi9iLchedeEVS5kJr7gdw26GIJVoNCjdSzGNrtk50FCDxW-U5pJroCHnNNz1SJyb4TpeGeFbJtoetSYGcGrYb6c2j6IoJdGxfx6LxrdZdkhrXRCXS2Tq2xjg4SnGT9squpOkps2c6sPGmVlaZRbjhILenu7lXTvMaH3i7MjRu1vfi0CyAbDJrRw0"/>
                </div>
                <div className="p-md space-y-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Mitsubishi Xpander</h3>
                      <span className="inline-flex items-center px-base py-xs rounded-full bg-slate-100 text-slate-700 font-label-md text-[12px] mt-xs">
                        <span className="w-2 h-2 bg-slate-400 rounded-full mr-xs"></span> Terpesan
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-headline-sm text-headline-sm text-primary">Rp 500rb</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">/ hari</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-xs pt-base border-t border-outline-variant">
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">group</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">7 Kursi</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Matic</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">local_gas_station</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Bensin</span>
                    </div>
                  </div>
                  <div className="flex gap-md pt-xs">
                    <button className="flex-1 bg-primary/50 cursor-not-allowed text-on-primary py-base rounded-lg font-button text-button">
                      Penuh
                    </button>
                    <button className="px-md py-base border border-primary text-primary rounded-lg font-button text-button hover:bg-primary-fixed transition-colors">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
              {/* Repeatable Item 3 (Mock) */}
              <div className="bg-white rounded-xl overflow-hidden car-card-shadow transition-all group border border-outline-variant">
                <div className="aspect-[1.79] bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="An elegant luxury sedan in metallic blue parked in a modern architectural setting. The sharp angles of the building in the background contrast with the fluid curves of the car. The lighting is natural but dramatic, emphasizing the premium finish and professional grade of the vehicle. It represents high-end corporate rental options." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0rb6b8Z2dz600gkfWV09zJ-EUELVy0s4XiMNJsPwZYAYAHCilEKjuUNv7WbWHC5K73tipanPaRO6h1UBcjz_kTovrcCd220sB1emCj3-NyxIP0pqBVpSaxdLXlp_vz3jzMI7YBs725XeQrS4ujxOk-eRKmB6gtZ8Al6JQhwGjI-uxnnbaH1CoFC6ZGOdcbqZSdqag9gAEAq8U3PnF2yyKtWSGTb6q_Pkw7Rf5_COtJj4prlX3qztF42FSu6o-IlBJaGL-_9J3Nqc"/>
                </div>
                <div className="p-md space-y-md">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Honda Civic RS</h3>
                      <span className="inline-flex items-center px-base py-xs rounded-full bg-green-100 text-green-700 font-label-md text-[12px] mt-xs">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-xs"></span> Tersedia
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-headline-sm text-headline-sm text-primary">Rp 1.2jt</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">/ hari</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-xs pt-base border-t border-outline-variant">
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">group</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">5 Kursi</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Matic</span>
                    </div>
                    <div className="flex flex-col items-center space-y-xs">
                      <span className="material-symbols-outlined text-on-surface-variant">local_gas_station</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Turbo</span>
                    </div>
                  </div>
                  <div className="flex gap-md pt-xs">
                    <button className="flex-1 bg-primary text-on-primary py-base rounded-lg font-button text-button hover:brightness-110 transition-all">
                      Sewa Sekarang
                    </button>
                    <button className="px-md py-base border border-primary text-primary rounded-lg font-button text-button hover:bg-primary-fixed transition-colors">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-xl bg-primary">
          <div className="max-w-max-width mx-auto px-md text-center text-white space-y-md">
            <h2 className="font-headline-lg text-headline-lg">Siap Memulai Perjalanan Anda?</h2>
            <p className="font-body-lg text-body-lg opacity-90 max-w-2xl mx-auto">Gabung dengan ribuan pelanggan puas lainnya dan rasakan kemudahan sewa mobil bersama DriveEase hari ini.</p>
            <div className="pt-md">
              <button className="bg-white text-primary px-xl py-md rounded-lg font-button text-button hover:scale-105 transition-transform shadow-xl">
                Daftar Akun Gratis
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-highest border-t border-outline-variant">
        <div className="w-full py-lg px-md flex flex-col md:flex-row justify-between items-start max-w-max-width mx-auto gap-lg">
          <div className="space-y-md md:max-w-xs">
            <div className="font-headline-sm text-headline-sm font-bold text-primary">DriveEase</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Penyedia jasa rental mobil terpercaya dengan pilihan armada terlengkap untuk kebutuhan personal maupun bisnis Anda.</p>
            <div className="flex space-x-md">
              <a className="text-primary hover:opacity-80 transition-opacity" href="#">
                <span className="material-symbols-outlined">face_nod</span>
              </a>
              <a className="text-primary hover:opacity-80 transition-opacity" href="#">
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-lg flex-1">
            <div className="space-y-sm">
              <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">Perusahaan</h4>
              <nav className="flex flex-col space-y-xs">
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary underline transition-colors" href="#">Tentang Kami</a>
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary underline transition-colors" href="#">Syarat & Ketentuan</a>
              </nav>
            </div>
            <div className="space-y-sm">
              <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">Layanan</h4>
              <nav className="flex flex-col space-y-xs">
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary underline transition-colors" href="#">Pusat Bantuan</a>
                <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary underline transition-colors" href="#">Kontak</a>
              </nav>
            </div>
            <div className="space-y-sm col-span-2 sm:col-span-1">
              <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider">Kantor Pusat</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Jl. Sudirman No. 123<br/>Jakarta Selatan, Indonesia<br/>+62 21 5555 1234</p>
            </div>
          </div>
        </div>
        <div className="max-w-max-width mx-auto px-md py-md border-t border-outline-variant flex flex-col md:flex-row justify-between items-center">
          <p className="font-body-sm text-body-sm text-on-surface-variant opacity-80">© 2024 DriveEase. All rights reserved.</p>
          <div className="flex space-x-md mt-base md:mt-0">
            <span className="material-symbols-outlined text-on-surface-variant opacity-50">payments</span>
            <span className="material-symbols-outlined text-on-surface-variant opacity-50">account_balance</span>
            <span className="material-symbols-outlined text-on-surface-variant opacity-50">credit_card</span>
          </div>
        </div>
      </footer>

      {/* Mobile Booking Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white p-base flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.05)] border-t border-outline-variant z-40">
        <div>
          <p className="font-label-md text-[10px] text-on-surface-variant uppercase">Mulai Dari</p>
          <p className="font-headline-sm text-primary">Rp 450rb<span className="text-body-sm text-on-surface-variant">/hari</span></p>
        </div>
        <button className="bg-primary text-on-primary px-xl py-base rounded-lg font-button text-button shadow-md">
          Pesan Sekarang
        </button>
      </div>
    </>
  );
}

export default App;
