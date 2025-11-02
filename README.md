# VVSystem - Sistema de Gestão Contábil

Sistema completo de gestão contábil desenvolvido em React com JavaScript, oferecendo funcionalidades essenciais para gerenciamento financeiro de empresas.

## 🚀 Funcionalidades

### Módulo Contábil
- **Autenticação de Usuários**: Login seguro com validação
- **Dashboard Interativo**: Visão geral com gráficos e métricas em tempo real
- **Gestão de Clientes**: CRUD completo para cadastro de clientes
- **Lançamentos Contábeis**: Controle de receitas e despesas
- **Relatórios Financeiros**: Análises detalhadas com exportação para CSV

### Módulo Departamento Pessoal
- **Gestão de Empresas**: Controle completo das empresas do grupo
- **Gestão de Funcionários**: CRUD com controle de admissões e rescisões
- **Dashboard RH**: Métricas específicas de recursos humanos
- **Controle de Admissões**: Processo completo de contratação
- **Gestão de Rescisões**: Controle de desligamentos com motivos
- **Relatórios de RH**: Análises por empresa, departamento e período

### Características Gerais
- **Interface Responsiva**: Design moderno e intuitivo
- **Módulos Integrados**: Comunicação entre todas as áreas

## 🌟 Funcionalidades e Diferenciais

### Módulos Integrados
O VVSystem oferece integração completa entre módulos contábeis, fiscais e departamento pessoal, permitindo que todas as áreas conversem entre si. Essa funcionalidade reduz o trabalho manual e minimiza a possibilidade de erros no processo de lançamento e apuração de dados. O sistema contábil é completo desde a sua versão inicial.

### Acessibilidade Total
Por ser 100% em nuvem (preparado para deploy), o VVSystem permite que profissionais acessem o sistema de qualquer lugar com uma conexão de internet. Isso facilita o trabalho remoto e possibilita que o contador acompanhe suas obrigações mesmo fora do escritório, o que é especialmente vantajoso em viagens.

### Gestão Automatizada
O sistema inclui funcionalidades para alertas e lembretes automáticos para obrigações fiscais e trabalhistas (preparado para integração com eSocial, Reinf, DCTFWeb e muito mais). Isso ajuda a manter os prazos em dia, evitando multas e penalidades.

### Segurança e Backup
Com estrutura preparada para backup automático, o VVSystem protege os dados do escritório de perdas inesperadas. O sistema utiliza as melhores práticas de segurança para proteger informações sensíveis.

### Interface Online Moderna
O VVSystem oferece uma interface online moderna e intuitiva que proporciona acesso fácil e conveniente ao sistema. Através dela os usuários podem gerenciar suas atividades contábeis de qualquer local com internet. Essa plataforma proporciona uma experiência integrada e eficiente, simplificando as tarefas contábeis e financeiras.

## 🛠️ Tecnologias Utilizadas

- **React 18**: Framework JavaScript para interfaces
- **React Router DOM**: Roteamento da aplicação
- **Recharts**: Biblioteca para gráficos e visualizações
- **Lucide React**: Ícones modernos
- **Vite**: Ferramenta de build rápida
- **Axios**: Cliente HTTP (preparado para integração com APIs)
- **React Hook Form**: Gerenciamento de formulários
- **Date-fns**: Manipulação de datas

## 📋 Pré-requisitos

- Node.js versão 20.19+ ou 22.12+
- NPM ou Yarn

## 🔧 Instalação e Configuração

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd contability
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o projeto**
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**
   - Abra o navegador em `http://localhost:5173`

## 🔐 Credenciais de Acesso

O sistema agora suporta múltiplos usuários com diferentes níveis de acesso:

### **👑 Administrador**
- **Email**: victor@contabilidade.com
- **Senha**: admin123
- **Permissões**: Acesso total, gerenciamento de usuários e carteiras

### **📊 Contador**
- **Email**: maria@contabilidade.com
- **Senha**: maria123
- **Carteira**: Clientes 1, 3 e 5
- **Permissões**: Clientes, transações e relatórios

### **🔍 Analista Fiscal**
- **Email**: joao@contabilidade.com
- **Senha**: joao123
- **Carteira**: Clientes 2, 4 e 6
- **Permissões**: Clientes e transações

