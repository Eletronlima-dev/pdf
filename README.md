# EletronLima - Website Oficial

Sistema web para solicitação de orçamentos da EletronLima, empresa especializada em energia solar fotovoltaica e soldas especializadas.

## 🌟 Características

- **Interface Moderna**: Design responsivo com Tailwind CSS e componentes shadcn/ui
- **Geração de PDF**: Exportação automática de orçamentos em PDF
- **Materiais Personalizáveis**: Lista de materiais com opção de adicionar itens customizados
- **Responsive Design**: Otimizado para desktop e mobile
- **Localização Brasileira**: Interface em português brasileiro

## 🚀 Tecnologias

### Frontend
- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes
- **Vite** como build tool
- **Wouter** para roteamento

### Backend
- **Express.js** com TypeScript
- **PostgreSQL** com Drizzle ORM
- **Node.js** runtime

## 📋 Funcionalidades

### Principais Páginas
- **Orçamento** (`/`): Formulário principal para solicitação de orçamentos
- **Home** (`/home`): Informações da empresa e call-to-action
- **Direitos** (`/direitos`): Informações legais e de copyright

### Sistema de Orçamentos
- Formulário completo com dados do cliente
- Seleção de tipo de serviço (Energia Solar / Soldas)
- Lista de materiais com quantidades
- Adição de materiais personalizados
- Cálculo automático de valores
- Exportação em PDF com logo da empresa

## 🛠️ Instalação e Uso

### Pré-requisitos
- Node.js 18+ 
- PostgreSQL
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone https://github.com/seuusuario/eletronlima-website.git
cd eletronlima-website

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Execute as migrações do banco
npm run db:push

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis
- `npm run dev`: Inicia servidor de desenvolvimento
- `npm run build`: Build para produção
- `npm run start`: Inicia servidor de produção
- `npm run db:push`: Sincroniza schema com banco de dados

## 📁 Estrutura do Projeto

```
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilitários e configurações
│   └── index.html         # HTML principal do frontend
├── server/                # Backend Express
│   ├── index.ts          # Servidor principal
│   ├── routes.ts         # Rotas da API
│   ├── storage.ts        # Interface de armazenamento
│   └── db.ts             # Configuração do banco
├── shared/               # Tipos e schemas compartilhados
│   └── schema.ts         # Schemas Drizzle + Zod
├── index.html           # Página de entrada do projeto
└── README.md            # Este arquivo
```

## 🎨 Design System

O projeto utiliza um sistema de cores baseado na identidade visual da EletronLima:

- **Verde Principal**: `#22c55e` (lime-green)
- **Cinza Técnico**: `#4a5568` (tech-gray)
- **Gradientes**: Combinações modernas de verde e cinza

### Componentes Personalizados
- Botões com animações e gradientes
- Inputs com validação visual
- Checkboxes estilizados
- Menu hambúrguer animado
- Cards responsivos

## 📱 Responsividade

O site é totalmente responsivo com breakpoints otimizados:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔒 Segurança

- Validação de dados com Zod
- Sanitização de inputs
- Proteção contra XSS
- Configuração segura de sessões (removida na v2.0)

## 📄 Licença

Projeto proprietário da EletronLima. Todos os direitos reservados.

## 🤝 Contribuição

Este é um projeto privado da empresa EletronLima. Para contribuições ou sugestões, entre em contato através dos canais oficiais da empresa.

## 📞 Contato

**EletronLima**
- Website: [em desenvolvimento]
- Email: [informar email da empresa]
- Telefone: [informar telefone da empresa]

---

Desenvolvido com ❤️ para EletronLima - Energia Solar e Soldas Especializadas