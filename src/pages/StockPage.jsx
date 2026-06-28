import DashboardLayout from '../layouts/DashboardLayout'

function StockPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-2xl bg-atx-primary-light flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-atx-text mb-2">
          Manajemen Stok Bahan Baku
        </h2>
        <p className="text-sm text-atx-text-muted max-w-sm">
          Fitur ini akan memungkinkan kamu mencatat, memantau, dan 
          mengelola stok bahan baku secara real-time.
        </p>
      </div>
    </DashboardLayout>
  )
}

export default StockPage
