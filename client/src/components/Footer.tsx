import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: '#', label: 'GitHub' },
    { icon: Linkedin, url: '#', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:contato@example.com', label: 'Email' },
    { icon: Twitter, url: '#', label: 'Twitter' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold text-primary mb-2">Christian Dev.</h3>
            <p className="text-secondary-foreground/80">
              Desenvolvedor Front-End criativo e ousado, transformando ideias em experiências digitais.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-secondary-foreground/80">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-primary transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-display font-bold mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-foreground/80 hover:text-primary transition-colors"
                    title={link.label}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary-foreground/20 pt-8">
          <p className="text-center text-secondary-foreground/60 text-sm">
            © {currentYear} Dev. Todos os direitos reservados. Criado com React, Next.js e Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
