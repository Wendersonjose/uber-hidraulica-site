import { Button } from "@/components/ui/button";
import { COMPANY } from "@/const";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="localizacao" className="py-16 md:py-24 bg-gray-50" aria-label="Seção de Localização">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossa Localização
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visite-nos em Uberlândia e conheça nossa estrutura profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Rua+Madri+600+Tibery+Uberlândia+MG&zoom=17&maptype=roadmap"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Uber-Hidráulica - Rua Madri, 600, Tibery, Uberlândia"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h3>
            </div>

            {/* Address */}
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Endereço</h4>
                <p className="text-gray-600">{COMPANY.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <Phone className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Telefone / WhatsApp</h4>
                <a href={COMPANY.phoneLink} className="text-blue-600 hover:underline">
                  {COMPANY.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">E-mail</h4>
                <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                  {COMPANY.email}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Horário</h4>
                <p className="text-gray-600">{COMPANY.hours}</p>
              </div>
            </div>

            {/* View Route Button */}
            <div className="pt-4">
              <a href={COMPANY.mapsLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Ver Rota no Google Maps
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
