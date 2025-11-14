import { Button } from "@/components/ui/button";
import { COMPANY } from "@/const";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contato" className="py-16 md:py-24 bg-blue-600" aria-label="Seção de Contato">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Solicite Seu Orçamento
          </h2>

          <p className="text-lg mb-8 text-blue-100">
            Entre em contato conosco e receba um orçamento personalizado para seus serviços hidráulicos. Nossa equipe está pronta para atendê-lo com transparência e profissionalismo.
          </p>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* WhatsApp */}
            <div className="bg-white/20 backdrop-blur rounded-lg p-6">
              <MessageCircle className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
              <h3 className="font-semibold mb-2">WhatsApp</h3>
              <a href={COMPANY.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-blue-100 hover:text-white" aria-label={`Enviar mensagem via WhatsApp para ${COMPANY.phone}`}>
                {COMPANY.phone}
              </a>
            </div>

            {/* Phone */}
            <div className="bg-white/20 backdrop-blur rounded-lg p-6">
              <Phone className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
              <h3 className="font-semibold mb-2">Telefone</h3>
              <a href={COMPANY.phoneLink} className="text-blue-100 hover:text-white" aria-label={`Ligar para ${COMPANY.phone}`}>
                {COMPANY.phone}
              </a>
            </div>

            {/* Email */}
            <div className="bg-white/20 backdrop-blur rounded-lg p-6">
              <Mail className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
              <h3 className="font-semibold mb-2">E-mail</h3>
              <a href={`mailto:${COMPANY.email}`} className="text-blue-100 hover:text-white" aria-label={`Enviar email para ${COMPANY.email}`}>
                {COMPANY.email}
              </a>
            </div>
          </div>

          {/* Main CTA Button */}
          <a href={COMPANY.whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white w-full md:w-auto mb-6"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chamar no WhatsApp
            </Button>
          </a>

          {/* Address Info */}
          <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-left">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Endereço</h4>
                <p className="text-blue-100">{COMPANY.address}</p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <p className="text-blue-100 mt-6 text-sm">
            Atendimento: {COMPANY.hours}
          </p>
        </div>
      </div>
    </section>
  );
}
