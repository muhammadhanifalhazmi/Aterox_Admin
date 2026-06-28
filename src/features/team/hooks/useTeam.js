import useAuth from '../../auth/hooks/useAuth'
import { useCollection } from '../../../hooks/useFirestore'

export default function useTeam() {
  const { firebaseUser } = useAuth()

  const uid = firebaseUser?.uid

  const { data: outlets, loading: outletsLoading } = useCollection(
    'outlets',
    [{ field: 'ownerId', operator: '==', value: uid }]
  )

  const { data: rawMembers, loading: membersLoading } = useCollection(
    'outlet_members',
    [{ field: 'assignedBy', operator: '==', value: uid }]
  )

  const { data: pendingInvites, loading: invitesLoading } = useCollection(
    'pending_invites',
    [{ field: 'assignedBy', operator: '==', value: uid }]
  )

  const { data: users, loading: usersLoading } =
    useCollection('users')

  const loading = outletsLoading || membersLoading || invitesLoading || usersLoading

  const outletMap = Object.fromEntries(
    (outlets || []).map((o) => [o.id, o])
  )

  const activeCrew = (rawMembers || []).map((member) => {
    const user = users?.find((u) => u.id === member.userId) || null
    return {
      id: member.id,
      role: member.role,
      userId: member.userId,
      outlet: outletMap[member.outletId] || null,
      user,
      status: user?.status || 'active',
      joinedAt: member.assignedAt,
      source: 'member',
    }
  })

  const invitedCrew = (pendingInvites || []).map((invite) => ({
    id: invite.id,
    name: invite.name,
    email: invite.email,
    role: invite.role,
    outletId: invite.outletId,
    outlet: outletMap[invite.outletId] || null,
    user: null,
    status: 'invited',
    createdAt: invite.createdAt,
    source: 'invite',
  }))

  const crewList = [...activeCrew, ...invitedCrew]

  return { crewList, outlets, loading }
}
