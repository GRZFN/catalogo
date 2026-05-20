// src/App.jsx

import heroImg from "./assets/hero.png";

export default function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* NAVBAR */}
      <nav className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-wide">
            TUDO<span className="text-yellow-400">.</span>
          </h1>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#" className="hover:text-yellow-400 transition">
              Inicio
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Características
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Especificaciones
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Contacto
            </a>
          </div>

          <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition">
            Comprar
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700/30 via-slate-950 to-black"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* INFO */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full border border-blue-500 bg-blue-500/10 text-blue-300 text-sm mb-6">
              Samsung Galaxy A55 5G
            </span>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8">
              Potencia y diseño
              <span className="text-yellow-400 block">
                en equilibrio perfecto
              </span>
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-10">
              Un smartphone premium diseñado para productividad, entretenimiento
              y rendimiento diario con batería de larga duración y experiencia
              visual superior.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-4 rounded-2xl transition">
                Comprar Ahora
              </button>

              <button className="border border-slate-700 hover:border-white px-8 py-4 rounded-2xl transition">
                Ver Más
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-5 mt-14">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-3xl font-black text-yellow-400">120Hz</h3>
                <p className="text-slate-500 text-sm mt-1">Super AMOLED</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-3xl font-black text-yellow-400">5000</h3>
                <p className="text-slate-500 text-sm mt-1">mAh batería</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-3xl font-black text-yellow-400">50MP</h3>
                <p className="text-slate-500 text-sm mt-1">Cámara IA</p>
              </div>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative flex justify-center">
            <div className="absolute w-[400px] h-[400px] bg-blue-600 blur-[120px] opacity-30 rounded-full"></div>

            <img
              src={heroImg}
              alt="Samsung Galaxy A55"
              className="relative w-[320px] lg:w-[430px] drop-shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">
            Características Principales
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto">
            Tecnología premium para usuarios exigentes y productividad diaria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition">
            <div className="text-5xl mb-5">⚡</div>

            <h3 className="text-2xl font-bold mb-4">Rendimiento</h3>

            <p className="text-slate-500 leading-relaxed">
              Procesador Exynos 1480 optimizado para multitarea y alto
              rendimiento.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-yellow-400 transition">
            <div className="text-5xl mb-5">🔋</div>

            <h3 className="text-2xl font-bold mb-4">Batería</h3>

            <p className="text-slate-500 leading-relaxed">
              5.000 mAh para una jornada completa incluso en uso intensivo.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-pink-500 transition">
            <div className="text-5xl mb-5">📸</div>

            <h3 className="text-2xl font-bold mb-4">Cámara</h3>

            <p className="text-slate-500 leading-relaxed">
              Captura imágenes premium con cámara principal de 50 MP y selfie de
              32 MP.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-green-500 transition">
            <div className="text-5xl mb-5">🛡️</div>

            <h3 className="text-2xl font-bold mb-4">Seguridad</h3>

            <p className="text-slate-500 leading-relaxed">
              Protección IP67 y Samsung Knox para máxima seguridad y
              durabilidad.
            </p>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
              Especificaciones
            </h2>

            <p className="text-slate-500">
              Todo lo que necesitas en un solo dispositivo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["Pantalla", '6.6" Super AMOLED FHD+'],
              ["Procesador", "Exynos 1480"],
              ["RAM", "8GB"],
              ["Almacenamiento", "256GB"],
              ["Cámara Principal", "50MP"],
              ["Cámara Frontal", "32MP"],
              ["Batería", "5.000mAh"],
              ["Seguridad", "Samsung Knox"],
            ].map(([title, value]) => (
              <div
                key={title}
                className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5"
              >
                <span className="text-slate-400">{title}</span>

                <span className="font-bold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-[40px] p-12 lg:p-20 text-center">
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            Vive la experiencia Galaxy
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            Diseño premium, rendimiento potente y seguridad avanzada en un solo
            smartphone.
          </p>

          <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-black px-10 py-5 rounded-2xl text-lg transition">
            Comprar Samsung Galaxy A55
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-black mb-4">
              TUDO<span className="text-yellow-400">.</span>
            </h3>

            <p className="text-slate-500 leading-relaxed">
              Tecnología premium para productividad, entretenimiento y estilo de
              vida moderno.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Navegación</h4>

            <div className="flex flex-col gap-3 text-slate-500">
              <a href="#" className="hover:text-white transition">
                Inicio
              </a>

              <a href="#" className="hover:text-white transition">
                Características
              </a>

              <a href="#" className="hover:text-white transition">
                Especificaciones
              </a>

              <a href="#" className="hover:text-white transition">
                Contacto
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Producto</h4>

            <div className="flex flex-col gap-3 text-slate-500">
              <p>Galaxy A55 5G</p>
              <p>Samsung Knox</p>
              <p>IP67</p>
              <p>Super AMOLED 120Hz</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-600 text-sm">
          © 2026 TUDO — Landing Page Concept
        </div>
      </footer>
    </div>
  );
}