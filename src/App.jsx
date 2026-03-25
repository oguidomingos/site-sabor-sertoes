import { useState } from 'react'

const BASE = '/site-sabor-sertoes'

const RESTAURANT = {
  name: 'Sabor dos Sertoes',
  tagline: 'O autentico sabor do sertao nordestino em Ceilandia',
  rating: 4.7,
  reviewCount: 679,
  phone: '(61) 3371-2910',
  whatsapp: '556133712910',
  address: 'St. M QNM 5 Casa 01 - Ceilandia, Brasilia - DF, 72215-065',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.8!2d-48.1!3d-15.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935bcdb38e0e7c5f%3A0x0!2sSabor+dos+Sert%C3%B5es!5e0!3m2!1spt-BR!2sbr',
  mapsLink: 'https://www.google.com/maps/place/Sabor+dos+Sert%C3%B5es/',
}

const SPECIALTIES = [
  {
    title: 'Carne de Sol',
    desc: 'O prato mais iconioco do sertao: carne de sol na manteiga de garrafa, servida com macaxeira frita, feijao verde e vinagrete.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: 'Baiao de Dois',
    desc: 'Arroz cozido junto com feijao de corda, queijo coalho, nata e temperos nordestinos. A receita que alimenta o sertanejo ha geracoes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12" />
      </svg>
    ),
  },
  {
    title: 'Buchada e Sarapatel',
    desc: 'Receitas tradicionais da culinaria sertaneja, preparadas com temperos artesanais e o capricho que so o nordeste sabe fazer.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    title: 'Macaxeira e Tapioca',
    desc: 'Macaxeira cozida, frita ou na escondidinho. Tapioca recheada com queijo coalho, carne seca e manteiga de garrafa.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 5.61a1.518 1.518 0 01-2.068 1.79l-3.98-1.99a1.518 1.518 0 00-1.307 0l-3.98 1.99a1.518 1.518 0 01-2.069-1.79l1.4-5.61" />
      </svg>
    ),
  },
]

const GALLERY = [
  { src: `${BASE}/photos/food01.jpg`, alt: 'Prato do Sabor dos Sertoes', label: 'Prato da Casa' },
  { src: `${BASE}/photos/food02.jpg`, alt: 'Refeicao completa nordestina', label: 'Refeicao Nordestina' },
  { src: `${BASE}/photos/food03.jpg`, alt: 'Pratos servidos no restaurante', label: 'Sabores do Sertao' },
  { src: `${BASE}/photos/interior01.jpg`, alt: 'Interior do restaurante Sabor dos Sertoes', label: 'Nosso Espaco' },
  { src: `${BASE}/photos/interior02.jpg`, alt: 'Decoracao rustica do restaurante', label: 'Ambiente Rustico' },
  { src: `${BASE}/photos/interior03.jpg`, alt: 'Ambiente acolhedor do Sabor dos Sertoes', label: 'Conforto Sertanejo' },
  { src: `${BASE}/photos/drinks01.jpg`, alt: 'Bebidas e acompanhamentos', label: 'Bebidas' },
  { src: `${BASE}/photos/food04.jpg`, alt: 'Sobremesa nordestina', label: 'Sobremesas' },
  { src: `${BASE}/photos/general01.jpg`, alt: 'Fachada do Sabor dos Sertoes', label: 'Fachada' },
]

const REVIEWS = [
  {
    name: 'Amanda R.',
    rating: 5,
    text: 'A melhor comida nordestina de Ceilandia! A carne de sol e simplesmente perfeita, derrete na boca. O baiao de dois e de chorar de tao bom. Ambiente acolhedor e atendimento nota 10.',
  },
  {
    name: 'Marcos V.',
    rating: 5,
    text: 'Frequento toda semana. Comida de qualidade, preco justo e tempero que lembra a cozinha da minha avo no interior. A macaxeira frita e viciante. Recomendo demais!',
  },
  {
    name: 'Patricia L.',
    rating: 5,
    text: 'Levei a familia toda e todos adoraram. Porcoes generosas, sabor autentico do sertao. O escondidinho de carne seca e imperdivel. Com certeza voltaremos!',
  },
  {
    name: 'Roberto S.',
    rating: 4,
    text: 'Comida caseira de verdade. O tempero nordestino e incomparavel. Fui pelo Google Maps por causa das avaliacoes e nao me arrependi. Virei cliente fiel.',
  },
]

