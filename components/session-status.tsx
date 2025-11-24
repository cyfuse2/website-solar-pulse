'use client'

import { useSession } from 'next-auth/react'

export function SessionStatusBanner() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return null
  }

  const user = session?.user

  return (
    <div className="mx-4 mt-2 mb-4 rounded-md border bg-white/70 backdrop-blur px-4 py-2 text-sm shadow-sm">
      {user ? (
        <div className="flex flex-wrap items-center gap-2 text-gray-800">
          <span className="font-medium">Logado como:</span>
          <span>{user.name ?? user.email}</span>
          {user.email && <span className="text-gray-500">({user.email})</span>}
          {user.role && (
            <span className="ml-2 rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700">
              papel: {user.role}
            </span>
          )}
        </div>
      ) : (
        <div className="text-gray-700">Você não está logado.</div>
      )}
    </div>
  )
}