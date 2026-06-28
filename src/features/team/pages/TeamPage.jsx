import { useState } from 'react'
import DashboardLayout from '../../../layouts/DashboardLayout'
import useTeam from '../hooks/useTeam'
import CrewList from '../components/CrewList'
import InviteCrewModal from '../components/InviteCrewModal'
import Button from '../../../components/ui/Button'

function TeamPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const { crewList, outlets, loading } = useTeam()

  function handleInviteSuccess(email) {
    setToast(`Undangan berhasil dikirim ke ${email}!`)
    setTimeout(() => setToast(null), 4000)
  }

  const activeCount = crewList.filter((m) => m.user?.status === 'active').length
  const invitedCount = crewList.filter((m) => m.user?.status === 'invited').length
  const totalCount = crewList.length
  const outletCount = outlets?.length || 0

  return (
    <DashboardLayout>
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-atx-primary text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg">
          {toast}
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-atx-text">Manajemen Tim</h2>
        <p className="text-sm text-atx-text-muted mt-0.5">
          Kelola kru dapur dan manager outlet
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-atx-border p-4">
          <p className="text-xs font-medium text-atx-text-muted uppercase tracking-wider">Total Anggota</p>
          <p className="text-2xl font-bold text-atx-text mt-1">{totalCount}</p>
          <p className="text-xs text-atx-text-muted mt-0.5">di {outletCount} outlet</p>
        </div>
        <div className="bg-white rounded-xl border border-atx-border p-4">
          <p className="text-xs font-medium text-atx-text-muted uppercase tracking-wider">Aktif</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{activeCount}</p>
          <p className="text-xs text-green-600 mt-0.5">sedang bekerja</p>
        </div>
        <div className="bg-white rounded-xl border border-atx-border p-4">
          <p className="text-xs font-medium text-atx-text-muted uppercase tracking-wider">Diundang</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{invitedCount}</p>
          <p className="text-xs text-amber-600 mt-0.5">menunggu aktivasi</p>
        </div>
        <div className="bg-white rounded-xl border border-atx-border p-4">
          <p className="text-xs font-medium text-atx-text-muted uppercase tracking-wider">Outlet</p>
          <p className="text-2xl font-bold text-atx-primary mt-1">{outletCount}</p>
          <p className="text-xs text-atx-primary mt-0.5">terdaftar</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-atx-text">Daftar Anggota</h3>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          + Undang Kru
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <svg
            className="animate-spin h-6 w-6 text-atx-primary"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-atx-border overflow-hidden">
          <CrewList crewList={crewList} />
        </div>
      )}

      <InviteCrewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        outlets={outlets}
        onSuccess={handleInviteSuccess}
      />
    </DashboardLayout>
  )
}

export default TeamPage
