import { DIFFERENTIALS } from "@/const";
import { Award, Users, Zap, MapPin, Clock, Shield } from "lucide-react";

const iconMap: Record<number, React.ReactNode> = {
  1: <Users className="w-8 h-8" />,
  2: <Award className="w-8 h-8" />,
  3: <Shield className="w-8 h-8" />,
  4: <MapPin className="w-8 h-8" />,
  5: <Zap className="w-8 h-8" />,
  6: <Clock className="w-8 h-8" />,
};

export default function DifferentialsSection() {
  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-blue-50" aria-label="Seção de Diferenciais">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conheça o que nos torna a melhor escolha para seus serviços hidráulicos.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIALS.map((differential) => (
            <div key={differential.id} className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-blue-600 mb-4">
                {iconMap[differential.id] || <Award className="w-8 h-8" />}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {differential.title}
              </h3>
              <p className="text-gray-600">{differential.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
