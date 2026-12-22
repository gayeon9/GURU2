import { Reveal } from './reveal'
import { CopyEmailButton } from './copy-email-button'

const EMAIL = 'gayeon3190@gmail.com'
const MAIL_SUBJECT = encodeURIComponent('[문의] 안녕하세요')

const itemClass =
  'flex h-full items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-[18px] transition-colors'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 tab:py-24">
      <div className="mx-auto max-w-[1040px] px-6">
        <Reveal className="rounded-[28px] bg-accent px-[22px] py-10 tab:px-10 tab:py-14">
          <p className="mb-2.5 text-sm font-semibold tracking-[0.08em] text-primary">CONTACT</p>
          <h2
            id="contact-title"
            className="mb-3 text-balance text-[clamp(26px,4vw,34px)] font-bold leading-[1.3]"
          >
            조언과 피드백, 언제든 환영해요
          </h2>
          <p className="mb-10 max-w-[560px] text-muted-foreground">
            선배님들의 경험담도, 실무자분들의 피드백도 큰 힘이 됩니다. 편하게 연락 주세요.
          </p>
          <ul className="grid gap-3.5 wide:grid-cols-3">
            <li>
              <div className={itemClass}>
                <span>
                  <small className="block text-[13px] text-muted-foreground">이메일</small>
                  <strong className="break-all text-[15px]">{EMAIL}</strong>
                </span>
                <CopyEmailButton email={EMAIL} />
              </div>
            </li>
            <li>
              <a
                className={`${itemClass} hover:border-primary`}
                href={`mailto:${EMAIL}?subject=${MAIL_SUBJECT}`}
              >
                <span>
                  <small className="block text-[13px] text-muted-foreground">메일 보내기</small>
                  <strong className="text-[15px]">메일 앱으로 바로 작성</strong>
                </span>
                <span className="shrink-0 text-primary" aria-hidden="true">
                  {'→'}
                </span>
              </a>
            </li>
            <li>
              <a
                className={`${itemClass} hover:border-primary`}
                href="https://github.com/gayeon9"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <small className="block text-[13px] text-muted-foreground">GitHub</small>
                  <strong className="break-all text-[15px]">github.com/gayeon9</strong>
                </span>
                <span className="shrink-0 text-primary" aria-hidden="true">
                  {'↗'}
                </span>
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
