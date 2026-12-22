import { BookOpen, Gamepad2, PenLine } from 'lucide-react'
import { Reveal } from './reveal'

const INTERESTS = [
  {
    icon: BookOpen,
    title: '전공 공부',
    description:
      '자료구조, 알고리즘, 운영체제처럼 게임 성능과 구조를 결정하는 기초 지식을 탄탄히 다지고 있어요.',
    tags: ['자료구조', '알고리즘', 'C/C++'],
  },
  {
    icon: Gamepad2,
    title: '게임 개발 (유니티)',
    description:
      '유니티와 C#으로 캐릭터 조작, 충돌 처리, UI까지 직접 구현하며 작은 게임을 하나씩 완성해 가고 있어요.',
    tags: ['Unity', 'C#', '게임 물리'],
  },
  {
    icon: PenLine,
    title: '게임 기획 · 레벨 디자인',
    description:
      '난이도 곡선과 보상 구조를 분석하며, 플레이어가 자연스럽게 몰입하는 스테이지를 설계하는 법을 공부해요.',
    tags: ['레벨 디자인', '밸런싱', '플레이 테스트'],
  },
]

export function InterestsSection() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="py-16 tab:py-24">
      <div className="mx-auto max-w-[1040px] px-6">
        <p className="mb-2.5 text-sm font-semibold tracking-[0.08em] text-primary">INTERESTS</p>
        <h2
          id="interests-title"
          className="mb-3 text-balance text-[clamp(26px,4vw,34px)] font-bold leading-[1.3]"
        >
          요즘 깊게 파고드는 3가지
        </h2>
        <p className="mb-10 max-w-[560px] text-muted-foreground">
          좋은 게임을 만들기 위해 지금 가장 많은 시간을 쏟고 있는 분야들입니다.
        </p>
        <div className="grid gap-5 wide:grid-cols-3">
          {INTERESTS.map(({ icon: Icon, title, description, tags }, i) => (
            <Reveal
              as="article"
              key={title}
              delay={i * 90}
              className="rounded-lg border border-border bg-card px-7 py-8 transition-[border-color,box-shadow] hover:border-primary-border hover:shadow-[0_12px_32px_-20px_rgba(0,0,0,0.18)]"
            >
              <div
                className="mb-5 grid size-12 place-items-center rounded-[14px] bg-accent text-primary"
                aria-hidden="true"
              >
                <Icon className="size-6" />
              </div>
              <h3 className="mb-2.5 text-xl font-bold">{title}</h3>
              <p className="text-[15px] text-muted-foreground">{description}</p>
              <ul className="mt-[18px] flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-muted px-2.5 py-1 text-[13px] text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
