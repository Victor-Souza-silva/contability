import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  Cell,
  LineChart,
  Line
} from 'recharts'
import { 
  Users, 
  UserCheck, 
  UserX, 
  Building,
  DollarSign,
  TrendingUp,
  Calendar,
  Award,
  Bell,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
  Eye,
  ArrowRight
} from 'lucide-react'

const HRDashboard = () => {
  const navigate = useNavigate()
  const [showNotices, setShowNotices] = useState(false)
  const { employees, companies, getHRSummary, getNoticesByPriority, markNoticeAsRead } = useData()
  const summary = getHRSummary()
  const priorityNotices = getNoticesByPriority()

  // Dados para gráfico de funcionários por empresa
  const employeesByCompany = useMemo(() => {
    const companyData = {}
    
    companies.forEach(company => {
      const activeEmployees = employees.filter(emp => 
        emp.companyId === company.id && emp.status === 'ativo'
      ).length
      const totalEmployees = employees.filter(emp => 
        emp.companyId === company.id
      ).length
      
      companyData[company.name] = {
        name: company.name,
        ativos: activeEmployees,
        total: totalEmployees,
        desligados: totalEmployees - activeEmployees
      }
    })
    
    return Object.values(companyData)
  }, [employees, companies])

  // Dados para gráfico de funcionários por departamento
  const employeesByDepartment = useMemo(() => {
    const deptData = {}
    
    employees.filter(emp => emp.status === 'ativo').forEach(employee => {
      deptData[employee.department] = (deptData[employee.department] || 0) + 1
    })
    
    return Object.entries(deptData).map(([dept, count]) => ({
      name: dept,
      value: count
    }))
  }, [employees])

  // Dados para gráfico de admissões/rescisões por mês
  const admissionsRescissions = useMemo(() => {
    const monthlyData = {}
    
    // Processar admissões
    employees.forEach(employee => {
      const date = new Date(employee.admissionDate)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const monthName = date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthName, admissoes: 0, rescisoes: 0 }
      }
      monthlyData[monthKey].admissoes += 1
    })
    
    // Processar rescisões
    employees.filter(emp => emp.rescissionDate).forEach(employee => {
      const date = new Date(employee.rescissionDate)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const monthName = date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthName, admissoes: 0, rescisoes: 0 }
      }
      monthlyData[monthKey].rescisoes += 1
    })
    
    return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month))
  }, [employees])

  // Funcionários com aniversário próximo (próximos 30 dias)
  const upcomingBirthdays = useMemo(() => {
    const today = new Date()
    const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
    
    return employees
      .filter(emp => emp.status === 'ativo')
      .filter(employee => {
        const birthDate = new Date(employee.birthDate)
        const currentYear = today.getFullYear()
        const thisYearBirthday = new Date(currentYear, birthDate.getMonth(), birthDate.getDate())
        
        // Se já passou este ano, verificar o próximo ano
        if (thisYearBirthday < today) {
          thisYearBirthday.setFullYear(currentYear + 1)
        }
        
        return thisYearBirthday <= nextMonth
      })
      .sort((a, b) => {
        const aDate = new Date(a.birthDate)
        const bDate = new Date(b.birthDate)
        return aDate.getMonth() - bDate.getMonth() || aDate.getDate() - bDate.getDate()
      })
      .slice(0, 5)
  }, [employees])

  // Funcionários recém-admitidos (últimos 30 dias)
  const recentHires = useMemo(() => {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    
    return employees
      .filter(emp => emp.status === 'ativo')
      .filter(employee => new Date(employee.admissionDate) >= thirtyDaysAgo)
      .sort((a, b) => new Date(b.admissionDate) - new Date(a.admissionDate))
      .slice(0, 5)
  }, [employees])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d']

  const StatCard = ({ title, value, icon: Icon, color, subtitle, trend }) => (
    <div className="card" style={{ padding: '25px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: '#6c757d', marginBottom: '5px', fontSize: '14px' }}>{title}</p>
          <h3 style={{ margin: '0', color: color, fontSize: '24px' }}>
            {typeof value === 'number' && title.includes('Folha') ? formatCurrency(value) : value}
          </h3>
          {subtitle && (
            <p style={{ fontSize: '12px', color: '#6c757d', margin: '5px 0 0 0' }}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '5px' }}>
              <TrendingUp size={16} style={{ color: '#28a745', marginRight: '5px' }} />
              <span style={{ fontSize: '12px', color: '#28a745' }}>
                +{trend}% este mês
              </span>
            </div>
          )}
        </div>
        <Icon size={40} style={{ color, opacity: 0.7 }} />
      </div>
    </div>
  )

  const getNoticeIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  return (
    <div>
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0', color: '#2c3e50' }}>Dashboard - Departamento Pessoal</h1>
          <p style={{ color: '#6c757d', margin: '5px 0 0 0' }}>
            Visão geral dos recursos humanos
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={() => setShowNotices(!showNotices)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: summary.unreadNotices > 0 ? '#dc3545' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            <Bell size={16} />
            {summary.unreadNotices} Avisos
          </button>
        </div>
      </div>

      {/* Painel de Avisos */}
      {showNotices && summary.unreadNotices > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>Avisos Pendentes</h3>
            
            {priorityNotices.high.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#dc3545', margin: '0 0 10px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertTriangle size={16} />
                  Alta Prioridade ({priorityNotices.high.length})
                </h4>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {priorityNotices.high.slice(0, 3).map((notice) => (
                    <div 
                      key={`${notice.employeeId}-${notice.id}`}
                      style={{
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        borderRadius: '8px',
                        padding: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: '0 0 4px 0', fontWeight: '500', color: '#dc2626' }}>
                          {notice.title}
                        </p>
                        <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#7f1d1d' }}>
                          {notice.message}
                        </p>
                        <p style={{ margin: '0', fontSize: '12px', color: '#991b1b' }}>
                          {notice.employeeName} - {notice.date}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => {
                            const employee = employees.find(emp => emp.id === notice.employeeId)
                            if (employee) {
                              navigate(`/companies/${employee.companyId}/employees`)
                            }
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#dc2626',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                          title="Ver funcionário"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => markNoticeAsRead(notice.employeeId, notice.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#dc2626',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                          title="Marcar como lido"
                        >
                          <CheckCircle size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {priorityNotices.medium.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#f59e0b', margin: '0 0 10px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Info size={16} />
                  Média Prioridade ({priorityNotices.medium.length})
                </h4>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {priorityNotices.medium.slice(0, 2).map((notice) => (
                    <div 
                      key={`${notice.employeeId}-${notice.id}`}
                      style={{
                        background: '#fffbeb',
                        border: '1px solid #fed7aa',
                        borderRadius: '8px',
                        padding: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: '0 0 4px 0', fontWeight: '500', color: '#d97706' }}>
                          {notice.title}
                        </p>
                        <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#92400e' }}>
                          {notice.message}
                        </p>
                        <p style={{ margin: '0', fontSize: '12px', color: '#78350f' }}>
                          {notice.employeeName} - {notice.date}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => {
                            const employee = employees.find(emp => emp.id === notice.employeeId)
                            if (employee) {
                              navigate(`/companies/${employee.companyId}/employees`)
                            }
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#d97706',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                          title="Ver funcionário"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => markNoticeAsRead(notice.employeeId, notice.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#d97706',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                          title="Marcar como lido"
                        >
                          <CheckCircle size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <button
                onClick={() => navigate('/employees')}
                style={{
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  margin: '0 auto'
                }}
              >
                Ver Todos os Funcionários
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cards de Estatísticas */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <StatCard
          title="Total de Funcionários"
          value={summary.totalEmployees}
          icon={Users}
          color="#6f42c1"
          subtitle={`${summary.activeEmployees} ativos, ${summary.rescindedEmployees} desligados`}
        />
        <StatCard
          title="Funcionários Ativos"
          value={summary.activeEmployees}
          icon={UserCheck}
          color="#28a745"
          subtitle="Trabalhando atualmente"
        />
        <StatCard
          title="Desligamentos"
          value={summary.rescindedEmployees}
          icon={UserX}
          color="#dc3545"
          subtitle="Total de rescisões"
        />
        <StatCard
          title="Empresas do Grupo"
          value={summary.totalCompanies}
          icon={Building}
          color="#17a2b8"
          subtitle="Empresas cadastradas"
        />
        <StatCard
          title="Folha de Pagamento"
          value={summary.totalPayroll}
          icon={DollarSign}
          color="#ffc107"
          subtitle="Salários dos funcionários ativos"
        />
        <StatCard
          title="Avisos Pendentes"
          value={summary.unreadNotices}
          icon={Bell}
          color={summary.urgentNotices > 0 ? "#dc3545" : "#6c757d"}
          subtitle={`${summary.urgentNotices} urgentes, ${summary.totalNotices} total`}
        />
      </div>

      {/* Gráficos Principais */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '2fr 1fr', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        {/* Gráfico de Funcionários por Empresa */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Funcionários por Empresa</h4>
          {employeesByCompany.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={employeesByCompany}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ativos" fill="#28a745" name="Ativos" />
                <Bar dataKey="desligados" fill="#dc3545" name="Desligados" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ 
              height: '300px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: '#6c757d'
            }}>
              Nenhum dado disponível
            </div>
          )}
        </div>

        {/* Gráfico de Funcionários por Departamento */}
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Por Departamento</h4>
          {employeesByDepartment.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={employeesByDepartment}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {employeesByDepartment.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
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
              Nenhum funcionário ativo
            </div>
          )}
        </div>
      </div>

      {/* Gráfico de Admissões e Rescisões */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h4 style={{ marginBottom: '20px' }}>Movimentação de Funcionários (Admissões vs Rescisões)</h4>
        {admissionsRescissions.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={admissionsRescissions}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="admissoes" 
                stroke="#28a745" 
                strokeWidth={2}
                name="Admissões"
              />
              <Line 
                type="monotone" 
                dataKey="rescisoes" 
                stroke="#dc3545" 
                strokeWidth={2}
                name="Rescisões"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ 
            height: '300px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#6c757d'
          }}>
            Nenhum dado de movimentação disponível
          </div>
        )}
      </div>

      {/* Seções de Informações */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '20px'
      }}>
        {/* Aniversariantes do Mês */}
        <div className="card">
          <h4 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} style={{ color: '#ffc107' }} />
            Próximos Aniversários
          </h4>
          {upcomingBirthdays.length === 0 ? (
            <p style={{ color: '#6c757d', textAlign: 'center', padding: '20px' }}>
              Nenhum aniversário nos próximos 30 dias
            </p>
          ) : (
            <div>
              {upcomingBirthdays.map(employee => {
                const birthDate = new Date(employee.birthDate)
                const day = birthDate.getDate()
                const month = birthDate.toLocaleDateString('pt-BR', { month: 'long' })
                
                return (
                  <div 
                    key={employee.id}
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '1px solid #f0f0f0'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '500' }}>{employee.name}</div>
                      <div style={{ fontSize: '12px', color: '#6c757d' }}>
                        {employee.companyName} • {employee.position}
                      </div>
                    </div>
                    <div style={{ 
                      textAlign: 'right',
                      color: '#ffc107',
                      fontWeight: '500',
                      fontSize: '14px'
                    }}>
                      {day} de {month}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Admissões Recentes */}
        <div className="card">
          <h4 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} style={{ color: '#28a745' }} />
            Admissões Recentes
          </h4>
          {recentHires.length === 0 ? (
            <p style={{ color: '#6c757d', textAlign: 'center', padding: '20px' }}>
              Nenhuma admissão nos últimos 30 dias
            </p>
          ) : (
            <div>
              {recentHires.map(employee => (
                <div 
                  key={employee.id}
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid #f0f0f0'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '500' }}>{employee.name}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>
                      {employee.companyName} • {employee.position}
                    </div>
                  </div>
                  <div style={{ 
                    textAlign: 'right',
                    color: '#28a745',
                    fontWeight: '500',
                    fontSize: '14px'
                  }}>
                    {new Date(employee.admissionDate).toLocaleDateString('pt-BR')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HRDashboard