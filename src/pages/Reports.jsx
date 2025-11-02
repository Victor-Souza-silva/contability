import React, { useState, useMemo } from 'react'
import { useData } from '../contexts/DataContext'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  FileText, 
  Download, 
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react'

const Reports = () => {
  const { 
    transactions, 
    clients, 
    getFinancialSummary, 
    getTransactionsByPeriod,
    getTransactionsByClient
  } = useData()

  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  })
  const [selectedClient, setSelectedClient] = useState('')

  const filteredTransactions = useMemo(() => {
    let filtered = getTransactionsByPeriod(dateRange.startDate, dateRange.endDate)
    
    if (selectedClient) {
      filtered = filtered.filter(t => t.clientId === parseInt(selectedClient))
    }
    
    return filtered
  }, [dateRange, selectedClient, getTransactionsByPeriod])

  const summary = useMemo(() => {
    const totalReceitas = filteredTransactions
      .filter(t => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const totalDespesas = filteredTransactions
      .filter(t => t.type === 'despesa')
      .reduce((sum, t) => sum + t.amount, 0)
    
    return {
      totalReceitas,
      totalDespesas,
      saldoLiquido: totalReceitas - totalDespesas,
      totalTransacoes: filteredTransactions.length
    }
  }, [filteredTransactions])

  // Dados para gráfico mensal
  const monthlyData = useMemo(() => {
    const months = {}
    
    filteredTransactions.forEach(transaction => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const monthName = date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })
      
      if (!months[monthKey]) {
        months[monthKey] = { month: monthName, receitas: 0, despesas: 0 }
      }
      
      if (transaction.type === 'receita') {
        months[monthKey].receitas += transaction.amount
      } else {
        months[monthKey].despesas += transaction.amount
      }
    })
    
    return Object.values(months).sort((a, b) => a.month.localeCompare(b.month))
  }, [filteredTransactions])

  // Dados para gráfico de categorias
  const categoryData = useMemo(() => {
    const categories = {}
    
    filteredTransactions.forEach(transaction => {
      const key = `${transaction.type}_${transaction.category}`
      categories[key] = (categories[key] || 0) + transaction.amount
    })
    
    return Object.entries(categories).map(([key, value]) => {
      const [type, category] = key.split('_')
      return {
        name: category,
        value,
        type,
        fill: type === 'receita' ? '#28a745' : '#dc3545'
      }
    })
  }, [filteredTransactions])

  // Dados por cliente
  const clientData = useMemo(() => {
    const clientStats = {}
    
    filteredTransactions.forEach(transaction => {
      if (!clientStats[transaction.clientId]) {
        clientStats[transaction.clientId] = {
          name: transaction.clientName,
          receitas: 0,
          despesas: 0,
          transacoes: 0
        }
      }
      
      if (transaction.type === 'receita') {
        clientStats[transaction.clientId].receitas += transaction.amount
      } else {
        clientStats[transaction.clientId].despesas += transaction.amount
      }
      
      clientStats[transaction.clientId].transacoes++
    })
    
    return Object.values(clientStats).sort((a, b) => (b.receitas - b.despesas) - (a.receitas - a.despesas))
  }, [filteredTransactions])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const exportToCSV = () => {
    const headers = ['Data', 'Cliente', 'Tipo', 'Categoria', 'Descrição', 'Valor']
    const csvData = [
      headers.join(','),
      ...filteredTransactions.map(t => [
        t.date,
        `"${t.clientName}"`,
        t.type,
        `"${t.category}"`,
        `"${t.description}"`,
        t.amount.toFixed(2)
      ].join(','))
    ].join('\\n')

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `relatorio_${dateRange.startDate}_${dateRange.endDate}.csv`
    link.click()
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d']

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <div>
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Relatórios</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Análise financeira e relatórios detalhados
          </p>
        </div>
        <button
          className="btn"
          onClick={exportToCSV}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Download size={18} />
          Exportar CSV
        </button>
      </div>

      {/* Filtros */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Data Inicial</label>
            <input
              type="date"
              className="form-control"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
            />
          </div>
          
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Data Final</label>
            <input
              type="date"
              className="form-control"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
            />
          </div>
          
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Cliente</label>
            <select
              className="form-control"
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
            >
              <option value="">Todos os clientes</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingUp size={24} style={{ color: '#28a745' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Receitas</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                {formatCurrency(summary.totalReceitas)}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingDown size={24} style={{ color: '#dc3545' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Total Despesas</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc3545' }}>
                {formatCurrency(summary.totalDespesas)}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <DollarSign size={24} style={{ color: summary.saldoLiquido >= 0 ? '#28a745' : '#dc3545' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Saldo Líquido</div>
              <div style={{ 
                fontSize: '20px', 
                fontWeight: 'bold', 
                color: summary.saldoLiquido >= 0 ? '#28a745' : '#dc3545'
              }}>
                {formatCurrency(summary.saldoLiquido)}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={24} style={{ color: '#6f42c1' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Transações</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#6f42c1' }}>
                {summary.totalTransacoes}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '30px' }}>
        {/* Gráfico de Barras Mensal */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Receitas vs Despesas por Mês</h4>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={formatCurrency} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="receitas" fill="#28a745" name="Receitas" />
                <Bar dataKey="despesas" fill="#dc3545" name="Despesas" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6c757d' }}>
              Nenhum dado encontrado para o período selecionado
            </div>
          )}
        </div>

        {/* Gráfico de Pizza por Categoria */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Distribuição por Categoria</h4>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6c757d' }}>
              Nenhum dado encontrado
            </div>
          )}
        </div>
      </div>

      {/* Relatório por Cliente */}
      <div className="card">
        <h4 style={{ marginBottom: '20px' }}>Relatório por Cliente</h4>
        {clientData.length > 0 ? (
          <div style={{ overflow: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th style={{ textAlign: 'right' }}>Receitas</th>
                  <th style={{ textAlign: 'right' }}>Despesas</th>
                  <th style={{ textAlign: 'right' }}>Saldo</th>
                  <th style={{ textAlign: 'center' }}>Transações</th>
                </tr>
              </thead>
              <tbody>
                {clientData.map((client, index) => {
                  const saldo = client.receitas - client.despesas
                  return (
                    <tr key={index}>
                      <td>{client.name}</td>
                      <td style={{ textAlign: 'right', color: '#28a745' }}>
                        {formatCurrency(client.receitas)}
                      </td>
                      <td style={{ textAlign: 'right', color: '#dc3545' }}>
                        {formatCurrency(client.despesas)}
                      </td>
                      <td style={{ 
                        textAlign: 'right', 
                        color: saldo >= 0 ? '#28a745' : '#dc3545',
                        fontWeight: 'bold'
                      }}>
                        {formatCurrency(saldo)}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {client.transacoes}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            color: '#6c757d'
          }}>
            <FileText size={48} style={{ marginBottom: '16px' }} />
            <h4>Nenhum dado encontrado</h4>
            <p>Nenhuma transação foi encontrada para os filtros selecionados</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reports