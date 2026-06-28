export const revenueData = [
  { week: 'Minggu 1', revenue: 32, hpp: 11 },
  { week: 'Minggu 2', revenue: 38, hpp: 13 },
  { week: 'Minggu 3', revenue: 35, hpp: 12 },
  { week: 'Minggu 4', revenue: 42, hpp: 14 },
  { week: 'Minggu 5', revenue: 40, hpp: 13 },
  { week: 'Minggu 6', revenue: 46, hpp: 16 },
]

export const stockComposition = [
  { name: 'Bahan Pokok', value: 45, color: '#1ABC9C' },
  { name: 'Bumbu & Rempah', value: 25, color: '#148F77' },
  { name: 'Minuman', value: 15, color: '#D5F0EB' },
  { name: 'Frozen Food', value: 10, color: '#607D8B' },
  { name: 'Lainnya', value: 5, color: '#2C3E50' },
]

export const lowStockItems = [
  { name: 'Tepung Terigu', unit: 'kg', stock: 2, minStock: 10, status: 'critical' },
  { name: 'Gula Pasir', unit: 'kg', stock: 5, minStock: 8, status: 'warning' },
  { name: 'Minyak Goreng', unit: 'L', stock: 3, minStock: 10, status: 'critical' },
  { name: 'Telur', unit: 'butir', stock: 10, minStock: 30, status: 'warning' },
  { name: 'Beras', unit: 'kg', stock: 8, minStock: 15, status: 'warning' },
]

export const recentActivities = [
  {
    id: 1,
    type: 'crew_joined',
    message: 'Budi Santoso bergabung sebagai Kru Dapur',
    time: '2 jam yang lalu',
  },
  {
    id: 2,
    type: 'stock_updated',
    message: 'Stok Beras ditambah 25 kg oleh Manager',
    time: '4 jam yang lalu',
  },
  {
    id: 3,
    type: 'hpp_updated',
    message: 'HPP Ayam Goreng diupdate ke Rp 18.500',
    time: '6 jam yang lalu',
  },
  {
    id: 4,
    type: 'crew_invited',
    message: 'Undangan dikirim ke Siti Nurhaliza',
    time: '1 hari yang lalu',
  },
  {
    id: 5,
    type: 'outlet_created',
    message: 'Outlet Cabang Bogor berhasil dibuat',
    time: '2 hari yang lalu',
  },
]

export const statsData = {
  revenue: { value: 'Rp 45,8 Jt', change: 12.5, trend: 'up' },
  stockItems: { value: 234, change: 3.2, trend: 'down' },
  hppRate: { value: '34,2%', change: 1.1, trend: 'up' },
  activeCrew: { value: 12, change: 0, trend: 'neutral' },
}
