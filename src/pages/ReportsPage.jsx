import DashboardLayout from '../layouts/DashboardLayout'

function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-2xl bg-atx-primary-light flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-atx-text mb-2">
          Laporan
        </h2>
        <p className="text-sm text-atx-text-muted max-w-sm">
          Akses laporan keuangan, rekap stok, dan analisa 
          performa bisnis dalam satu tempat.
        </p>
      </div>
    </DashboardLayout>
  )
}

export default ReportsPage
