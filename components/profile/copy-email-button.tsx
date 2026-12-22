'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function showToast(text: string) {
    setMessage(text)
    setVisible(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setVisible(false), 1800)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      showToast('이메일 주소가 복사되었어요')
    } catch {
      showToast(`복사에 실패했어요. ${email} 을 직접 복사해 주세요`)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 cursor-pointer rounded-full bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
      >
        복사
      </button>
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'pointer-events-none fixed bottom-7 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-all duration-250',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        )}
      >
        {message}
      </div>
    </>
  )
}
