import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Performance, performanceService, groupInfo } from '../services/mockData';

export function HomePage() {
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    performanceService.getUpcoming().then((data) => {
      setPerformances(data);
      setLoading(false);
    });
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-br from-[var(--portuguese-blue)] via-[var(--portuguese-blue)] to-[#0d2840] text-white py-20 md:py-32 overflow-hidden"
      >
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm0 10L10 30l20 20 20-20-20-20z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
              {groupInfo.name}
            </h1>
            <p className="text-xl md:text-2xl text-[var(--portuguese-gold)] mb-4 tracking-wide">
              GRUPO FOLCLÓRICO
            </p>
            <div className="w-24 h-1 bg-[var(--portuguese-terracotta)] mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              {groupInfo.mission}
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl text-center mb-12 text-[var(--portuguese-dark)]">
              Quem Somos
            </h2>
            <div className="prose prose-lg mx-auto text-[var(--portuguese-dark)]/80 leading-relaxed">
              <p className="text-lg md:text-xl">
                {groupInfo.description}
              </p>
              <p className="text-lg md:text-xl mt-6">
                Com um repertório variado que inclui danças do Minho, Douro, Alentejo e outras regiões,
                o nosso grupo leva a alegria e a beleza da cultura portuguesa a palcos nacionais e internacionais.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Performances Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[var(--portuguese-cream)] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl text-center mb-4 text-[var(--portuguese-dark)]">
              Próximas Apresentações
            </h2>
            <p className="text-center text-[var(--portuguese-dark)]/60 mb-12 text-lg">
              Venha assistir e celebrar a cultura portuguesa connosco
            </p>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-12 h-12 border-4 border-[var(--portuguese-blue)] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : performances.length === 0 ? (
              <div className="text-center py-12 text-[var(--portuguese-dark)]/60">
                <p className="text-lg">Novas apresentações em breve!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {performances.map((performance, index) => (
                  <motion.div
                    key={performance.id}
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden border-l-4 border-[var(--portuguese-terracotta)] hover:shadow-xl transition-shadow duration-300 group"
                  >
                    <div className="p-6 md:p-8">
                      <h3 className="text-2xl mb-4 text-[var(--portuguese-dark)] group-hover:text-[var(--portuguese-blue)] transition-colors">
                        {performance.title}
                      </h3>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-[var(--portuguese-dark)]/70">
                          <Calendar size={20} className="text-[var(--portuguese-blue)] flex-shrink-0" />
                          <span>{formatDate(performance.date)}</span>
                        </div>

                        {performance.time && (
                          <div className="flex items-center gap-3 text-[var(--portuguese-dark)]/70">
                            <Clock size={20} className="text-[var(--portuguese-blue)] flex-shrink-0" />
                            <span>{performance.time}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-3 text-[var(--portuguese-dark)]/70">
                          <MapPin size={20} className="text-[var(--portuguese-blue)] flex-shrink-0" />
                          <span>{performance.location}</span>
                        </div>
                      </div>

                      <p className="text-[var(--portuguese-dark)]/70 leading-relaxed">
                        {performance.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
