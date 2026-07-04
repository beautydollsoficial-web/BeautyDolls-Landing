import React, { useState, useEffect } from 'react';
import { ChevronDown, Check, Star, Zap, Users, TrendingUp } from 'lucide-react';

export default function BeautyDollsLanding() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-gray-900 overflow-hidden">
      {/* HEADER/NAV */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl">Beauty Dolls</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition"
            >
              Características
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition"
            >
              Planes
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition"
            >
              Preguntas
            </button>
          </nav>
          <button
            onClick={() => scrollToSection('hero')}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition transform hover:-translate-y-0.5"
          >
            Comenzar Gratis
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Organiza tu salón.{' '}
                <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  Multiplica ingresos.
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                La plataforma que usan emprendedoras beauty para gestionar turnos,
                afiliaciones y capacitaciones. Todo en un lugar. Automatizado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('cta')}
                className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Comienza 7 Días Gratis
                <ChevronDown size={20} className="rotate-90" />
              </button>
              <button className="border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:border-gray-400 transition">
                Ver Demo
              </button>
            </div>

            <p className="text-sm text-gray-500">
              ✓ Sin tarjeta de crédito &nbsp;&nbsp;&nbsp; ✓ Acceso completo &nbsp;&nbsp;&nbsp; ✓ Cancelable en cualquier momento
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl blur-3xl opacity-40"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-gray-500 text-sm">Turnos Confirmados</p>
                    <p className="text-3xl font-bold">+45%</p>
                  </div>
                  <TrendingUp className="text-green-500" size={32} />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="text-green-500" size={20} />
                    <span className="text-gray-700">Agenda inteligente</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="text-green-500" size={20} />
                    <span className="text-gray-700">Afiliación automática</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="text-green-500" size={20} />
                    <span className="text-gray-700">Cursos online</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="text-green-500" size={20} />
                    <span className="text-gray-700">Reportes en tiempo real</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA/SOLUCIÓN */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">¿Te pasa esto?</h2>
            <p className="text-xl text-gray-600">
              Los problemas que todas enfrentan (y que resolvemos)
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">❌</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Caos en WhatsApp</h3>
              <p className="text-gray-600">
                50 mensajes sin leer, clientes confundidas, turnos olvidados.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">❌</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Cancelaciones constantes</h3>
              <p className="text-gray-600">
                60% se olvida del turno. Sin recordatorios, pierden dinero.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">❌</span>
              </div>
              <h3 className="text-xl font-bold mb-3">No sabes cuánto ganas</h3>
              <p className="text-gray-600">
                Anotaciones en papel, números en la cabeza, cero clarity.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">❌</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Querés vender cursos pero...</h3>
              <p className="text-gray-600">
                ¿Dónde los subo? ¿Cómo cobra? ¿Cómo envío el kit? Mucho trabajo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUCIÓN */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Beauty Dolls: Tu salón en automático</h2>
            <p className="text-xl text-gray-600">
              Creada por emprendedoras beauty PARA emprendedoras beauty
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group">
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 mb-4 group-hover:shadow-lg transition">
                <Zap className="text-pink-500 mb-4" size={32} />
                <h3 className="text-lg font-bold mb-2">Agenda Inteligente</h3>
                <p className="text-gray-600 text-sm">
                  Recordatorios automáticos que evitan cancelaciones. -70% no shows.
                </p>
              </div>
              <p className="text-pink-500 font-semibold text-sm">+ 200 USD/mes extra</p>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-4 group-hover:shadow-lg transition">
                <Users className="text-blue-500 mb-4" size={32} />
                <h3 className="text-lg font-bold mb-2">Afiliación Automática</h3>
                <p className="text-gray-600 text-sm">
                  10% comisión para quien te refiere. Todo sin administrativo.
                </p>
              </div>
              <p className="text-blue-500 font-semibold text-sm">+ 300-500 USD/mes</p>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 mb-4 group-hover:shadow-lg transition">
                <Star className="text-purple-500 mb-4" size={32} />
                <h3 className="text-lg font-bold mb-2">Cursos & Kits</h3>
                <p className="text-gray-600 text-sm">
                  Vende capacitaciones online. Entrega automática de materiales.
                </p>
              </div>
              <p className="text-purple-500 font-semibold text-sm">+ 500-2000 USD/mes</p>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-4 group-hover:shadow-lg transition">
                <TrendingUp className="text-green-500 mb-4" size={32} />
                <h3 className="text-lg font-bold mb-2">Reportes Reales</h3>
                <p className="text-gray-600 text-sm">
                  Datos en tiempo real. Sabe exactamente cuánto ganas hoy.
                </p>
              </div>
              <p className="text-green-500 font-semibold text-sm">Control total</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Planes que crecen con vos</h2>
            <p className="text-xl text-gray-600">
              Comienza con Básico, escala a Pro cuando estés lista
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* PLAN BÁSICO */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition">
              <div className="p-8 border-b border-gray-200">
                <h3 className="text-2xl font-bold mb-2">Básico</h3>
                <p className="text-gray-600 text-sm mb-4">Para empezar a organizar</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$25</span>
                  <span className="text-gray-600">/mes</span>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <button className="w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
                  Comenzar Gratis
                </button>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Gestión de turnos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Afiliación (10% comisión)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Hasta 200 clientes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Recordatorios automáticos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Soporte por email</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-gray-300 rounded flex-shrink-0" />
                    <span className="text-sm text-gray-500">Hosting de cursos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PLAN PRO */}
            <div className="md:scale-105 bg-white rounded-2xl shadow-xl border-2 border-pink-500 overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 text-center font-bold">
                ⭐ MÁS POPULAR
              </div>
              <div className="p-8 border-b border-gray-200">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <p className="text-gray-600 text-sm mb-4">Todo para crecer</p>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-gray-600">/mes</span>
                </div>
                <p className="text-sm text-green-600 font-semibold">
                  Ahorra 20% pagando anual
                </p>
              </div>
              <div className="p-8 space-y-4">
                <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition">
                  Comenzar Gratis
                </button>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm font-semibold">TODO lo del Básico +</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Hosting de cursos (ilimitado)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Entregas de kits digitales</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Hasta 500 clientes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Reportes de ganancias</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Soporte prioritario</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Integraciones adicionales</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PLAN ENTERPRISE */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition">
              <div className="p-8 border-b border-gray-200">
                <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                <p className="text-gray-600 text-sm mb-4">Para empresas grandes</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$99</span>
                  <span className="text-gray-600">/mes</span>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <button className="w-full border-2 border-gray-300 text-gray-900 py-3 rounded-lg font-semibold hover:border-gray-400 transition">
                  Solicitar Demo
                </button>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm font-semibold">TODO lo del Pro +</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Usuarios múltiples (staff)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">API para integraciones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Consultoría mensual</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">Soporte VIP 24/7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-sm">SLA garantizado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center border border-blue-200">
            <p className="text-sm text-gray-600 mb-2">✓ Todos los planes incluyen</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-gray-700">
              <span>7 días gratis sin tarjeta</span>
              <span>•</span>
              <span>Multiidioma (ES, EN, PT)</span>
              <span>•</span>
              <span>Stripe + MercadoPago</span>
              <span>•</span>
              <span>Upgrade/downgrade flexible</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Lo que dicen nuestras clientes</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Pasé de 5 clientes a 15 en un mes. La afiliación automática cambió mi negocio completamente."
              </p>
              <div>
                <p className="font-bold text-gray-900">María</p>
                <p className="text-sm text-gray-600">Peluquería "María's Salon" - Buenos Aires</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Ahora hago cursos online y gano $800 USD extra cada mes. Sin Beauty Dolls, esto no sería posible."
              </p>
              <div>
                <p className="font-bold text-gray-900">Gabriela</p>
                <p className="text-sm text-gray-600">Cosmetóloga - Argentina</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "El tiempo que ahorro en organización, lo invierto en ganar más dinero. Imprescindible."
              </p>
              <div>
                <p className="font-bold text-gray-900">Laura</p>
                <p className="text-sm text-gray-600">Estética Completa - Argentina</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL - FORMULARIO */}
      <section id="cta" className="py-20 bg-gradient-to-br from-pink-500 to-rose-500 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">¿Listo para cambiar tu negocio?</h2>
            <p className="text-xl text-white text-opacity-90">
              Miles de emprendedoras beauty ya confían en Beauty Dolls.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <form
              action="https://formspree.io/f/xyzaiqyp"
              method="POST"
              className="space-y-6"
            >
              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  Tu nombre completo
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="María García"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  Tu email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="maria@gmail.com"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  Tu teléfono WhatsApp
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+54 9 11 XXXX XXXX"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  ¿Qué plan te interesa?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="plan"
                      value="Básico - $25/mes"
                      defaultChecked
                      className="w-4 h-4 text-pink-500 cursor-pointer"
                    />
                    <span className="ml-3 text-gray-900">
                      Básico - $25/mes (Turnos + Afiliación)
                    </span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="plan"
                      value="Pro - $49/mes"
                      className="w-4 h-4 text-pink-500 cursor-pointer"
                    />
                    <span className="ml-3 text-gray-900 font-semibold">
                      Pro - $49/mes ⭐ (Turnos + Cursos + Afiliación)
                    </span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="plan"
                      value="Enterprise - $99/mes"
                      className="w-4 h-4 text-pink-500 cursor-pointer"
                    />
                    <span className="ml-3 text-gray-900">
                      Enterprise - $99/mes (Todo + Soporte VIP)
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2">
                  ¿Qué servicio ofreces? (opcional)
                </label>
                <input
                  type="text"
                  name="service"
                  placeholder="Ej: Peluquería, Estética, Manicura"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 text-gray-900"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  ✓ <span className="font-semibold">7 días completamente gratis</span> - Sin tarjeta de crédito
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  ✓ Acceso completo a todas las features del plan elegido
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  ✓ Soporte en español incluido
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                Quiero Comenzar los 7 Días Gratis
              </button>

              <p className="text-center text-sm text-gray-600">
                Recibirás un email con tu link de acceso en los próximos 5 minutos.
                <br />
                Si no lo ves, revisa tu carpeta de spam.
              </p>
            </form>
          </div>

          <p className="text-center text-white text-opacity-80 text-sm mt-8">
            Soporte en español incluido • Cancelable en cualquier momento
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Preguntas Frecuentes</h2>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Necesito tarjeta de crédito para el trial?
              </h3>
              <p className="text-gray-600">
                No. Los 7 primeros días son completamente gratis sin necesidad de datos de pago.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Puedo cambiar de plan cuando quiera?
              </h3>
              <p className="text-gray-600">
                Sí. Upgrade o downgrade en cualquier momento. Los cambios toman efecto inmediatamente.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Qué pasa si dejo de pagar?
              </h3>
              <p className="text-gray-600">
                Tu acceso se pausa (no se borra). Si vuelves a pagar, tus datos siguen ahí.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Cuánto tiempo tarda en aprender a usarla?
              </h3>
              <p className="text-gray-600">
                30 minutos máximo. La interfaz es muy intuitiva. Hay tutoriales para cada feature.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Es segura mi información?
              </h3>
              <p className="text-gray-600">
                100%. Usamos encriptación de nivel bancario. Tus datos son tuyos, jamás los vendemos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-3">
                ¿Hay soporte técnico?
              </h3>
              <p className="text-gray-600">
                Sí. Email, WhatsApp, y desde el Plan Pro tienes soporte prioritario en español.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">B</span>
                </div>
                <span className="font-bold text-white">Beauty Dolls</span>
              </div>
              <p className="text-sm">La plataforma para emprendedoras beauty</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Producto</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition">Características</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Planes</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Empresa</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition">Privacidad</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Síguenos</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">WhatsApp</a></li>
                <li><a href="#" className="hover:text-white transition">TikTok</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2026 Beauty Dolls. Creada con ❤️ para emprendedoras beauty.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
