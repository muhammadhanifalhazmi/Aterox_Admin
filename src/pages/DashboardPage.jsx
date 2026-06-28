import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import DashboardLayout from '../layouts/DashboardLayout'
import {
  statsData,
  revenueData,
  stockComposition,
  lowStockItems,
  recentActivities,
} from '../utils/mockData'

function StatCard({ title, value, change, trend, icon }) {
  const trendColors = {
    up: 'text-green-600 bg-green-50 border-green-200',
    down: 'text-red-600 bg-red-50 border-red-200',
    neutral: 'text-atx-text-muted bg-atx-primary-light/50 border-atx-border',
  }

  const trendIcons = {
    up: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    ),
    down: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    ),
    neutral: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
      </svg>
    ),
  }

  return (
    <div className="bg-white rounded-2xl border border-atx-border p-5 flex items-start gap-4 transition-shadow hover:shadow-sm">
      <div className="w-11 h-11 rounded-xl bg-atx-primary-light flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-atx-text-muted uppercase tracking-wider">
          {title}
        </p>
        <p className="text-2xl font-bold text-atx-text mt-0.5">{value}</p>
        <div className={`inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${trendColors[trend] || trendColors.neutral}`}>
          {trendIcons[trend]}
          <span>{change > 0 ? '+' : ''}{change}%</span>
          <span className="font-normal opacity-70">dari bulan lalu</span>
        </div>
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null
  return (
    <div className="bg-white border border-atx-border rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-atx-text mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="flex items-center gap-2 text-atx-text-muted">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="font-semibold text-atx-text">Rp{entry.value} Jt</span>
        </p>
      ))}
    </div>
  )
}

function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-atx-text">Dashboard</h2>
        <p className="text-sm text-atx-text-muted mt-0.5">
          Ringkasan bisnis FnB Anda
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Pendapatan Bulan Ini"
          value={statsData.revenue.value}
          change={statsData.revenue.change}
          trend={statsData.revenue.trend}
          icon={
            <svg className="w-5 h-5 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Total Stok Bahan"
          value={statsData.stockItems.value}
          change={statsData.stockItems.change}
          trend={statsData.stockItems.trend}
          icon={
            <svg className="w-5 h-5 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
        />
        <StatCard
          title="Rata-rata HPP"
          value={statsData.hppRate.value}
          change={statsData.hppRate.change}
          trend={statsData.hppRate.trend}
          icon={
            <svg className="w-5 h-5 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <StatCard
          title="Kru Aktif"
          value={statsData.activeCrew.value}
          change={statsData.activeCrew.change}
          trend={statsData.activeCrew.trend}
          icon={
            <svg className="w-5 h-5 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-atx-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-atx-text">
              Pendapatan vs HPP
            </h3>
            <span className="text-xs text-atx-text-muted bg-atx-primary-light/50 px-3 py-1 rounded-full">
              6 Minggu Terakhir
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D9EDE8" />
                <XAxis
                  dataKey="week"
                  tick={{ fontSize: 12, fill: '#607D8B' }}
                  tickLine={false}
                  axisLine={{ stroke: '#D9EDE8' }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#607D8B' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `Rp${v}Jt`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Pendapatan"
                  stroke="#1ABC9C"
                  strokeWidth={2.5}
                  dot={{ fill: '#1ABC9C', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="hpp"
                  name="HPP"
                  stroke="#148F77"
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  dot={{ fill: '#148F77', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-atx-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-atx-text">
              Komposisi Stok
            </h3>
            <span className="text-xs text-atx-text-muted bg-atx-primary-light/50 px-3 py-1 rounded-full">
              {stockComposition.length} kategori
            </span>
          </div>
          <div className="h-64 flex flex-col items-center justify-center">
            <div className="w-full h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockComposition}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stockComposition.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) =>
                      active && payload?.length ? (
                        <div className="bg-white border border-atx-border rounded-xl shadow-lg px-4 py-2.5 text-sm">
                          <p className="font-medium text-atx-text">{payload[0].name}</p>
                          <p className="text-atx-text-muted">{payload[0].value}%</p>
                        </div>
                      ) : null
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {stockComposition.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-atx-text-muted">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-atx-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-atx-text">
              Stok Menipis
            </h3>
            <span className="text-xs text-red-500 bg-red-50 px-3 py-1 rounded-full font-medium">
              {lowStockItems.filter((i) => i.status === 'critical').length} kritis
            </span>
          </div>
          <div className="space-y-3">
            {lowStockItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl border"
                style={{
                  borderColor:
                    item.status === 'critical' ? '#FECACA' : '#FDE68A',
                  backgroundColor:
                    item.status === 'critical' ? '#FEF2F2' : '#FFFBEB',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        item.status === 'critical' ? '#EF4444' : '#F59E0B',
                    }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-atx-text truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-atx-text-muted">
                      Stok: {item.stock} {item.unit} (min. {item.minStock} {item.unit})
                    </p>
                  </div>
                </div>
                <button className="text-xs text-atx-primary hover:text-atx-primary-dark font-semibold cursor-pointer shrink-0 ml-3">
                  Restock
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-atx-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-atx-text">
              Aktivitas Terbaru
            </h3>
            <span className="text-xs text-atx-text-muted bg-atx-primary-light/50 px-3 py-1 rounded-full">
              Hari ini
            </span>
          </div>
          <div className="space-y-1">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-atx-primary-light/20 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-atx-primary-light flex items-center justify-center shrink-0 mt-0.5">
                  {activity.type === 'crew_joined' && (
                    <svg className="w-4 h-4 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  )}
                  {activity.type === 'stock_updated' && (
                    <svg className="w-4 h-4 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  )}
                  {activity.type === 'hpp_updated' && (
                    <svg className="w-4 h-4 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )}
                  {(activity.type === 'crew_invited' || activity.type === 'outlet_created') && (
                    <svg className="w-4 h-4 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-atx-text">{activity.message}</p>
                  <p className="text-xs text-atx-text-muted mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
