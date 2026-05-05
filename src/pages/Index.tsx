import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dumbbell,
  Bike,
  Music2,
  Flame,
  UserCheck,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  Clock,
  Quote,
  ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/gym-real-2.jpg";
import musculacionImg from "@/assets/gym-real-1.jpg";
import spinningImg from "@/assets/gym-real-3.jpg";
import zumbaImg from "@/assets/gym-real-2.jpg";
import funcionalImg from "@/assets/gym-real-1.jpg";
import trainerImg from "@/assets/gym-real-3.jpg";
import grupalesImg from "@/assets/gym-real-2.jpg";
import logoImg from "@/assets/millennium-logo.png";

const WHATSAPP_URL = "https://wa.me/541125332744?text=Hola!%20Quiero%20info%20sobre%20Millennium%20Gym";

const services = [
  { title: "Musculación", desc: "Sala completa con máquinas modernas y peso libre.", img: musculacionImg, icon: Dumbbell },
  { title: "Spinning / Indoor", desc: "Clases de ciclismo indoor de alta intensidad.", img: spinningImg, icon: Bike },
  { title: "Zumba", desc: "Bailá, sudá y divertite con clases dinámicas.", img: zumbaImg, icon: Music2 },
  { title: "Funcional", desc: "Entrenamiento integral para fuerza y resistencia.", img: funcionalImg, icon: Flame },
  { title: "Clases Grupales", desc: "Variedad de clases con energía de comunidad.", img: grupalesImg, icon: Music2 },
  { title: "Profes Disponibles", desc: "Acompañamiento profesional cuando lo necesites.", img: trainerImg, icon: UserCheck },
];

const valueProps = [
  { icon: Dumbbell, title: "Sala de Musculación", desc: "Equipamiento completo para todos los niveles" },
  { icon: Bike, title: "Spinning / Indoor", desc: "Clases con ritmo, luces y motivación" },
  { icon: Flame, title: "Clases Grupales", desc: "Zumba, funcional y mucho más" },
  { icon: UserCheck, title: "Profes Calificados", desc: "Te guiamos en cada sesión" },
];

