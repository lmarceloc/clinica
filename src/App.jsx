import { useState, useEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'

/* ─── Intersection Observer hook ─── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

/* ─── SVG Icons ─── */
const Icons = {
  menu: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  close: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  phone: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  mail: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  pin: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  whatsapp: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  youtube: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  sparkle: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
  arrow: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  quote: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8 text-primary-container opacity-40">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  ),
}

/* ─── DATA ─── */
const NAV_LINKS = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
]

const TREATMENTS = [
  {
    title: 'Botox',
    desc: 'Prevenção e suavização de linhas de expressão com foco na preservação da mímica facial natural.',
    img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Preenchimento',
    desc: 'Ácido hialurônico de alta pureza para restaurar volumes perdidos e definir contornos com sutileza.',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Estética Facial',
    desc: 'Protocolos exclusivos de limpeza profunda e revitalização para uma pele radiante e saudável.',
    img: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Bioestimuladores',
    desc: 'Estímulo natural à produção de colágeno, devolvendo a firmeza e elasticidade da pele de dentro para fora.',
    img: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&w=800&q=85',
  },
]

const TESTIMONIALS = [
  {
    text: 'O atendimento é impecável. Os resultados do meu preenchimento foram tão sutis que ninguém diz que fiz nada, apenas que pareço mais descansada.',
    author: 'Mariana S. Silva',
  },
  {
    text: 'Sempre tive receio de procedimentos estéticos, mas a equipe me passou uma segurança absoluta. O resultado superou todas as minhas expectativas.',
    author: 'Juliana F. Costa',
  },
]

const RESULTS = [
  {
    title: 'Harmonização Facial',
    color: 'bg-primary-fixed-dim/30',
    img: 'https://img.freepik.com/fotos-premium/perfil-lateral-de-uma-mulher-com-pele-brilhante-e-linhas-de-contorno-em-um-fundo-claro_168171-7858.jpg'
  },
  {
    title: 'Contorno Mandibular',
    color: 'bg-tertiary-rose/20',
    img: 'https://img.freepik.com/fotos-premium/vista-em-close-up-do-pescoco-e-da-mandibula-de-uma-mulher-mostrando-a-beleza-natural_175086-14882.jpg'
  },
  {
    title: 'Rejuvenescimento',
    color: 'bg-primary-container/20',
    img: 'https://img.freepik.com/fotos-gratis/mulher-madura-com-maquiagem-posando-com-a-mao-no-rosto_23-2148672322.jpg'
  },
]

const STATS = [
  { value: '12+', label: 'Anos de Dedicação' },
  { value: '5.000+', label: 'Pacientes Atendidos' },
  { value: '98%', label: 'Satisfação' },
]


/* ═══════════════════════════ COMPONENTS ═══════════════════════════ */

/* ─── Navbar ─── */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-ambient py-3' : 'py-5 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-xl md:text-2xl font-bold tracking-tight text-primary">
          Sua Clínica
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="gradient-primary text-on-primary text-sm font-semibold px-6 py-2.5 rounded-md hover:opacity-90 transition-opacity"
          >
            Agendar Consulta
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-on-surface p-1"
          aria-label="Menu"
        >
          {open ? Icons.close : Icons.menu}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="glass border-t border-outline-variant/10 px-5 py-6 flex flex-col gap-4">
          {NAV_LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="gradient-primary text-on-primary text-center font-semibold px-6 py-3 rounded-md mt-2"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </nav>
  )
}


