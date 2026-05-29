import { Globe2, MapPin } from 'lucide-react';

const points = [
  { label: 'North America', x: '22%', y: '45%' },
  { label: 'Europe', x: '47%', y: '35%' },
  { label: 'Middle East', x: '58%', y: '48%' },
  { label: 'Asia', x: '67%', y: '52%' },
  { label: 'Australia', x: '79%', y: '74%' },
];

export function ExportMap3D() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="depth-card rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-2 text-accent mb-4">
            <Globe2 className="w-5 h-5" />
            <span className="text-sm tracking-wide uppercase">Export Countries</span>
          </div>
          <div className="relative rounded-2xl bg-gradient-to-br from-[#1f2937] to-[#2e3a4e] p-4 md:p-6 soft-shadow">
            <svg viewBox="0 0 1000 430" className="w-full h-auto opacity-90">
              <path d="M80 187l63-58 73-24 83 14 60 39-20 54-81 31-68 5-58-28z" fill="#4b5563" />
              <path d="M415 117l92-45 77 19 60 62-22 56-79 26-88-19-38-57z" fill="#6b7280" />
              <path d="M607 220l94-29 84 23 41 52-41 45-104 23-83-24-20-46z" fill="#4b5563" />
              <path d="M746 316l114-20 66 39-18 44-107 22-69-30z" fill="#6b7280" />
            </svg>
            {points.map((point, index) => (
              <div
                key={point.label}
                className={`map-node absolute -translate-x-1/2 -translate-y-1/2 floating-card ${index === 2 ? 'delay-1' : ''}`}
                style={{ left: point.x, top: point.y }}
              >
                <div className="px-3 py-1.5 rounded-full glass-card border border-accent/50 text-white text-xs inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-accent" />
                  {point.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
