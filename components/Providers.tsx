'use client'
import { ReactNode } from 'react'
import { LangProvider } from '@/lib/lang'
import Header from './Header'

export default function Providers({ children }: { children: ReactNode }) {
  return <LangProvider><Header /><main className="wrap">{children}</main></LangProvider>
}
