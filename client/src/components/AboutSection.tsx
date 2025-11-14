import React from "react";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    "Diagnóstico preciso",
    "Manutenção completa",
    "Profissionais altamente qualificados",
    "Atendimento honesto e transparente",
  ];

  return (
    <section id="sobre" className="py-16 md:py-24 bg-gray-50" aria-label="Seção Sobre a Empresa">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop"
              alt="Uber-Hidráulica - Oficina"
              className="rounded-lg shadow-lg"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Sobre a Uber-Hidráulica
            </h2>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Com anos de experiência e um compromisso inabalável com a excelência, a <strong>Uber-Hidráulica</strong> é a referência em Uberlândia e região para serviços especializados em sistemas hidráulicos. Somos mestres em <strong>direções hidráulicas</strong>, <strong>caixas de direção</strong>, <strong>cilindros</strong> e <strong>componentes hidráulicos</strong>.
            </p>

            <p className="text-gray-700 mb-8 leading-relaxed">
              Nossa missão é garantir a sua segurança e o desempenho ideal do seu veículo ou equipamento. Para isso, oferecemos um diagnóstico preciso e uma manutenção completa, conduzidos por profissionais altamente qualificados. Pautamos nosso atendimento na honestidade e transparência total, assegurando que você compreenda cada etapa do serviço e tenha a máxima confiança no resultado.
            </p>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>

            <p className="text-gray-700 mt-8 font-semibold">
              Escolha a Uber-Hidráulica: a sua direção para a tranquilidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