const testimonials = [
  { text: "Excelente variedad de máquinas. Tienen de todo.", author: "Cliente Google" },
  { text: "Muy buenas clases y profes con buena onda.", author: "Cliente Facebook" },
  { text: "Ambiente cómodo para entrenar a mi ritmo.", author: "Cliente Google" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
        <nav className="container flex items-center justify-between h-16">
          <a href="#" className="flex items-center">
            <img src={logoImg} alt="Millennium Gym" className="h-10 w-auto" />
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#servicios" className="hover:text-primary transition-colors">Servicios</a>
            <a href="#galeria" className="hover:text-primary transition-colors">Galería</a>
            <a href="#horarios" className="hover:text-primary transition-colors">Horarios</a>
            <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
          </div>
          <Button asChild variant="default" size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />WhatsApp
            </a>
          </Button>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16">
        <img
          src={heroImg}
          alt="Atleta entrenando en Millennium Gym Avellaneda"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="container relative z-10 py-24">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-sm font-medium text-primary mb-6">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Gimnasio en Avellaneda
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] mb-6">
              TRANSFORMÁ<br />
              TU CUERPO EN<br />
              <span className="text-gradient">MILLENNIUM</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8">
              El gimnasio integral en Avellaneda con máquinas, clases y entrenadores. Entrená a tu ritmo, con la energía de la comunidad.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-14 px-8 shadow-glow">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />Consultá por WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base font-bold border-foreground/30 hover:bg-foreground/10">
                <a href="#servicios">Ver servicios <ArrowRight className="ml-2 h-5 w-5" /></a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-border/50">
              <div>
                <div className="font-display text-4xl text-primary">4,2★</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Google Reviews</div>
              </div>
              <div>
                <div className="font-display text-4xl">+400</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Reseñas</div>
              </div>
              <div>
                <div className="font-display text-4xl">88%</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Recomienda</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="py-24 bg-gradient-dark">
        <div className="container">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Por qué Millennium</span>
            <h2 className="text-5xl md:text-6xl mt-3 mb-4">Entrená a tu ritmo<br />o en grupo</h2>
            <p className="text-muted-foreground text-lg">Con el acompañamiento que necesitás para alcanzar tus objetivos.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((v, i) => (
              <Card
                key={v.title}
                className="bg-card-gradient border-border/50 p-8 hover:border-primary/50 transition-smooth hover:-translate-y-2 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-smooth">
                  <v.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl mb-2 tracking-wide">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-widest">Servicios</span>
              <h2 className="text-5xl md:text-7xl mt-3">Todo lo que necesitás<br />en un solo lugar</h2>
            </div>
            <p className="text-muted-foreground max-w-md">Sumate hoy. Elegí cómo querés entrenar y dejá que nuestros profes te acompañen.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <article
                key={s.title}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer shadow-card"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent group-hover:from-primary/40 transition-colors duration-500" />
                <div className="absolute inset-0 p-7 flex flex-col justify-end">
                  <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center mb-4 shadow-glow">
                    <s.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-3xl tracking-wide mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRUEBA SOCIAL */}
      <section className="py-24 bg-secondary/30 border-y border-border/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Reputación</span>
            <h2 className="text-5xl md:text-6xl mt-3 mb-4">Valorado por cientos<br />de usuarios de la zona</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {testimonials.map((t) => (
              <Card key={t.author} className="bg-card-gradient border-border/50 p-8">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4">"{t.text}"</p>
                <p className="text-sm text-muted-foreground">— {t.author}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HORARIOS */}
      <section id="horarios" className="py-24 bg-background">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Horarios</span>
            <h2 className="text-5xl md:text-6xl mt-3 mb-6">Vení cuando<br />te quede mejor</h2>
            <p className="text-muted-foreground mb-2">Tenemos horarios amplios para que entrenes a tu tiempo.</p>
            <p className="text-xs text-muted-foreground/70 italic">* Horarios sujetos a confirmación</p>
          </div>
          <Card className="bg-card-gradient border-border/50 p-8 shadow-card">
            {[
              { day: "Lunes a Viernes", hours: "07:00 — 23:00" },
              { day: "Sábado", hours: "08:00 — 20:00" },
              { day: "Domingo", hours: "Cerrado" },
            ].map((h) => (
              <div
                key={h.day}
                className="flex items-center justify-between py-5 border-b border-border/50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{h.day}</span>
                </div>
                <span className="font-display text-2xl tracking-wider">{h.hours}</span>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="py-24 bg-gradient-dark">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Galería</span>
            <h2 className="text-5xl md:text-6xl mt-3">Conocé nuestro espacio</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[musculacionImg, spinningImg, zumbaImg, funcionalImg, grupalesImg, trainerImg, heroImg, musculacionImg].map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-xl group ${i % 5 === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-square"}`}>
                <img src={img} alt={`Millennium Gym ${i + 1}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-background/40 group-hover:bg-primary/30 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UBICACION */}
      <section className="py-24 bg-background">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Ubicación</span>
            <h2 className="text-5xl md:text-6xl mt-3 mb-6">Estamos en el<br />corazón de Avellaneda</h2>
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-lg">Av. Manuel Belgrano 563</p>
                <p className="text-muted-foreground">Avellaneda, Buenos Aires</p>
              </div>
            </div>
            <p className="text-muted-foreground">Ubicado en una de las principales avenidas de Avellaneda, de fácil acceso en transporte público y particular.</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card border border-border/50 aspect-[4/3]">
            <iframe
              title="Mapa Millennium Gym Avellaneda"
              src="https://www.google.com/maps?q=Av.+Manuel+Belgrano+563,+Avellaneda&output=embed"
              className="w-full h-full grayscale contrast-125"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 bg-secondary/30 border-y border-border/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Contacto</span>
            <h2 className="text-5xl md:text-6xl mt-3">Hablemos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Phone, label: "Teléfono", value: "011 4201-3887", href: "tel:01142013887" },
              { icon: MessageCircle, label: "WhatsApp", value: "11 2533-2744", href: WHATSAPP_URL },
              { icon: Instagram, label: "Instagram", value: "@millenniumavellaneda", href: "https://instagram.com/millenniumavellaneda" },
              { icon: Facebook, label: "Facebook", value: "Gimnasio Millennium", href: "#" },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                className="bg-card-gradient border border-border/50 p-6 rounded-xl hover:border-primary/50 hover:-translate-y-1 transition-smooth group"
              >
                <c.icon className="h-7 w-7 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{c.label}</div>
                <div className="font-semibold">{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-32 overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        <div className="container relative z-10 text-center max-w-4xl">
          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-6">
            EMPEZÁ HOY.<br />
            <span className="text-gradient">TU MEJOR VERSIÓN</span><br />
            TE ESTÁ ESPERANDO.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Consultá sin compromiso. Te respondemos al instante por WhatsApp.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-16 px-12 shadow-elevated">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-6 w-6" />Reservá tu lugar ahora
            </a>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-border/50 bg-background">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <img src={logoImg} alt="Millennium Gym Avellaneda" className="h-8 w-auto" />
          <p>© {new Date().getFullYear()} Millennium Gym. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* WHATSAPP FLOATING */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full flex items-center justify-center shadow-elevated animate-pulse-glow hover:scale-110 transition-transform"
        style={{ backgroundColor: "hsl(142 70% 45%)" }}
      >
        <MessageCircle className="h-8 w-8 text-white" />
      </a>
    </div>
  );
};

export default Index;
