import { Code2, Zap, Target } from 'lucide-react';

interface Technology {
  name: string;
  image: string;
  highlight?: boolean;
}

export default function AboutSection() {
  const technologies: Technology[] = [
    { name: 'React', image: '/images/logos/1.svg', highlight: true },
    { name: 'Next.js', image: '/images/logos/next.svg', highlight: true },
    { name: 'TypeScript', image: '/images/logos/3.svg', highlight: true },
    { name: 'Tailwind CSS', image: '/images/logos/4.svg', highlight: true },
    { name: 'JavaScript', image: '/images/logos/5.svg' },
    { name: 'CSS3', image: '/images/logos/css.svg' },
    { name: 'HTML5', image: '/images/logos/7.svg' },
    { name: 'Git', image: '/images/logos/8.svg' },
  ];

  const stats = [
    { number: '2+', label: 'Anos de Experiência' },
    { number: '5+', label: 'Projetos Concluídos' },
    { number: '8+', label: 'Tecnologias Dominadas' },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
            Sobre <span className="text-primary">Mim</span>
          </h2>
          <div className="w-16 h-1 bg-primary"></div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left: Description */}
          <div>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Sou o Christian, tenho 22 anos e sou um desenvolvedor front-end apaixonado por criar experiências digitais
              memoráveis. Com mais de 2 anos de experiência, especializei-me em construir
              interfaces modernas, responsivas e acessíveis usando as tecnologias mais
              recentes.
            </p>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Minha abordagem combina criatividade técnica com atenção aos detalhes,
              garantindo que cada projeto não apenas funcione perfeitamente, mas também
              impressione visualmente.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Quando não estou codificando, estou explorando novas tecnologias, contribuindo
              para projetos open-source ou compartilhando conhecimento com a comunidade dev.
            </p>
          </div>

          {/* Right: Image & Stats */}
          <div className="flex flex-col gap-8">
            <div className="relative w-full max-w-md mx-auto aspect-square overflow-hidden rounded-2xl border-2 border-primary/20 bg-muted shadow-lg">
              <img 
                src="/images/1000200638.jpg" 
                alt="Foto de perfil" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-4 md:p-6 transition-colors text-center md:text-left"
                >
                  <div className="text-4xl font-display font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-foreground/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div>
          <h3 className="text-2xl font-display font-bold text-foreground mb-8">
            Tecnologias Principais
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border transition-all hover:scale-105 ${
                  tech.highlight
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-card border-border text-foreground hover:border-primary'
                }`}
              >
                <div className="text-3xl mb-2 flex justify-center items-center h-10">
                  <img 
                    src={tech.image} 
                    alt={tech.name} 
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="font-medium text-center">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