### **👥 Recursos Humanos**
- **Email**: ana@contabilidade.com
- **Senha**: ana123
- **Carteira**: Todos os clientes (para RH)
- **Permissões**: Empresas, funcionários e dashboard RH

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Layout.jsx      # Layout principal da aplicação
│   └── ProtectedRoute.jsx # Proteção de rotas autenticadas
├── contexts/           # Contextos React (Estado global)
│   ├── AuthContext.jsx # Contexto de autenticação
│   └── DataContext.jsx # Contexto de dados
├── pages/              # Páginas da aplicação
│   ├── Login.jsx       # Página de login
│   ├── Dashboard.jsx   # Dashboard principal personalizado
│   ├── Clients.jsx     # Gestão de clientes (filtrada por carteira)
│   ├── ClientOverview.jsx # Visão geral integrada do cliente
│   ├── Transactions.jsx # Lançamentos contábeis (filtrados)
│   ├── Reports.jsx     # Relatórios financeiros (por carteira)
│   ├── UserManagement.jsx # Gerenciamento de usuários (admin)
│   └── Companies.jsx   # Gestão de empresas
├── services/           # Serviços e APIs
├── utils/              # Utilitários e helpers
├── hooks/              # Custom hooks
├── App.jsx             # Componente principal
└── main.jsx           # Ponto de entrada da aplicação
```

## ✨ Sistema Multi-Usuário

### 🔐 Autenticação Avançada
- **4 perfis de usuário** com permissões específicas
- **Carteiras individuais** de clientes por usuário
- **Controle de responsabilidade** dinâmico por empresa
- **Gerenciamento de portfólio** exclusivo para administradores
- Sistema de login seguro com validação e sessão persistente

### 👑 Perfil Administrador
- Acesso completo a todos os clientes e funcionalidades
- **Gerenciamento de usuários** e atribuição de carteiras
- **Alteração de responsável** por empresa em tempo real
- Visualização de portfólios de todos os usuários
- Interface exclusiva de administração

### 📊 Perfis Operacionais
- **Contador**: Acesso a clientes específicos com permissões completas
- **Analista Fiscal**: Foco em clientes e transações da sua carteira
- **Recursos Humanos**: Acesso a funcionários de todos os clientes
- **Dashboard personalizado** baseado no perfil e carteira

### 🎯 Controle de Acesso
- **Filtragem automática** de dados por carteira do usuário
- **Validação de permissões** em todas as operações CRUD
- **Interface adaptativa** que mostra apenas recursos permitidos
- **Segurança por camadas** em contextos e componentes

## 💡 Funcionalidades Detalhadas

### Dashboard Personalizado
- **Saudação personalizada** com nome do usuário e cargo
- Cards com resumo financeiro **filtrado por carteira**
- Gráfico de barras com comparativo mensal dos clientes do usuário
- Gráfico de pizza com distribuição por categorias da carteira
- Lista de transações recentes **específicas do usuário**

### Gestão de Clientes Inteligente
- **Visão filtrada** automaticamente por carteira do usuário
- **Visão geral integrada** com sistema de abas organizado
- **Controle de responsabilidade** visível em cada cliente
- Cadastro completo com validação (respeitando permissões)
- Interface em cards responsivos com **informações do responsável**

### Lançamentos Contábeis
- Cadastro de receitas e despesas
- Categorização automática
- Filtros por tipo, cliente e período
- Visualização tabular com ações

### Gestão de Empresas
- CRUD completo de empresas do grupo
- Controle de CNPJ, endereço e contatos
- Vinculação com funcionários
- Interface moderna e responsiva

### Gestão de Funcionários
- Cadastro completo com dados pessoais
- Controle de admissões com data e cargo
- Processo de rescisão com motivos
- Reativação de funcionários
- Filtros por status, empresa e busca textual
- Cálculo automático de tempo de serviço

### Dashboard RH
- Métricas de funcionários ativos/desligados
- Gráficos por empresa e departamento
- Evolução de admissões e rescisões
- Lista de aniversariantes próximos
- Funcionários recém-admitidos
- Folha de pagamento total

### Relatórios Personalizados
- Análise por período customizável **da carteira do usuário**
- Filtros por cliente (limitado à carteira)
- Gráficos interativos com dados específicos
- Exportação para CSV (dados filtrados)
- Relatório detalhado por cliente **com permissão de acesso**

### Gerenciamento de Usuários (Exclusivo Admin)
- **Visualização de todos os usuários** e suas carteiras
- **Atribuição dinâmica** de clientes para usuários
- **Alteração de responsável** por empresa em tempo real
- **Controle de portfólio** com interface drag-and-drop intuitiva
- **Painéis de estatísticas** de distribuição de clientes por usuário

## 🔄 Estado da Aplicação

O sistema utiliza React Context para gerenciamento de estado, oferecendo:
- **AuthContext**: Controle de autenticação e usuário logado
- **DataContext**: Gerenciamento de clientes, transações e operações CRUD

## 🎨 Interface e Design

- Design responsivo para desktop e mobile
- Sidebar de navegação intuitiva
- Cards informativos com ícones
- Gráficos interativos com Recharts
- Sistema de cores consistente
- Feedback visual para ações do usuário

## 🚀 Próximos Passos

Para evolução do sistema, considere implementar:
- Integração com API REST real
- Autenticação JWT
- Banco de dados persistente
- Múltiplos usuários e permissões
- Backup automático
- Notificações por email
- App mobile com React Native

## 📄 Scripts Disponíveis

- `npm run dev`: Executa em modo desenvolvimento
- `npm run build`: Cria build de produção
- `npm run preview`: Visualiza build de produção
- `npm run lint`: Executa linting do código

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através de:
- Email: suporte@vvsystem.com
- Issues do GitHub

---

Desenvolvido com ❤️ para facilitar a gestão contábil de empresas.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
