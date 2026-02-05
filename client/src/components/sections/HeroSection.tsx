import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Image with Geometric Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-background.png"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-display font-bold text-foreground mb-4 leading-tight">
            Desenvolvedor
            <br />
            <span className="text-primary">Front-End</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto font-light">
            Transformando ideias em experiências digitais incríveis
          </p>

          <p className="text-base md:text-lg text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Especializado em React, Next.js e TypeScript. Crio interfaces modernas,
            responsivas e acessíveis que impressionam recrutadores e engajam usuários.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={() => scrollToSection('projects')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
            >
              Ver Meus Projetos
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg"
            >
              Entrar em Contato
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <button
          onClick={() => scrollToSection('about')}
          className="text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
