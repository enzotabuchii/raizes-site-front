import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { groupInfo } from '../services/mockData';

export function Footer() {
  return (
    <footer className="bg-[var(--portuguese-dark)] text-white">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-[var(--portuguese-blue)] via-[var(--portuguese-terracotta)] to-[var(--portuguese-gold)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* About */}
          <div>
            <h3 className="text-xl mb-4 text-[var(--portuguese-gold)]">Sobre Nós</h3>
            <p className="text-white/80 leading-relaxed">
              Preservando e promovendo a cultura portuguesa através da música, dança e trajes tradicionais desde {groupInfo.founded}.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl mb-4 text-[var(--portuguese-gold)]">Contato</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${groupInfo.contact.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-[var(--portuguese-gold)] transition-colors group"
              >
                <Mail size={18} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{groupInfo.contact.email}</span>
              </a>
              <a
                href={`tel:${groupInfo.contact.phone}`}
                className="flex items-center gap-3 text-white/80 hover:text-[var(--portuguese-gold)] transition-colors group"
              >
                <Phone size={18} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{groupInfo.contact.phone}</span>
              </a>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin size={18} className="flex-shrink-0 mt-1" />
                <span className="text-sm">{groupInfo.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl mb-4 text-[var(--portuguese-gold)]">Redes Sociais</h3>
            <div className="flex gap-4">
              <a
                href={groupInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--portuguese-blue)] transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={groupInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--portuguese-terracotta)] transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {groupInfo.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
