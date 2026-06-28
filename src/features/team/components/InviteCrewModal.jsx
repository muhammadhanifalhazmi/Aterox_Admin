import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { sendInviteEmail } from '../../../firebase/auth'
import useAuth from '../../auth/hooks/useAuth'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Modal from '../../../components/ui/Modal'

const inviteSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  role: z.enum(['manager', 'crew'], {
    required_error: 'Role wajib dipilih',
  }),
  outletId: z.string().min(1, 'Outlet wajib dipilih'),
})

function InviteCrewModal({ open, onClose, outlets, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { firebaseUser } = useAuth()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      role: 'crew',
      outletId: outlets?.[0]?.id || '',
    },
  })

  async function onSubmit(data) {
    setLoading(true)
    setError('')
    try {
      await sendInviteEmail({
        email: data.email,
        name: data.name,
        role: data.role,
        outletId: data.outletId,
        assignedBy: firebaseUser?.uid,
      })
      reset()
      onSuccess?.(data.email)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Undang Kru Baru">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <Input
          label="Nama Kru"
          placeholder="Masukkan nama"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Email"
          type="email"
          placeholder="kru@email.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-atx-text">Role</label>
          <select
            className="px-4 py-2.5 rounded-xl border border-atx-border bg-white text-atx-text outline-none focus:border-atx-primary focus:ring-2 focus:ring-atx-primary-light appearance-none cursor-pointer"
            {...register('role')}
          >
            <option value="crew">Kru Dapur</option>
            <option value="manager">Manager</option>
          </select>
          {errors.role?.message && (
            <span className="text-xs text-red-500 mt-0.5">
              {errors.role.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-atx-text">Outlet</label>
          <select
            className="px-4 py-2.5 rounded-xl border border-atx-border bg-white text-atx-text outline-none focus:border-atx-primary focus:ring-2 focus:ring-atx-primary-light appearance-none cursor-pointer"
            {...register('outletId')}
          >
            {outlets?.length === 0 && (
              <option value="">Tidak ada outlet</option>
            )}
            {outlets?.map((outlet) => (
              <option key={outlet.id} value={outlet.id}>
                {outlet.name}
              </option>
            ))}
          </select>
          {errors.outletId?.message && (
            <span className="text-xs text-red-500 mt-0.5">
              {errors.outletId.message}
            </span>
          )}
        </div>

        <p className="text-xs text-atx-text-muted leading-relaxed">
          Kru akan menerima email berisi link untuk mengaktifkan akun 
          dan mengunduh Mobile App Aterox.
        </p>

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="flex-1"
          >
            Batal
          </Button>
          <Button type="submit" loading={loading} className="flex-1">
            Kirim Undangan
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default InviteCrewModal
