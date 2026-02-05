import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: 'Sistema ERP Avançado',
      description: 'Plataforma empresarial completa com dashboard interativo, gestão de inventário e relatórios em tempo real.',
      image: '/images/erp-system-showcase.png',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      featured: true,
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 2,
      title: 'E-commerce Moderno',
      description: 'Plataforma de vendas online com carrinho inteligente, integração de pagamento e painel administrativo.',
      image: '/images/project-showcase.png',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 3,
      title: 'App de Produtividade',
      description: 'Aplicação web para gerenciamento de tarefas com sincronização em tempo real e interface intuitiva.',
      image: '/images/developer-workspace.png',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 4,
      title: 'Dashboard Analítico',
      description: 'Painel de controle com visualizações de dados, gráficos interativos e métricas em tempo real.',
      image: '/images/tech-stack-visual.png',
      technologies: ['React', 'TypeScript', 'Recharts'],
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 5,
      title: 'Plataforma de Aprendizado',
      description: 'Ambiente educacional interativo com cursos, vídeos e sistema de progresso para alunos.',
      image: '/images/hero-background.png',
      technologies: ['Next.js', 'React', 'Tailwind CSS'],
      demoUrl: '#',
      githubUrl: '#',
    },
  ];

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-20 md:py-32 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
            Meus <span className="text-primary">Projetos</span>
          </h2>
          <div className="w-16 h-1 bg-primary"></div>
        </div>

        {/* Featured Project */}
        {featuredProject && (
          <div className="mb-16 rounded-xl overflow-hidden border-2 border-primary bg-background">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-80 md:h-full overflow-hidden">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold">
                  DESTAQUE
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  {featuredProject.title}
                </h3>
                <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                  {featuredProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <ExternalLink size={18} className="mr-2" />
                    Ver Demo
                  </Button>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                    <Github size={18} className="mr-2" />
                    Ver Código
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg overflow-hidden border border-border bg-background hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-foreground/80 mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1">
                    <ExternalLink size={16} className="mr-1" />
                    Demo
                  </Button>
                  <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/10 flex-1">
                    <Github size={16} className="mr-1" />
                    Código
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
