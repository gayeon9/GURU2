import { Reveal } from './reveal'

const PROFILE_ROWS = [
  { label: '학교', value: '서울여자대학교' },
  { label: '학번', value: '2023111326' },
  { label: '관심 직무', value: '게임 개발자' },
  { label: '상태', value: '서울여대 재학 중', highlight: true },
]

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-[1040px] items-center gap-10 px-6 py-16 wide:grid-cols-[1.3fr_1fr] wide:gap-14 wide:pb-24 wide:pt-28"
    >
      <Reveal>
        <p className="mb-2.5 text-sm font-semibold tracking-[0.08em] text-primary">HELLO, PLAYER</p>
        <h1
          id="hero-title"
          className="mb-5 text-balance text-[clamp(34px,6vw,52px)] font-bold leading-[1.2]"
        >
          한 판 더 하고 싶은 게임을 <span className="text-primary">코드로 설계하는</span> 백가연입니다
        </h1>
        <p className="mb-8 max-w-[520px] text-pretty text-[17px] text-muted-foreground">
          게임 개발자를 꿈꾸며 서울여자대학교에 재학 중입니다. 전공 수업에서 다진 기초를 바탕으로
          유니티로 직접 게임을 만들고, 플레이어가 느끼는 재미가 어디서 오는지 끊임없이 고민하고
          있습니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#interests"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-[22px] text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover active:translate-y-px"
          >
            관심사 보기
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-border bg-background px-[22px] text-[15px] font-semibold text-foreground transition-colors hover:border-foreground active:translate-y-px"
          >
            연락하기
          </a>
        </div>
      </Reveal>

      <Reveal
        as="aside"
        delay={90}
        aria-label="학생 프로필 카드"
        className="w-full max-w-[380px] justify-self-center overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_48px_-24px_rgba(242,106,27,0.35)]"
      >
        <div className="flex justify-between bg-primary px-[22px] py-4 text-[13px] font-semibold text-primary-foreground">
          <span>STUDENT ID</span>
          <span>GAME DEV</span>
        </div>
        <div className="flex items-center gap-[18px] px-[22px] py-6">
          <div
            className="grid size-[84px] shrink-0 place-items-center rounded-[18px] bg-accent text-3xl font-bold text-primary"
            aria-hidden="true"
          >
            가연
          </div>
          <div>
            <p className="text-[22px] font-bold">백가연</p>
            <p className="text-sm text-muted-foreground">예비 게임 개발자</p>
          </div>
        </div>
        <dl className="grid gap-2 border-t border-dashed border-border px-[22px] pb-[22px] pt-4 text-sm">
          {PROFILE_ROWS.map((row) => (
            <div key={row.label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className={row.highlight ? 'text-right font-semibold text-primary' : 'text-right font-semibold'}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
