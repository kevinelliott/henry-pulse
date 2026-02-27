'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">Henry Pulse</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Features</Link>
            <Link href="/pricing" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Pricing</Link>
            <Link href="/docs" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Docs</Link>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link href="/dashboard" className="text-sm font-medium text-gray-700 hover:text-gray-900">Sign in</Link>
            <Link href="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              Get started free
            </Link>
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 pt-2 space-y-2">
            <Link href="/features" className="block px-2 py-2 text-gray-700">Features</Link>
            <Link href="/pricing" className="block px-2 py-2 text-gray-700">Pricing</Link>
            <Link href="/docs" className="block px-2 py-2 text-gray-700">Docs</Link>
            <Link href="/dashboard" className="block px-2 py-2 text-gray-700">Dashboard</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
