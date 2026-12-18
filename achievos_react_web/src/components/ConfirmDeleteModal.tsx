import { TriangleAlert } from 'lucide-react'

type ConfirmDeleteModalProps = {
  open: boolean
  title: string
  itemName: string
  onCancel: () => void
  onConfirm: () => void
}

export default function ConfirmDeleteModal({
  open,
  title,
  itemName,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel()
      }}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        aria-describedby="confirm-delete-description"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <TriangleAlert size={21} />
          </span>
          <div>
            <h2 id="confirm-delete-title" className="text-lg font-bold text-slate-900">{title}</h2>
            <p id="confirm-delete-description" className="mt-1 text-sm leading-5 text-slate-500">
              Delete <span className="font-semibold text-slate-700">{itemName}</span>? This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Delete
          </button>
        </div>
      </section>
    </div>
  )
}
