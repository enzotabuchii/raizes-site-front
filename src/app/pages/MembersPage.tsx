import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Users } from 'lucide-react';
import { Member, memberService } from '../services/mockData';

export function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memberService.getAll().then((data) => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[var(--portuguese-terracotta)] to-[#a04e2e] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Users size={48} className="mx-auto mb-6 text-[var(--portuguese-gold)]" />
            <h1 className="text-4xl md:text-6xl mb-4">Nossos Integrantes</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Conheça as pessoas que mantêm vivas as tradições portuguesas
            </p>
          </motion.div>
        </div>
      </section>

      {/* Members Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-[var(--portuguese-blue)] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ y: 30, opacity: 0, scale: 0.95 }}
                  whileInView={{ y: 0, opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-[var(--portuguese-cream)] to-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-[var(--portuguese-dark)]/10">
                    {/* Avatar */}
                    <div className="relative h-48 bg-gradient-to-br from-[var(--portuguese-blue)] to-[var(--portuguese-terracotta)] flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0" style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0l20 20-20 20L0 20 20 0zm0 5L5 20l15 15 15-15-15-15z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                          backgroundSize: '40px 40px',
                        }}></div>
                      </div>
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="relative w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-3xl font-bold border-4 border-white/30 group-hover:scale-110 transition-transform duration-300">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-xl mb-2 text-[var(--portuguese-dark)] group-hover:text-[var(--portuguese-blue)] transition-colors">
                        {member.name}
                      </h3>

                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-[var(--portuguese-gold)]/20 text-[var(--portuguese-dark)] rounded-full text-sm">
                          {member.role}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--portuguese-dark)]/60 mb-4">
                        No grupo desde {member.joinedYear}
                      </p>

                      {member.bio && (
                        <p className="text-sm text-[var(--portuguese-dark)]/70 leading-relaxed">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 bg-gradient-to-br from-[var(--portuguese-blue)] to-[#0d2840] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">Junte-se a Nós!</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Está interessado em fazer parte do nosso grupo e preservar as tradições portuguesas?
              Entre em contato connosco!
            </p>
            <a
              href="mailto:contato@raizesdeportugal.pt"
              className="inline-block px-8 py-4 bg-[var(--portuguese-terracotta)] hover:bg-[var(--portuguese-gold)] text-white rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Entre em Contato
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
