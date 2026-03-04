"use client";

import { motion } from "framer-motion";
import { Sun, MapPin, Palmtree, Compass, BarChart3, ShieldCheck } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Background3D from "@/components/Background3D";
import { cn } from "@/lib/utils";

const data = [
  { name: "Ene", value: 400 },
  { name: "Feb", value: 440 },
  { name: "Mar", value: 480 },
  { name: "Abr", value: 530 },
  { name: "May", value: 580 },
  { name: "Jun", value: 640 },
];

export default function Home() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      <Background3D />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-6 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Palmtree className="text-sky-400" />
          ROATÁN<span className="text-sky-400">EXPERIENCES</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-sky-400 transition-colors">Experiencias</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Paquetes</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Inversión</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Contacto</a>
        </div>
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
          RESERVAR AHORA
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-10 flex flex-col items-center justify-center min-h-[90vh] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="text-sky-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Descubre el Paraíso en el Caribe
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tighter">
            EXPERIENCIAS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
              ULTIMAGENERACIÓN
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Plataforma líder en ventas de experiencias turísticas en Roatán.
            Tecnología de vanguardia para momentos inolvidables.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-sky-100 transition-all flex items-center gap-2">
              <Compass size={20} /> EXPLORAR ISLA
            </button>
            <button className="border border-white/20 bg-white/5 backdrop-blur-md px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2">
              VER DASHBOARD
            </button>
          </div>
        </motion.div>
      </section>

      {/* Stats/Chart Section */}
      <section className="py-20 px-10 bg-black/40 border-y border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6 flex items-center gap-4">
              <BarChart3 className="text-sky-400" />
              Proyección de Crecimiento
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Nuestra plataforma utiliza algoritmos de Yield Management para optimizar
              la demanda y asegurar un retorno de inversión excepcional.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <div className="text-3xl font-black text-sky-400">+108%</div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">ROI Anual Proyectado</div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <div className="text-3xl font-black text-emerald-400">95%</div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">Puntualidad en Servicio</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="h-[300px] bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #ffffff20" }}
                  itemStyle={{ color: "#38bdf8" }}
                />
                <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={4} dot={{ r: 6, fill: "#38bdf8", strokeWidth: 0 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<ShieldCheck className="text-sky-400" size={32} />}
            title="Seguridad de Clase Mundial"
            description="Cumplimiento con ISO 27001 y PCI DSS. Sus transacciones y datos están protegidos con los estándares más altos."
          />
          <FeatureCard
            icon={<MapPin className="text-emerald-400" size={32} />}
            title="Ubicación Estratégica"
            description="Operando en el corazón de Roatán. Conocimiento local con estándares globales de servicio."
          />
          <FeatureCard
            icon={<Sun className="text-amber-400" size={32} />}
            title="Sostenibilidad"
            description="Comprometidos con la preservación del arrecife y la economía circular de la isla."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-10 text-center text-slate-500 border-t border-white/5 text-sm font-medium tracking-widest uppercase">
        © 2024 ROATÁN EXPERIENCES S. DE R.L. - ARQUITECTURA DE MISIÓN CRÍTICA
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all cursor-default group"
    >
      <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
