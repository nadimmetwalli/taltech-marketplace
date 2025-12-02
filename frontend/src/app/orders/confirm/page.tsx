import React, { Suspense } from 'react'
import ClientConfirm from './ClientConfirm'

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen grid place-items-center">Loading…</div>}>
      <ClientConfirm />
    </Suspense>
  )
}
