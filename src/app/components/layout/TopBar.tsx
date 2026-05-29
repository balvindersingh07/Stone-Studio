import { Mail, Phone, MapPin } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-primary/95 text-primary-foreground py-2 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <a href="mailto:hello@stonestudio.in" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm">hello@stonestudio.in</span>
            </a>
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+91 98765 43210</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-[#d1c1ae]">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Pan-India delivery | Modern B2C stone store</span>
          </div>
        </div>
      </div>
    </div>
  );
}
