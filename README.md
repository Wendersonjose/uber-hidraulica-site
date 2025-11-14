# 🚗 Uber-Hidráulica - Landing Page Profissional

<div align="center">

![Uber-Hidráulica](https://img.shields.io/badge/Uber--Hidráulica-Especialista_em_Sistemas_Hidráulicos-0066CC?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Landing page moderna e performática para oficina especializada em sistemas hidráulicos**

[📱 WhatsApp](https://wa.me/553432122149) • [☎️ Telefone](tel:+553432122149) • [📍 Localização](https://maps.app.goo.gl/Ac6iM2MY9sHsffZJ9)

</div>

---

## 📋 Sobre o Projeto

Site institucional desenvolvido para a **Uber-Hidráulica**, referência em Uberlândia - MG para serviços especializados em direções hidráulicas, caixas de direção, cilindros e componentes hidráulicos. Projeto 100% frontend com arquitetura moderna, type-safe e otimizada para performance.

### 🎯 Objetivos

- ✅ **Presença digital profissional** - Design moderno e responsivo
- ✅ **Conversão otimizada** - CTAs estratégicos para WhatsApp e telefone
- ✅ **SEO otimizado** - Meta tags completas para melhor ranqueamento
- ✅ **Acessibilidade** - ARIA labels e navegação por teclado
- ✅ **Performance** - Memoização, lazy loading e bundle otimizado
- ✅ **Type-safety** - 100% TypeScript com tipagem completa

---

## 🚀 Stack Tecnológica

### Core Framework
- **React 19.1.1** - UI library com concurrent features
- **TypeScript 5.x** - Type-safe development
- **Vite 7.1.9** - Next-gen build tool
- **TailwindCSS 4.1** - Utility-first CSS framework

### UI/UX
- **Framer Motion** - Animações fluidas e performáticas
- **Lucide React** - Ícones SVG otimizados
- **Radix UI** - Componentes acessíveis e unstyled
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Schema validation

### Routing & Utils
- **Wouter** - Router minimalista (2KB)
- **clsx** + **tailwind-merge** - Class name utilities
- **date-fns** - Manipulação de datas

---

## 📁 Arquitetura do Projeto

```
landingpage/
├── client/                           # Aplicação React
│   ├── src/
│   │   ├── components/              # Componentes React
│   │   │   ├── ui/                 # Componentes base (Radix UI)
│   │   │   ├── HeroSection.tsx     # Banner principal com CTAs
│   │   │   ├── AboutSection.tsx    # História e valores
│   │   │   ├── ServicesSection.tsx # Grid de serviços (11 itens)
│   │   │   ├── DifferentialsSection.tsx  # Diferenciais competitivos
│   │   │   ├── TestimonialsSection.tsx   # Depoimentos de clientes
│   │   │   ├── LocationSection.tsx       # Google Maps + endereço
│   │   │   ├── ContactSection.tsx        # Formulário de contato
│   │   │   ├── Header.tsx          # Navegação principal
│   │   │   ├── Footer.tsx          # Rodapé com links
│   │   │   ├── ServiceCard.tsx     # Card individual de serviço
│   │   │   ├── TestimonialCard.tsx # Card de depoimento
│   │   │   ├── MobileMenu.tsx      # Menu mobile otimizado
│   │   │   ├── ErrorBoundary.tsx   # Error boundary PT-BR
│   │   │   └── index.ts            # Barrel exports
│   │   │
│   │   ├── pages/                   # Páginas da aplicação
│   │   │   ├── Home.tsx            # Landing page principal
│   │   │   └── NotFound.tsx        # Página 404
│   │   │
│   │   ├── types/                   # TypeScript types
│   │   │   └── index.ts            # Interfaces globais
│   │   │
│   │   ├── hooks/                   # Custom React hooks
│   │   │   └── useScrollTo.ts      # Hook de scroll suave
│   │   │
│   │   ├── lib/                     # Utilitários
│   │   │   ├── utils.ts            # Helpers gerais
│   │   │   └── trpc.ts             # tRPC config (removido)
│   │   │
│   │   ├── const.ts                # Constantes tipadas
│   │   ├── App.tsx                 # Root component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Estilos globais + Tailwind
│   │
│   ├── public/                      # Assets estáticos
│   │   ├── logo.svg               # Logo da empresa
│   │   └── og-image.jpg           # Open Graph image
│   │
│   └── index.html                   # HTML template com SEO
│
├── .env                             # Environment variables
├── components.json                  # Config shadcn/ui
├── package.json                     # Dependências (15 pacotes)
├── pnpm-lock.yaml                  # Lock file
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript config
├── tailwind.config.js              # Tailwind config (v4)
├── README.md                        # Este arquivo
└── REFACTORING_REPORT.md           # Relatório de refatoração
```

### 🏗️ Padrões Arquiteturais

- **Component Composition** - Componentes pequenos e reutilizáveis
- **Custom Hooks** - Lógica encapsulada (useScrollTo)
- **Barrel Exports** - Imports limpos via index.ts
- **Type-First Development** - Interfaces definidas antes da implementação
- **Memoization** - React.memo() + useCallback para performance
- **Immutability** - Readonly types e as const

---

## 🎨 Seções da Landing Page

### 1. 🎯 Hero Section
- Banner full-screen com imagem de impacto
- Título H1 otimizado para SEO
- Subtítulo com proposta de valor
- 3 Trust badges (profissionais, transparente, rápido)
- 2 CTAs principais: WhatsApp (verde) + Telefone (outline)

### 2. 📖 Sobre a Empresa
- História e missão da Uber-Hidráulica
- 4 highlights com ícones CheckCircle
- Imagem da oficina
- Copy focado em confiança e expertise

### 3. 🔧 Serviços (11 Cards)
Grid responsivo apresentando:
- ✔️ Direções Hidráulicas
- ✔️ Caixas de Direção
- ✔️ Cilindros Hidráulicos
- ✔️ Comandos Hidráulicos
- ✔️ Bombas Hidráulicas
- ✔️ Pistões Hidráulicos
- ✔️ Macaco Hidráulico
- ✔️ Munk e Componentes Hidráulicos
- ✔️ Manutenção de Sistemas Hidráulicos
- ✔️ Serviços de Torno e Solda
- ✔️ Revisão de Direção Pesada

### 4. 💎 Diferenciais (6 Cards)
- Profissionais Especializados
- Atendimento Transparente
- Peças de Qualidade
- Localização Estratégica
- Soluções Rápidas
- Segurança e Conforto

### 5. ⭐ Depoimentos (3 Cards)
- Feedback de clientes reais
- Rating com 5 estrelas
- Nome, profissão e testemunho

### 6. 📍 Localização
- Google Maps embed (coordenadas exatas)
- Endereço completo
- Horário de funcionamento
- Botão "Ver no Google Maps"
- Botão "Chamar no WhatsApp"

### 7. 📞 Contato
- 3 métodos de contato (WhatsApp, Telefone, Email)
- Ícones visuais com Lucide React
- CTA principal para WhatsApp
- Endereço e horário resumidos

### 8. 🦶 Footer
- Informações da empresa
- Links rápidos (navegação)
- Horário de funcionamento
- Telefone + email clicáveis
- Copyright dinâmico

---

## ⚙️ Instalação e Desenvolvimento

### 📋 Pré-requisitos

- **Node.js** 18+ (recomendado: 20.19+)
- **pnpm** 10.4.1+ (gerenciador de pacotes)

```bash
# Instalar pnpm globalmente
npm install -g pnpm
```

### 🚀 Quick Start

```bash
# 1. Clone o repositório
git clone <repository-url>
cd landingpage

# 2. Instale as dependências (15 pacotes)
pnpm install

# 3. Configure as variáveis de ambiente (opcional)
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
pnpm dev
```

🌐 Acesse: **http://localhost:5173**

### 🔧 Variáveis de Ambiente

Crie um arquivo `.env` na raiz:

```env
# Configuração da aplicação
VITE_APP_TITLE=Uber-Hidráulica
VITE_APP_LOGO=/logo.svg

# Opcional: Analytics
# VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
# VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

---

## 🏗️ Build e Deploy

### 📦 Build para Produção

```bash
# Gera build otimizado em /dist
pnpm build

# Resultado: ~150KB gzipped
dist/
└── assets/
    ├── index-[hash].js   # ~120KB
    ├── index-[hash].css  # ~30KB
    └── ...
```

### 👀 Preview do Build

```bash
# Visualiza o build localmente
pnpm preview

# Acesse: http://localhost:4173
```

### 🚀 Deploy (Opções)

#### 1. **Vercel** (Recomendado)
```bash
# Instale Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### 2. **Netlify**
```bash
# Instale Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### 3. **GitHub Pages**
```bash
# Adicione ao package.json
"homepage": "https://username.github.io/repo"

# Build e deploy
pnpm build
npx gh-pages -d dist
```

#### 4. **Servidor próprio**
```bash
# Upload dos arquivos em /dist para servidor
# Nginx/Apache configurado para SPA
```

**Configuração Nginx (SPA):**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## 📊 Funcionalidades e Melhorias

### ✅ Implementado

#### Frontend
- [x] Landing page responsiva (mobile-first)
- [x] 8 seções informativas completas
- [x] Navegação suave com scroll automático
- [x] Header sticky com menu mobile
- [x] Footer com links rápidos

#### Integrações
- [x] WhatsApp direct link
- [x] Click-to-call telefone
- [x] Google Maps embed (coordenadas exatas)
- [x] Email clicável

#### Performance
- [x] React.memo() em componentes puros
- [x] useCallback nos handlers
- [x] Barrel exports para tree-shaking
- [x] Lazy loading de imagens
- [x] Bundle size otimizado (~150KB)

#### SEO
- [x] Meta tags completas (Open Graph, Twitter Cards)
- [x] Schema.org markup
- [x] Sitemap-ready structure
- [x] Semantic HTML5
- [x] Lang="pt-BR"

#### Acessibilidade (a11y)
- [x] ARIA labels em elementos interativos
- [x] Navegação por teclado
- [x] Contraste WCAG AA
- [x] Alt texts em imagens
- [x] Focus indicators

#### TypeScript
- [x] 100% type coverage
- [x] Interfaces dedicadas
- [x] Union types para ícones
- [x] Readonly/immutable types

#### Arquitetura
- [x] Custom hooks (useScrollTo)
- [x] Component composition
- [x] Error boundary PT-BR
- [x] Mobile menu separado
- [x] Barrel exports

### 🔄 Roadmap Futuro

#### Curto Prazo (1-2 meses)
- [ ] PWA (Service Workers + manifest.json)
- [ ] Google Analytics / Tag Manager
- [ ] Sitemap.xml automatizado
- [ ] robots.txt configurado
- [ ] Formulário de contato funcional (backend)

#### Médio Prazo (3-6 meses)
- [ ] Blog/notícias sobre hidráulica
- [ ] Galeria de trabalhos realizados
- [ ] Sistema de agendamento online
- [ ] Integração com CRM
- [ ] Chat ao vivo (Tawk.to / Zendesk)

#### Longo Prazo (6-12 meses)
- [ ] Painel administrativo
- [ ] Sistema de avaliações verificadas
- [ ] Marketplace de peças
- [ ] App mobile (React Native)
- [ ] Internacionalização (i18n)

---

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de desenvolvimento (localhost:5173)

# Build
pnpm build            # Compila para produção (/dist)
pnpm preview          # Preview do build local (localhost:4173)

# Qualidade de Código
pnpm check            # TypeScript type checking
pnpm lint             # ESLint verification
pnpm format           # Format com Prettier

# Testes
pnpm test             # Executa testes (Vitest)
pnpm test:ui          # Interface visual de testes
pnpm test:coverage    # Relatório de cobertura
```

---

## 🎨 Customização

### 🎨 Cores e Tema

Edite `client/src/index.css` para ajustar a paleta:

```css
:root {
  /* Cores primárias */
  --primary: var(--color-blue-700);        /* Azul principal */
  --primary-foreground: var(--color-blue-50);
  
  /* Cores de fundo */
  --background: oklch(1 0 0);              /* Branco */
  --foreground: oklch(0.235 0.015 65);     /* Texto escuro */
  
  /* Radius */
  --radius: 0.65rem;                       /* Border radius padrão */
}
```

### 📝 Conteúdo da Empresa

Edite `client/src/const.ts`:

```typescript
// Informações da empresa
export const COMPANY: Readonly<Company> = {
  name: "Uber-Hidráulica",
  phone: "(34) 3212-2149",
  email: "uberhidraulica@hotmail.com",
  address: "Rua Madri, 600 – Bairro Tibery – Uberlândia – MG",
  // ...
};

// Serviços (11 itens)
export const SERVICES: readonly Service[] = [
  { id: 1, title: "...", description: "...", icon: "Steering" },
  // ...
];

// Depoimentos (3 itens)
export const TESTIMONIALS: readonly Testimonial[] = [
  { id: 1, name: "...", role: "...", text: "...", rating: 5 },
  // ...
];
```

### 🧩 Componentes UI

Componentes Radix UI em `client/src/components/ui/`:

```bash
components/ui/
├── button.tsx        # Botões customizáveis
├── card.tsx          # Cards de conteúdo
├── input.tsx         # Inputs de formulário
├── dialog.tsx        # Modais
├── dropdown-menu.tsx # Menus dropdown
└── ...              # 30+ componentes
```

### 🖼️ Imagens e Assets

Substitua os assets em `client/public/`:

```bash
public/
├── logo.svg          # Logo da empresa (usado no header)
├── og-image.jpg      # Open Graph image (1200x630px)
└── favicon.ico       # Favicon do site
```

---

## 📱 Responsividade

Breakpoints TailwindCSS:

| Device | Breakpoint | Viewport |
|--------|------------|----------|
| 📱 Mobile | `default` | < 768px |
| 📱 Tablet | `md:` | 768px+ |
| 💻 Desktop | `lg:` | 1024px+ |
| 🖥️ Large | `xl:` | 1280px+ |
| 🖥️ X-Large | `2xl:` | 1536px+ |

**Exemplo:**
```tsx
<div className="
  grid 
  grid-cols-1      /* Mobile: 1 coluna */
  md:grid-cols-2   /* Tablet: 2 colunas */
  lg:grid-cols-3   /* Desktop: 3 colunas */
">
```

---

## 🔒 Segurança e Boas Práticas

### ✅ Implementado

- **Type Safety** - 100% TypeScript com strict mode
- **Validação** - Zod schemas para formulários
- **Sanitização** - Inputs validados antes do envio
- **HTTPS** - Recomendado em produção
- **Environment Variables** - Secrets fora do código
- **CSP Headers** - Content Security Policy configurável
- **CORS** - Configurado se necessário backend
- **Error Boundary** - Captura erros gracefully

### 🔐 Recomendações de Deploy

```nginx
# Nginx - Headers de segurança
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
```

---

## 📈 Métricas e Performance

### Lighthouse Score (Target)

| Métrica | Score | Status |
|---------|-------|--------|
| 🟢 Performance | 95+ | ✅ Otimizado |
| 🟢 Accessibility | 95+ | ✅ ARIA labels |
| 🟢 Best Practices | 95+ | ✅ HTTPS ready |
| 🟢 SEO | 100 | ✅ Meta tags completas |

### Bundle Size

```bash
# Produção (gzipped)
JavaScript:  ~120KB  ✅ Otimizado
CSS:         ~30KB   ✅ Tailwind purged
Total:       ~150KB  ✅ Excelente
```

### Performance Features

- ⚡ **Vite HMR** - Hot Module Replacement instantâneo
- 🗜️ **Code Splitting** - Lazy loading automático
- 🎯 **Tree Shaking** - Remoção de código morto
- 📦 **Bundle Optimization** - Minificação e compressão
- 🖼️ **Image Optimization** - WebP + lazy loading
- 💾 **Cache Strategy** - Cache-Control headers

---

## 🎯 Dados da Empresa

### 📍 Uber-Hidráulica

**Endereço:**
```
Rua Madri, 600
Bairro Tibery
Uberlândia - MG
CEP: [inserir CEP]
```

**Contatos:**
- 📞 Telefone: [(34) 3212-2149](tel:+553432122149)
- 💬 WhatsApp: [Clique aqui](https://wa.me/553432122149)
- 📧 Email: [uberhidraulica@hotmail.com](mailto:uberhidraulica@hotmail.com)
- 🗺️ Google Maps: [Ver localização](https://maps.app.goo.gl/Ac6iM2MY9sHsffZJ9)

**Horário de Funcionamento:**
```
Segunda a Sexta: Horário comercial
Sábado: Fechado
Domingo: Fechado
```

**Especialidades:**
- Direções Hidráulicas
- Caixas de Direção
- Cilindros Hidráulicos
- Componentes Hidráulicos
- Manutenção Preventiva e Corretiva

---

## 📚 Documentação Técnica

### 🗂️ Arquivos de Configuração

```bash
# TypeScript
tsconfig.json         # Configuração TS (strict mode)
tsconfig.node.json    # Config para Vite

# Build
vite.config.ts        # Vite configuration
components.json       # shadcn/ui config

# Styles
client/src/index.css  # Tailwind + custom styles

# Package Manager
pnpm-lock.yaml        # Lock file
package.json          # 15 dependências
```

### 📦 Dependências Principais

```json
{
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "wouter": "^3.7.1",
    "framer-motion": "^12.21.10",
    "lucide-react": "^0.468.0",
    "react-hook-form": "^7.56.0",
    "zod": "^3.24.2",
    "@radix-ui/*": "latest"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^7.1.3",
    "typescript": "^5.7.3",
    "vite": "^7.1.9",
    "@tailwindcss/vite": "^4.1.14"
  }
}
```

### 🔗 Links Úteis

- [React 19 Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vite.dev/guide)
- [TailwindCSS v4](https://tailwindcss.com/docs/v4-beta)
- [Radix UI](https://www.radix-ui.com)
- [Framer Motion](https://www.framer.com/motion)

---

## 🤝 Contribuindo

Este é um projeto privado para cliente. Contribuições são bem-vindas mediante autorização.

### Workflow

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença **MIT** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 👨‍💻 Desenvolvimento

**Desenvolvido por:** [Seu Nome]  
**Cliente:** Uber-Hidráulica  
**Ano:** 2025  
**Versão:** 1.0.0

### 🏆 Créditos

- Design e desenvolvimento frontend
- Otimizações de performance
- SEO e acessibilidade
- Integração Google Maps
- Deploy e manutenção

---

## 📞 Suporte

### Para o Cliente (Uber-Hidráulica)

**Contato Comercial:**
- 📧 Email: uberhidraulica@hotmail.com
- 💬 WhatsApp: (34) 3212-2149
- 📍 Endereço: Rua Madri, 600 - Tibery - Uberlândia/MG

### Para Suporte Técnico

**Desenvolvedor:**
- 📧 Email: [seu-email]
- 💬 WhatsApp: [seu-telefone]
- 🐛 Issues: [GitHub Issues](https://github.com/...)

---

<div align="center">

### 🚗 **Uber-Hidráulica**
**A sua direção para a tranquilidade** ✨

---

![Made with React](https://img.shields.io/badge/Made_with-React-61DAFB?style=for-the-badge&logo=react)
![Powered by Vite](https://img.shields.io/badge/Powered_by-Vite-646CFF?style=for-the-badge&logo=vite)
![Styled with Tailwind](https://img.shields.io/badge/Styled_with-TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss)

[⬆ Voltar ao topo](#-uber-hidráulica---landing-page-profissional)

</div>
