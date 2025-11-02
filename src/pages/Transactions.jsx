import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { Plus, Edit, Trash2, Search, Filter, TrendingUp, TrendingDown } from 'lucide-react'

const Transactions = () => {
  const { 
    transactions, 
    clients, 
    addTransaction, 
    updateTransaction, 
    deleteTransaction 
  } = useData()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [formData, setFormData] = useState({
    clientId: '',
    type: 'receita',
    category: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0]
  })

  const categories = {
    receita: ['Vendas', 'Serviços', 'Consultoria', 'Outros'],
    despesa: ['Fornecedores', 'Salários', 'Aluguel', 'Impostos', 'Marketing', 'Outros']
  }

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = 
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterType === 'all' || transaction.type === filterType
    
    return matchesSearch && matchesFilter
  }).sort((a, b) => new Date(b.date) - new Date(a.date))

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const transactionData = {
      ...formData,
      amount: parseFloat(formData.amount)
    }
    
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData)
    } else {
      addTransaction(transactionData)
    }
    
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      clientId: '',
      type: 'receita',
      category: '',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0]
    })
    setEditingTransaction(null)
    setShowModal(false)
  }

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction)
    setFormData({
      clientId: transaction.clientId,
      type: transaction.type,
      category: transaction.category,
      description: transaction.description,
      amount: transaction.amount.toString(),
      date: transaction.date
    })
    setShowModal(true)
  }

  const handleDelete = (transaction) => {
    if (window.confirm(`Tem certeza que deseja excluir a transação "${transaction.description}"?`)) {
      deleteTransaction(transaction.id)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const Modal = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        width: '500px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h3 style={{ marginBottom: '20px' }}>
          {editingTransaction ? 'Editar Lançamento' : 'Novo Lançamento'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Cliente *</label>
            <select
              className="form-control"
              value={formData.clientId}
              onChange={(e) => setFormData({...formData, clientId: parseInt(e.target.value)})}
              required
            >
              <option value="">Selecione um cliente</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Tipo *</label>
            <select
              className="form-control"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value, category: ''})}
              required
            >
              <option value="receita">Receita</option>
              <option value="despesa">Despesa</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Categoria *</label>
            <select
              className="form-control"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              required
            >
              <option value="">Selecione uma categoria</option>
              {categories[formData.type].map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Descrição *</label>
            <input
              type="text"
              className="form-control"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
              placeholder="Descrição do lançamento"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Valor *</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="form-control"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              required
              placeholder="0,00"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Data *</label>
            <input
              type="date"
              className="form-control"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancelar
            </button>
            <button type="submit" className="btn">
              {editingTransaction ? 'Atualizar' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  const totalReceitas = filteredTransactions
    .filter(t => t.type === 'receita')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalDespesas = filteredTransactions
    .filter(t => t.type === 'despesa')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <div>
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Lançamentos Contábeis</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Gerencie receitas e despesas
          </p>
        </div>
        <button
          className="btn"
          onClick={() => setShowModal(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Plus size={18} />
          Novo Lançamento
        </button>
      </div>

      {/* Resumo */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div className="card" style={{ padding: '20px', backgroundColor: '#d4edda' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingUp size={24} style={{ color: '#28a745' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#155724' }}>Total Receitas</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#155724' }}>
                {formatCurrency(totalReceitas)}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '20px', backgroundColor: '#f8d7da' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingDown size={24} style={{ color: '#dc3545' }} />
            <div>
              <div style={{ fontSize: '14px', color: '#721c24' }}>Total Despesas</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#721c24' }}>
                {formatCurrency(totalDespesas)}
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ 
          padding: '20px', 
          backgroundColor: totalReceitas - totalDespesas >= 0 ? '#d4edda' : '#f8d7da'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Saldo</div>
              <div style={{ 
                fontSize: '20px', 
                fontWeight: 'bold', 
                color: totalReceitas - totalDespesas >= 0 ? '#155724' : '#721c24'
              }}>
                {formatCurrency(totalReceitas - totalDespesas)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '15px', alignItems: 'end' }}>
          <div style={{ position: 'relative' }}>
            <Search 
              size={18} 
              style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#6c757d'
              }} 
            />
            <input
              type="text"
              className="form-control"
              placeholder="Pesquisar por descrição, cliente ou categoria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={18} style={{ color: '#6c757d' }} />
            <select
              className="form-control"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="all">Todos</option>
              <option value="receita">Receitas</option>
              <option value="despesa">Despesas</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Transações */}
      <div className="card">
        {filteredTransactions.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px',
            color: '#6c757d'
          }}>
            {searchTerm || filterType !== 'all' ? (
              <>
                <Search size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum lançamento encontrado</h4>
                <p>Tente ajustar os filtros de pesquisa</p>
              </>
            ) : (
              <>
                <Plus size={48} style={{ marginBottom: '16px' }} />
                <h4>Nenhum lançamento cadastrado</h4>
                <p>Comece adicionando seu primeiro lançamento</p>
              </>
            )}
          </div>
        ) : (
          <div style={{ overflow: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Cliente</th>
                  <th>Tipo</th>
                  <th>Categoria</th>
                  <th>Descrição</th>
                  <th style={{ textAlign: 'right' }}>Valor</th>
                  <th style={{ textAlign: 'center' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(transaction => (
                  <tr key={transaction.id}>
                    <td>{new Date(transaction.date).toLocaleDateString('pt-BR')}</td>
                    <td>{transaction.clientName}</td>
                    <td>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        backgroundColor: transaction.type === 'receita' ? '#d4edda' : '#f8d7da',
                        color: transaction.type === 'receita' ? '#155724' : '#721c24'
                      }}>
                        {transaction.type === 'receita' ? 'Receita' : 'Despesa'}
                      </span>
                    </td>
                    <td>{transaction.category}</td>
                    <td>{transaction.description}</td>
                    <td style={{ 
                      textAlign: 'right',
                      color: transaction.type === 'receita' ? '#28a745' : '#dc3545',
                      fontWeight: '500'
                    }}>
                      {transaction.type === 'receita' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleEdit(transaction)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#007bff',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(transaction)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#dc3545',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && <Modal />}
    </div>
  )
}

export default Transactions