/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-surface overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary-fixed-dim/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-tertiary-rose/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-28 pb-20 md:pt-0 md:pb-0 grid md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        {/* Text */}
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-6">
            {Icons.sparkle}
            Medicina Estética de Alta Performance
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-tight tracking-[-0.02em] text-on-background mb-6">
            Realce sua <br className="hidden sm:block" />
            <span className="text-primary">beleza natural</span>
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-md mb-8" style={{ lineHeight: '1.7' }}>
            Um santuário de medicina estética onde a ciência encontra a arte para revelar sua melhor versão com elegância e sofisticação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="gradient-primary text-on-primary font-semibold px-8 py-3.5 rounded-md text-center hover:opacity-90 transition-opacity shadow-ambient"
            >
              Agendar Consulta
            </a>
            <a
              href="#tratamentos"
              className="ghost-border text-primary font-semibold px-8 py-3.5 rounded-md text-center hover:bg-surface-container-low transition-colors"
            >
              Nossos Tratamentos
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="animate-fade-in-up delay-200 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-ambient">
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
              alt="Sua Clínica"
              className="w-full h-auto object-cover aspect-[4/5] md:aspect-[3/4]"
            />
            {/* Overlay gradient at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface/40 to-transparent" />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-4 md:-left-8 glass rounded-xl px-6 py-4 shadow-ambient animate-fade-in delay-500">
            <p className="font-serif text-2xl font-bold text-primary">12+</p>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">Anos de dedicação<br />à estética de luxo</p>
          </div>
        </div>
      </div>
    </section>
  )
}


/* ─── Treatments ─── */
function Treatments() {
  const [ref, visible] = useReveal()

  return (
    <section id="tratamentos" className="bg-surface-container-low py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-4">
            Nosso Portfólio
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-background mb-4">
            Tratamentos Curados para <br className="hidden md:block" />Resultados Excepcionais
          </h2>
          <p className="text-on-surface-variant text-base">
            Procedimentos minimamente invasivos com foco em naturalidade e rejuvenescimento harmônico.
          </p>
        </div>

        {/* Cards — staggered layout */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {TREATMENTS.map((t, i) => (
            <div
              key={t.title}
              className={`group bg-surface-container-lowest rounded-xl overflow-hidden shadow-soft hover:shadow-ambient transition-all duration-500 ${visible ? 'animate-fade-in-up' : 'opacity-0'
                } ${i % 2 === 1 ? 'sm:mt-10' : ''}`}
              style={{ animationDelay: `${(i + 1) * 0.12}s` }}
            >
              <div className="overflow-hidden">
                <img
                  src={t.img}
                  alt={t.title}
                  className="w-full h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-xl font-semibold text-on-background mb-2">{t.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{t.desc}</p>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-container transition-colors group/link"
                >
                  Saiba mais
                  <span className="transition-transform group-hover/link:translate-x-1">{Icons.arrow}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


/* ─── About ─── */
function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="sobre" className="bg-surface py-24 md:py-32 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left — text */}
          <div className={`transition-all duration-700 ${visible ? 'animate-slide-left' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-4">
              Nossa História
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-background mb-6">
              Um Legado de Confiança e Excelência
            </h2>
            <div className="space-y-4 text-on-surface-variant text-base leading-relaxed">
              <p>
                Fundada sob os pilares da ética e da exclusividade, a clínica é referência para aqueles que buscam não apenas um procedimento, mas uma jornada de cuidado integral.
              </p>
              <p>
                Nossa fundadora acredita que a verdadeira beleza reside na harmonia das formas. Por isso, cada plano de tratamento é desenhado individualmente, respeitando a identidade única de cada paciente.
              </p>
              <p>
                Equipada com as tecnologias mais avançadas do mercado global, garantimos segurança, conforto e resultados que elevam a autoestima e o bem-estar.
              </p>
            </div>
            <blockquote className="mt-8 pl-6 border-l-2 border-primary-container">
              <p className="font-serif text-lg italic text-on-background">
                "Beleza não se cria, se revela."
              </p>
            </blockquote>
          </div>

          {/* Right — stats / visual */}
          <div className={`transition-all duration-700 ${visible ? 'animate-slide-right' : 'opacity-0'}`}>
            <div className="bg-surface-container rounded-2xl p-8 md:p-10 relative">
              {/* Decorative accent */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-primary-fixed-dim/20 blur-2xl pointer-events-none" />
              <div className="grid grid-cols-3 gap-6 text-center relative z-10">
                {STATS.map(s => (
                  <div key={s.label}>
                    <p className="font-serif text-3xl md:text-4xl font-bold text-primary mb-1">{s.value}</p>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-xl overflow-hidden">
                <div className="h-48 md:h-64 bg-gradient-to-br from-primary-fixed-dim/30 via-surface-container-low to-tertiary-rose/20 flex items-center justify-center">
                  <span className="font-serif text-xl text-on-surface-variant/50 italic">Nosso Espaço</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


/* ─── Results Gallery ─── */
function Results() {
  const [ref, visible] = useReveal()

  return (
    <section id="resultados" className="bg-surface-container-low py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-4">
            Galeria
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-background">
            A Sutil Arte da Renovação
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
          {RESULTS.map((r, i) => (
            <div
              key={r.title}
              className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
            >
              <div className="relative w-full h-96 bg-surface-container flex items-end justify-center transition-transform duration-500 group-hover:scale-105">
                {/* Background image */}
                <img
                  src={r.img}
                  alt={r.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 via-on-background/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 p-6 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500 w-full">
                  <h3 className="font-serif text-lg font-semibold text-surface group-hover:text-surface-container-lowest transition-colors duration-500">
                    {r.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


/* ─── Testimonials ─── */
function Testimonials() {
  const [ref, visible] = useReveal()

  return (
    <section id="depoimentos" className="bg-surface py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-4">
            Depoimentos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-background">
            Vozes que Confiam
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.author}
              className={`bg-surface-container-lowest rounded-xl p-8 md:p-10 shadow-soft relative transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
              style={{ animationDelay: `${(i + 1) * 0.2}s` }}
            >
              <div className="mb-4">{Icons.quote}</div>
              <p className="text-on-surface text-base leading-relaxed italic mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed-dim/30 flex items-center justify-center">
                  <span className="font-serif text-sm font-bold text-primary">{t.author.charAt(0)}</span>
                </div>
                <p className="font-semibold text-sm text-on-background">{t.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


/* ─── CTA ─── */
function CTA() {
  const [ref, visible] = useReveal()

  return (
    <section id="contato" className="bg-surface-container py-24 md:py-32 relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary-fixed-dim/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-tertiary-rose/10 blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-5 md:px-10 text-center relative z-10 transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-primary-container mb-4">
          Comece Agora
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-on-background mb-6">
          Pronta para viver sua <br className="hidden sm:block" />melhor versão?
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-lg mx-auto mb-10">
          Inicie sua jornada de transformação com uma consulta personalizada em nosso espaço exclusivo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5542999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-primary text-on-primary font-semibold px-10 py-4 rounded-md inline-flex items-center justify-center gap-3 hover:opacity-90 transition-opacity shadow-ambient text-base"
          >
            {Icons.whatsapp}
            Agendar via WhatsApp
          </a>
          <a
            href="tel:+550000000000"
            className="ghost-border text-primary font-semibold px-10 py-4 rounded-md inline-flex items-center justify-center gap-3 hover:bg-surface-container-low transition-colors text-base"
          >
            {Icons.phone}
            (00) 0000-0000
          </a>
        </div>
      </div>
    </section>
  )
}


/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-on-background text-surface-dim py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-serif text-xl font-bold text-surface-container-lowest mb-3">Sua Clínica</p>
            <p className="text-sm text-surface-dim/70 leading-relaxed max-w-xs">
              Referência em estética avançada e bem-estar. Onde o cuidado e a sofisticação se encontram.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-surface-dim/50 mb-4">Navegação</p>
            <ul className="space-y-2">
              {NAV_LINKS.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-surface-dim/70 hover:text-surface-container-lowest transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-surface-dim/50 mb-4">Contato</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-surface-dim/70">
                {Icons.phone} (00) 0000-0000
              </li>
              <li className="flex items-center gap-2 text-sm text-surface-dim/70">
                {Icons.mail} contato@suaclinica.com.br
              </li>
              <li className="flex items-start gap-2 text-sm text-surface-dim/70">
                {Icons.pin} Rua da sua cidade, 000<br />Cidade, UF
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-surface-dim/50 mb-4">Siga-nos</p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-surface-dim/10 flex items-center justify-center text-surface-dim/70 hover:bg-primary hover:text-on-primary transition-all">
                {Icons.instagram}
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-surface-dim/10 flex items-center justify-center text-surface-dim/70 hover:bg-primary hover:text-on-primary transition-all">
                {Icons.youtube}
              </a>
              <a href="#" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-surface-dim/10 flex items-center justify-center text-surface-dim/70 hover:bg-primary hover:text-on-primary transition-all">
                {Icons.whatsapp}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-surface-dim/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-dim/50">© 2026 Sua Clínica. Todos os direitos reservados. por <a href="https://agenciabyte.com/" className="text-surface-dim/70 hover:text-surface-dim transition-colors">Agencia Byte</a></p>
          <a href="#" className="text-xs text-surface-dim/50 hover:text-surface-dim transition-colors">
            Políticas de Privacidade
          </a>
        </div>
      </div>
    </footer>
  )
}


/* ─── Floating WhatsApp Button ─── */
function FloatingWhatsApp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="https://wa.me/5542999999999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
    >
      {Icons.whatsapp}
    </a>
  )
}


/* ═══════════════════════════ APP ═══════════════════════════ */
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Treatments />
      <About />
      <Results />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingWhatsApp />
      <Analytics />
    </>
  )
}

export default App
