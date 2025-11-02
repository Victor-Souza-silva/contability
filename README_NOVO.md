# 🏢 Sistema de Gestão Contábil & RH

Um sistema completo e moderno de gestão contábil desenvolvido com React e Vite, incluindo funcionalidades avançadas de RH, departamento pessoal e **gestão de funcionários por empresa com sistema de avisos**.

## ✨ **Funcionalidades Principais**

### 📊 **Dashboard Financeiro**
- Visão geral das finanças com gráficos interativos
- Indicadores de performance em tempo real
- Cards com estatísticas principais
- Resumo de transações recentes

### 👥 **Gestão de Clientes**
- Cadastro completo com busca avançada
- Histórico de transações por cliente
- Gerenciamento de informações de contato
- Interface responsiva e intuitiva

### 💰 **Lançamentos Contábeis**
- Registro de receitas e despesas
- Categorização automática de transações
- Associação inteligente com clientes
- Controle temporal e financeiro

### 🏢 **Gestão Avançada de Empresas**
- Cadastro de empresas do grupo
- **✅ Gestão individual de funcionários por empresa**
- **✅ Estatísticas em tempo real por empresa**
- **✅ Navegação direta para gestão de RH**
- Informações completas (CNPJ, endereço, contatos)

### 👤 **Sistema Completo de Funcionários**
- **✅ Gestão por empresa individual**
- **✅ Sistema robusto de avisos e notificações**
- **✅ Controle de status (Ativo, Inativo, Desligado)**
- **✅ Processos automatizados de admissão e rescisão**
- Histórico profissional completo

### 🔔 **Sistema Inteligente de Avisos**
- **✅ Avisos personalizados por funcionário**
- **✅ Três níveis de prioridade (Alta, Média, Baixa)**
- **✅ Quatro tipos de aviso (Info, Sucesso, Aviso, Erro)**
- **✅ Dashboard centralizado com avisos pendentes**
- **✅ Notificações automáticas de mudanças**
- **✅ Sistema de leitura e controle**

### 📈 **Dashboard de RH Avançado**
- **✅ Painel de avisos por prioridade**
- **✅ Estatísticas completas por empresa**
- **✅ Navegação rápida entre funcionários**
- Gráficos de funcionários e tendências
- Controle de folha de pagamento
- Histórico de admissões e rescisões

### 📋 **Relatórios Financeiros**
- Relatórios detalhados por período
- Exportação de dados
- Análises comparativas
- Gráficos de performance

### 🔐 **Segurança e Autenticação**
- Sistema de login com Context API
- Controle de sessão persistente
- Rotas protegidas
- Interface de usuário personalizada

## 🎯 **Recursos Exclusivos Implementados**

### 🏢 **Gestão Individual por Empresa**
- **Página exclusiva**: `/companies/:id/employees`
- **CRUD completo** de funcionários
- **Estatísticas em tempo real**: funcionários, avisos, folha salarial
- **Filtros inteligentes** por status e busca textual
- **Cards informativos** com métricas importantes

### 🔔 **Sistema de Avisos Profissional**
```javascript
// Estrutura de Aviso
{
  id: 1,
  type: 'warning',           // info, success, warning, error
  title: 'Documentos Pendentes',
  message: 'Atualizar documentos até 10/10/2024',
  priority: 'high',          // low, medium, high
  date: '2024-10-01',
  read: false,
  employeeName: 'João Silva',
  employeeId: 1
}
```

### 📊 **Dashboard Inteligente**
- **Cards dinâmicos** com estatísticas atualizadas
- **Painel expansível** de avisos pendentes
- **Código de cores** para prioridades
- **Navegação contextual** entre seções
- **Alertas visuais** para situações críticas

## 🎨 **Design Moderno e Responsivo**

### **Visual Glassmorphism**
- **Efeito Glass** com backdrop-filter
- **Gradientes dinâmicos** e animações suaves
- **Cards translúcidos** com bordas sutis
- **Sombras profissionais** e hover effects

### **Interface Intuitiva**
- **Sidebar responsiva** com navegação clara
- **Header moderno** com informações do usuário
- **Botões com gradiente** e feedback visual
- **Formulários elegantes** com validação

### **Animações e Transições**
```css
/* Exemplo de estilo implementado */
.card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}
```

## 🛠️ **Stack Tecnológica**

- **⚛️ React 18** - Framework JavaScript moderno
- **⚡ Vite 7.1.9** - Build tool ultrarrápido
- **🎯 React Router DOM 7.9.3** - Roteamento SPA
- **📊 Recharts 3.2.1** - Gráficos interativos
- **🎨 Lucide React** - Biblioteca de ícones moderna
- **🔄 Context API** - Gerenciamento de estado
- **💎 CSS Modules** - Estilização componentizada
- **🟢 Node.js 22.14.0+** - Runtime JavaScript

## 📋 **Requisitos do Sistema**

- **Node.js** 20.19+ ou 22.12+ (obrigatório para Vite 7.1.9)
- **npm** 10.0+ ou **yarn** 1.22+
- **Navegador moderno** com suporte a ES6+

## ⚙️ **Instalação Completa**

### **1. Preparação do Ambiente**
```bash
# Verifique a versão do Node.js
node --version  # Deve ser 20.19+ ou 22.12+

# Se necessário, atualize com nvm
nvm install node
nvm use node
```

### **2. Configuração do Projeto**
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd contability

# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev
```

### **3. Acesso ao Sistema**
- **URL**: `http://localhost:5174`
- **Login**: `admin@contabilidade.com`
- **Senha**: `admin123`

## 🎯 **Guia de Uso Completo**

### **📋 Gestão de Funcionários por Empresa**

1. **Acesse "Empresas"** no menu lateral
2. **Visualize cards** com estatísticas de cada empresa
3. **Clique em "Gerenciar"** ou no ícone de usuários
4. **Gerencie funcionários** individualmente:
   - ➕ Adicionar novos funcionários
   - ✏️ Editar informações existentes
   - 💬 Adicionar avisos personalizados
   - 🔄 Alterar status (Ativo/Inativo/Desligado)
   - 🗑️ Remover funcionários

### **🔔 Sistema de Avisos**

#### **Criando Avisos**
1. **Na lista de funcionários** → Clique no ícone de mensagem
2. **Escolha o tipo**: Informação, Sucesso, Aviso, Erro
3. **Defina prioridade**: Alta, Média, Baixa
4. **Adicione título** e mensagem detalhada
5. **Confirme** para criar o aviso

#### **Gerenciando Avisos**
- **👁️ Visualizar**: Clique no ícone "olho" para ver detalhes
- **✅ Marcar como lido**: Clique no ícone de check
- **🗑️ Remover**: Delete avisos desnecessários

### **📊 Dashboard de RH**
1. **Acesse "RH Dashboard"** no menu
2. **Visualize estatísticas** gerais do sistema
3. **Clique em "Avisos"** para ver pendências por prioridade
4. **Navegue rapidamente** para funcionários específicos
5. **Monitore gráficos** de tendências de RH

## 📁 **Arquitetura do Sistema**

```
src/
├── 📁 components/
│   ├── Layout.jsx              # Layout principal com sidebar
│   └── ProtectedRoute.jsx      # Proteção de rotas
├── 📁 contexts/
│   ├── AuthContext.jsx         # Autenticação
│   └── DataContext.jsx         # Dados globais + RH
├── 📁 pages/
│   ├── Dashboard.jsx           # Dashboard principal
│   ├── Companies.jsx           # Lista de empresas
│   ├── CompanyEmployees.jsx    # 🆕 Gestão por empresa
│   ├── Employees.jsx           # Lista geral
│   ├── HRDashboard.jsx         # Dashboard de RH
│   ├── Clients.jsx             # Gestão de clientes
│   ├── Transactions.jsx        # Lançamentos
│   ├── Reports.jsx             # Relatórios
│   └── Login.jsx               # Autenticação
├── App.jsx                     # Roteamento principal
├── App.css                     # Estilos globais
└── main.jsx                    # Entry point
```

## 🔄 **Fluxo de Dados**

### **Context API - DataContext**
```javascript
// Estado global gerenciado
{
  companies: [],        // Lista de empresas
  employees: [],        // Funcionários com avisos
  clients: [],         // Clientes
  transactions: [],    // Transações financeiras
  
  // Funções de RH
  addNoticeToEmployee,
  markNoticeAsRead,
  updateEmployeeStatus,
  getCompanyStats,
  getNoticesByPriority
}
```

### **Roteamento Avançado**
```javascript
// Rotas implementadas
/dashboard                    // Dashboard principal
/companies                    // Lista de empresas
/companies/:id/employees      // 🆕 Gestão por empresa
/employees                    // Lista geral de funcionários
/hr-dashboard                 // Dashboard de RH
/clients                      // Gestão de clientes
/transactions                 // Lançamentos contábeis
/reports                      // Relatórios financeiros
```

## 🚀 **Roadmap de Funcionalidades**

### **🔄 Em Desenvolvimento**
- [ ] **API REST** para persistência
- [ ] **Sistema de permissões** granular
- [ ] **Notificações push** em tempo real
- [ ] **Relatórios PDF** exportáveis

### **📋 Próximas Versões**
- [ ] **Multi-tenancy** para múltiplas empresas
- [ ] **Integração contábil** avançada
- [ ] **Mobile app** React Native
- [ ] **IA para insights** automáticos

### **🎯 Melhorias Planejadas**
- [ ] **Auditoria completa** de ações
- [ ] **Backup automático** na nuvem
- [ ] **Integração com APIs** governamentais
- [ ] **Workflow** de aprovações

## 🤝 **Contribuindo para o Projeto**

### **🔧 Setup para Desenvolvimento**
```bash
# Fork o repositório
git clone https://github.com/SEU-USERNAME/contability
cd contability

# Crie uma branch para sua feature
git checkout -b feature/nova-funcionalidade

# Instale dependências
npm install

# Execute em modo dev
npm run dev
```

### **📝 Padrões de Código**
- **ES6+** syntax
- **Functional Components** com Hooks
- **CSS Modules** para estilização
- **PropTypes** para validação
- **Comentários** em português

### **🎯 Pull Request**
1. **Teste** todas as funcionalidades
2. **Documente** mudanças importantes
3. **Siga** os padrões de commit
4. **Adicione** screenshots se necessário

## 📄 **Licença**

Este projeto está licenciado sob a **MIT License**. Consulte o arquivo [LICENSE](LICENSE) para detalhes completos.

---

## 🎉 **Créditos**

**Desenvolvido com 💜 para transformar a gestão empresarial**

- **Frontend**: React 18 + Vite
- **Design**: Glassmorphism + Gradientes
- **Icons**: Lucide React
- **Charts**: Recharts

**Sistema completo de RH integrado com contabilidade - Pronto para produção! 🚀**