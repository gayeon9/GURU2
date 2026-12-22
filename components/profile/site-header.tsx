'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { id: 'hero', label: '소개' },
  { id: 'interests', label: '관심사' },
  { id: 'contact', label: '연락하기' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <nav
        className="relative mx-auto flex h-16 max-w-[1040px] items-center justify-between px-6"
        aria-label="주요 메뉴"
      >
        <a href="#hero" className="flex items-center gap-2 text-lg font-bold">
          <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
          백가연
        </a>
        <button
          type="button"
          className="size-11 cursor-pointer rounded-[10px] border border-border text-sm font-semibold text-foreground tab:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '닫기' : '메뉴'}
        </button>
        <ul
          id="menu"
          className={cn(
            'absolute inset-x-0 top-16 flex-col gap-1 border-b border-border bg-background px-6 pb-5 pt-3',
            'tab:static tab:flex tab:flex-row tab:border-0 tab:bg-transparent tab:p-0',
            open ? 'flex' : 'hidden',
          )}
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block rounded-full px-3.5 py-3 text-[15px] font-medium transition-colors tab:py-2',
                    isActive
                      ? 'bg-accent text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
