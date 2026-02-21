import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/jotachristian', color: 'hover:text-foreground' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/jo%C3%A3o-christian-8565521a9/', color: 'hover:text-primary' },
    { icon: Mail, label: 'Email', url: 'mailto:joaochristiandev@gmail.com', color: 'hover:text-primary' },
    { image: "images/whatsapp-white.svg", label: 'Whatsapp', url: 'https://wa.me/5586995148671' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
            Vamos <span className="text-primary">Conversar</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Estou sempre aberto a novas oportunidades e projetos interessantes.
            Sinta-se livre para entrar em contato!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="Seu nome"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="seu.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Sua mensagem aqui..."
                  required
                ></textarea>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg"
              >
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-12">
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-foreground/60 text-sm mb-1">Email</p>
                  <a href="mailto:joaochristiandev@gmail.com" className="text-primary hover:text-primary/80 transition-colors">
                    joaochristiandev@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-foreground/60 text-sm mb-1">Disponibilidade</p>
                  <p className="text-foreground">Disponível para projetos freelancer e oportunidades</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">
                Redes Sociais
              </h3>
              <div className="flex gap-6">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/60 transition-colors hover:opacity-80"
                      title={link.label}
                    >
                      {link.icon ? (
                        <link.icon size={28} />
                      ) : (
                        <img
                          src={link.image}
                          alt={link.label}
                          className="w-7 h-7"
                        />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