const MENU_ITEMS = [
  { category: 'Pratos Principais', items: ['Carne de sol na manteiga de garrafa', 'Baiao de dois completo', 'Buchada de bode', 'Sarapatel nordestino', 'Escondidinho de carne seca', 'Galinha caipira guisada'] },
  { category: 'Acompanhamentos', items: ['Macaxeira frita', 'Feijao verde', 'Arroz de leite', 'Vinagrete nordestino', 'Farofa de cebola', 'Pirão de queijo coalho'] },
  { category: 'Petiscos', items: ['Tapioca recheada', 'Queijo coalho na brasa', 'Pasteizinhos de carne seca', 'Croquete de macaxeira'] },
  { category: 'Bebidas', items: ['Suco de cajá', 'Suco de acerola', 'Cajuina', 'Refrigerante', 'Cerveja artesanal', 'Agua de coco'] },
]

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i <= rating ? 'text-terra-400' : 'text-earth-700'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function WhatsAppButton({ className = '', children, size = 'lg' }) {
  const sizeClasses = size === 'lg'
    ? 'px-8 py-4 text-lg'
    : 'px-6 py-3 text-base'
  return (
    <a
      href={`https://wa.me/${RESTAURANT.whatsapp}?text=Ol%C3%A1!%20Vi%20o%20site%20do%20Sabor%20dos%20Sert%C3%B5es%20e%20gostaria%20de%20saber%20mais.`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-full transition-colors shadow-lg hover:shadow-xl ${sizeClasses} ${className}`}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {children}
    </a>
  )
}

function GalleryModal({ image, onClose }) {
  if (!image) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/70 hover:text-white text-3xl font-light transition-colors"
          aria-label="Fechar"
        >
          &times;
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="w-full rounded-xl shadow-2xl object-contain max-h-[80vh]"
        />
        <p className="text-center text-white/70 mt-3 text-sm">{image.alt}</p>
      </div>
    </div>
  )
}

function App() {
  const [galleryImage, setGalleryImage] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-earth-950 text-earth-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-earth-950/80 backdrop-blur-md border-b border-earth-800/50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#" className="font-display text-xl font-bold text-terra-400">
            Sabor dos Sertoes
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-earth-300">
            <a href="#sobre" className="hover:text-terra-400 transition-colors">Sobre</a>
            <a href="#cardapio" className="hover:text-terra-400 transition-colors">Cardapio</a>
            <a href="#galeria" className="hover:text-terra-400 transition-colors">Galeria</a>
            <a href="#avaliacoes" className="hover:text-terra-400 transition-colors">Avaliacoes</a>
            <a href="#localizacao" className="hover:text-terra-400 transition-colors">Localizacao</a>
          </div>
          <div className="flex items-center gap-3">
            <WhatsAppButton size="sm" className="hidden sm:inline-flex !px-4 !py-2 !text-sm">
              WhatsApp
            </WhatsAppButton>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-earth-300 hover:text-terra-400 transition-colors p-2"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileMenuOpen
                  ? <path d="M6 18L18 6M6 6l12 12" />
                  : <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                }
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-earth-950/95 backdrop-blur-md border-t border-earth-800/50 px-4 py-4 space-y-3">
            {['Sobre', 'Cardapio', 'Galeria', 'Avaliacoes', 'Localizacao'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-earth-300 hover:text-terra-400 transition-colors py-2 text-lg"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BASE}/photos/food03.jpg)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-earth-950/70 via-earth-950/50 to-earth-950" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
              <Stars rating={Math.round(RESTAURANT.rating)} />
              <span className="text-earth-200 text-sm font-medium">{RESTAURANT.rating} no Google ({RESTAURANT.reviewCount}+ avaliacoes)</span>
            </div>
          </div>
          <h1 className="animate-fade-in-up delay-100 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            {RESTAURANT.name}
          </h1>
          <p className="animate-fade-in-up delay-200 text-terra-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            {RESTAURANT.tagline}
          </p>
          <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton>Fale Conosco</WhatsAppButton>
            <a
              href={`tel:${RESTAURANT.phone.replace(/\D/g, '')}`}
              className="inline-flex items-center gap-3 border-2 border-white/20 hover:border-white/40 text-white font-semibold rounded-full px-8 py-4 text-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {RESTAURANT.phone}
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-earth-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </header>

      {/* Sobre */}
      <section id="sobre" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">Nossa Historia</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
                O verdadeiro sabor do sertao nordestino
              </h2>
              <div className="space-y-4 text-earth-300 leading-relaxed">
                <p>
                  O Sabor dos Sertoes nasceu da saudade e do amor pela culinaria nordestina autentica.
                  Localizado em Ceilandia, no coracao de Brasilia, nos trazemos ate sua mesa os sabores
                  que definem o sertao: carne de sol na manteiga de garrafa, baiao de dois com queijo
                  coalho, macaxeira frita e receitas que atravessam geracoes.
                </p>
                <p>
                  Cada prato e preparado com ingredientes selecionados e o tempero que so a
                  cozinha nordestina sabe fazer. Nosso compromisso e levar ate voce a experiencia
                  completa do sertao, com sabor, fartura e aconchego.
                </p>
                <p>
                  Com avaliacao de 4.7 estrelas no Google e mais de 679 avaliacoes de clientes
                  satisfeitos, o Sabor dos Sertoes e referencia em comida nordestina na regiao.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={`${BASE}/photos/food02.jpg`}
                alt="Refeicao nordestina servida no Sabor dos Sertoes"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-terra-600 text-white rounded-xl px-6 py-4 shadow-xl">
                <p className="text-3xl font-bold">{RESTAURANT.reviewCount}+</p>
                <p className="text-sm opacity-90">avaliacoes no Google</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="py-20 sm:py-28 bg-earth-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">O que oferecemos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Nossas Especialidades
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALTIES.map((item) => (
              <div
                key={item.title}
                className="bg-earth-900/80 border border-earth-800/60 rounded-2xl p-6 hover:border-terra-600/40 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-terra-600/10 flex items-center justify-center text-terra-400 mb-5 group-hover:bg-terra-600/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-earth-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cardapio */}
      <section id="cardapio" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">Sabores do Sertao</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Nosso Cardapio
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {MENU_ITEMS.map((section) => (
              <div key={section.category} className="bg-earth-900/80 border border-earth-800/60 rounded-2xl p-6">
                <h3 className="text-terra-400 font-semibold text-lg mb-4 border-b border-earth-800/40 pb-3">
                  {section.category}
                </h3>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-earth-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-terra-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-20 sm:py-28 bg-earth-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">Momentos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Galeria de Fotos
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {GALLERY.map((img, i) => (
              <button
                key={i}
                onClick={() => setGalleryImage(img)}
                className="relative group overflow-hidden rounded-xl aspect-square cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute bottom-3 left-3 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliacoes */}
      <section id="avaliacoes" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">Depoimentos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              O que nossos clientes dizem
            </h2>
            <div className="flex items-center justify-center gap-3">
              <Stars rating={Math.round(RESTAURANT.rating)} />
              <span className="text-earth-300">{RESTAURANT.rating} no Google -- {RESTAURANT.reviewCount}+ avaliacoes</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-earth-900/80 border border-earth-800/60 rounded-2xl p-6">
                <Stars rating={review.rating} />
                <p className="text-earth-300 text-sm leading-relaxed mt-4 mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="text-white font-semibold text-sm">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localizacao */}
      <section id="localizacao" className="py-20 sm:py-28 bg-earth-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-terra-400 font-semibold text-sm uppercase tracking-widest mb-3">Como chegar</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Localizacao
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-earth-800/60 aspect-video">
              <iframe
                src={RESTAURANT.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localizacao do restaurante Sabor dos Sertoes"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-earth-900/80 border border-earth-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Informacoes</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-terra-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <div>
                      <p className="text-earth-300 text-sm">{RESTAURANT.address}</p>
                      <a
                        href={RESTAURANT.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-terra-400 text-sm hover:text-terra-300 transition-colors"
                      >
                        Ver no Google Maps
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-terra-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <a href={`tel:${RESTAURANT.phone.replace(/\D/g, '')}`} className="text-earth-300 text-sm hover:text-terra-400 transition-colors">
                      {RESTAURANT.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-earth-900/80 border border-earth-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Horario de Funcionamento</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-b border-earth-800/40">
                    <span className="text-earth-300">Segunda a Sabado</span>
                    <span className="text-white font-medium">10h30 - 15h</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-earth-800/40">
                    <span className="text-earth-300">Domingo</span>
                    <span className="text-white font-medium">10h30 - 15h</span>
                  </div>
                  <p className="text-earth-500 text-xs pt-2">Almoco - Comida nordestina autentica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-terra-900 via-terra-800 to-earth-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Venha saborear o melhor do sertao nordestino
          </h2>
          <p className="text-terra-100/80 text-lg mb-10 max-w-xl mx-auto">
            Carne de sol, baiao de dois, macaxeira e todas as delicias do sertao.
            Fale conosco pelo WhatsApp e reserve sua mesa!
          </p>
          <WhatsAppButton className="text-lg">
            Falar pelo WhatsApp
          </WhatsAppButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-earth-950 border-t border-earth-800/50 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-bold text-terra-400 mb-1">Sabor dos Sertoes</p>
              <p className="text-earth-500 text-sm">{RESTAURANT.address}</p>
            </div>
            <div className="flex items-center gap-6">
              <a
                href={RESTAURANT.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-earth-500 hover:text-terra-400 transition-colors"
                aria-label="Google Maps"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </a>
              <a
                href={`tel:${RESTAURANT.phone.replace(/\D/g, '')}`}
                className="text-earth-500 hover:text-terra-400 transition-colors"
                aria-label="Telefone"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-earth-800/40 text-center">
            <p className="text-earth-600 text-xs">
              Desenvolvido por <span className="text-earth-500 font-medium">Trion Marketing</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Gallery Modal */}
      <GalleryModal image={galleryImage} onClose={() => setGalleryImage(null)} />
    </div>
  )
}

export default App
