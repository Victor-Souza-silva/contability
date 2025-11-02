import React, { useMemo } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Users,
  Receipt
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { getFinancialSummary, transactions, clients } = useData()
  const summary = getFinancialSummary()

  // Personalizar saudção baseada no usuário
  const getGreeting = () => {
    const hour = new Date().getHours()
    const timeGreeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'
    return `${timeGreeting}, ${user?.name || 'Usuário'}!`
  }

  const getUserSummary = () => {
    if (user?.role === 'admin') {
      return 'Você tem acesso completo ao sistema e pode gerenciar todos os clientes.'
    } else if (user?.clientPortfolio?.length > 0) {
      return `Você gerencia ${user.clientPortfolio.length} cliente(s) na sua carteira.`
    } else {
      return 'Entre em contato com o administrador para configuração da sua carteira.'
    }
  }

  // Dados para gráfico de barras (últimos 6 meses)
  const chartData = useMemo(() => {
    const months = []
    const now = new Date()
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthName = date.toLocaleDateString('pt-BR', { month: 'short' })
      
      const monthTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date)
        return transactionDate.getMonth() === date.getMonth() && 
               transactionDate.getFullYear() === date.getFullYear()
      })
      
      const receitas = monthTransactions
        .filter(t => t.type === 'receita')
        .reduce((sum, t) => sum + t.amount, 0)
      
      const despesas = monthTransactions
        .filter(t => t.type === 'despesa')
        .reduce((sum, t) => sum + t.amount, 0)
      
      months.push({
        month: monthName,
        receitas,
        despesas
      })
    }
    
    return months
  }, [transactions])

  // Dados para gráfico de pizza (categorias)
  const pieData = useMemo(() => {
    const categories = {}
    
    transactions.forEach(transaction => {
      if (transaction.type === 'despesa') {
        categories[transaction.category] = (categories[transaction.category] || 0) + transaction.amount
      }
    })
    
    return Object.entries(categories).map(([category, amount]) => ({
      name: category,
      value: amount
    }))
  }, [transactions])

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="card" style={{ padding: '25px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: '#6c757d', marginBottom: '5px', fontSize: '14px' }}>{title}</p>
          <h3 style={{ margin: '0', color: color, fontSize: '24px' }}>
            {typeof value === 'number' ? formatCurrency(value) : value}
          </h3>
          {trend && (
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '5px' }}>
              {trend > 0 ? (
                <TrendingUp size={16} style={{ color: '#28a745', marginRight: '5px' }} />
              ) : (
                <TrendingDown size={16} style={{ color: '#dc3545', marginRight: '5px' }} />
              )}
              <span style={{ fontSize: '12px', color: trend > 0 ? '#28a745' : '#dc3545' }}>
                {Math.abs(trend)}%
              </span>
            </div>
          )}
        </div>
        <Icon size={40} style={{ color, opacity: 0.7 }} />
      </div>
    </div>
  )

  const RecentTransactions = () => {
    const recentTransactions = transactions
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)

    return (
      <div className="card">
        <h4 style={{ marginBottom: '20px' }}>Transações Recentes</h4>
        {recentTransactions.length === 0 ? (
          <p style={{ color: '#6c757d', textAlign: 'center', padding: '20px' }}>
            Nenhuma transação encontrada
          </p>
        ) : (
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {recentTransactions.map(transaction => (
              <div 
                key={transaction.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid #f0f0f0'
                }}
              >
                <div>
                  <div style={{ fontWeight: '500' }}>{transaction.description}</div>
                  <div style={{ fontSize: '12px', color: '#6c757d' }}>
                    {transaction.clientName} • {new Date(transaction.date).toLocaleDateString('pt-BR')}
                  </div>
                </div>
                <div style={{ 
                  color: transaction.type === 'receita' ? '#28a745' : '#dc3545',
                  fontWeight: '500'
                }}>
                  {transaction.type === 'receita' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ margin: '0', color: '#2c3e50' }}>{getGreeting()}</h1>
        <p style={{ color: '#6c757d', margin: '5px 0 0 0', fontSize: '16px' }}>
          {getUserSummary()}
        </p>
        <div style={{ 
          marginTop: '10px', 
          padding: '12px', 
          backgroundColor: '#e8f4fd', 
          borderRadius: '6px',
          borderLeft: '4px solid #007bff'
        }}>
          <div style={{ fontSize: '14px', color: '#495057' }}>
            <strong>Seu perfil:</strong> {user?.role === 'admin' ? 'Administrador' : user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)} - {user?.department}
          </div>
        </div>
      </div>

      {/* Cards de Estatísticas */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <StatCard
          title="Total de Receitas"
          value={summary.totalReceitas}
          icon={TrendingUp}
          color="#28a745"
        />
        <StatCard
          title="Total de Despesas"
          value={summary.totalDespesas}
          icon={TrendingDown}
          color="#dc3545"
        />
        <StatCard
          title="Saldo Líquido"
          value={summary.saldoLiquido}
          icon={DollarSign}
          color={summary.saldoLiquido >= 0 ? '#28a745' : '#dc3545'}
        />
        <StatCard
          title="Total de Clientes"
          value={summary.totalClientes}
          icon={Users}
          color="#17a2b8"
        />
        <StatCard
          title="Total de Transações"
          value={summary.totalTransacoes}
          icon={Receipt}
          color="#6f42c1"
        />
      </div>

      {/* Gráficos */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '2fr 1fr', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        {/* Gráfico de Barras */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Receitas vs Despesas (Últimos 6 meses)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={formatCurrency} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="receitas" fill="#28a745" name="Receitas" />
              <Bar dataKey="despesas" fill="#dc3545" name="Despesas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Pizza */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Despesas por Categoria</h4>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ 
              height: '300px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: '#6c757d'
            }}>
              Nenhuma despesa encontrada
            </div>
          )}
        </div>
      </div>

      {/* Transações Recentes */}
      <RecentTransactions />
    </div>
  )
}

export default Dashboard