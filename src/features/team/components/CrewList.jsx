function StatusBadge({ status }) {
  const styles = {
    invited: 'bg-amber-100 text-amber-700 border-amber-200',
    active: 'bg-green-100 text-green-700 border-green-200',
    suspended: 'bg-red-100 text-red-700 border-red-200',
  }

  const labels = {
    invited: 'Invited',
    active: 'Active',
    suspended: 'Suspended',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        styles[status] || styles.invited
      }`}
    >
      {labels[status] || status}
    </span>
  )
}

function CrewList({ crewList }) {
  if (!crewList || crewList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-14 h-14 rounded-2xl bg-atx-primary-light flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-atx-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-atx-text mb-1">
          Belum ada kru terdaftar
        </h3>
        <p className="text-sm text-atx-text-muted">
          Undang kru pertama kamu!
        </p>
      </div>
    )
  }

  const sorted = [...crewList].sort((a, b) => {
    if (a.source === 'invite' && b.source !== 'invite') return -1
    if (a.source !== 'invite' && b.source === 'invite') return 1
    return 0
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-atx-border">
            <th className="text-left py-3 px-4 font-semibold text-atx-text-muted text-xs uppercase tracking-wider">
              Nama
            </th>
            <th className="text-left py-3 px-4 font-semibold text-atx-text-muted text-xs uppercase tracking-wider">
              Email
            </th>
            <th className="text-left py-3 px-4 font-semibold text-atx-text-muted text-xs uppercase tracking-wider">
              Role
            </th>
            <th className="text-left py-3 px-4 font-semibold text-atx-text-muted text-xs uppercase tracking-wider">
              Status
            </th>
            <th className="text-left py-3 px-4 font-semibold text-atx-text-muted text-xs uppercase tracking-wider">
              Outlet
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((member) => (
            <tr
              key={member.id}
              className="border-b border-atx-border/50 hover:bg-atx-primary-light/20 transition-colors"
            >
              <td className="py-3 px-4 text-atx-text font-medium">
                {member.user?.name || member.name || (
                  <span className="text-atx-text-muted italic">—</span>
                )}
              </td>
              <td className="py-3 px-4 text-atx-text-muted">
                {member.user?.email || member.email || (
                  <span className="text-atx-text-muted italic">—</span>
                )}
              </td>
              <td className="py-3 px-4">
                <span className="capitalize text-atx-text">
                  {member.role === 'manager' ? 'Manager' : 'Kru Dapur'}
                </span>
              </td>
              <td className="py-3 px-4">
                <StatusBadge status={member.status} />
              </td>
              <td className="py-3 px-4 text-atx-text-muted">
                {member.outlet?.name || (
                  <span className="text-atx-text-muted italic">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CrewList
