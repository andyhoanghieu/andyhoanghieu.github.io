import React from 'react';
import type { ProjectArticleBlock } from '../../data/andy-projects/types';

type NumberedCardsBlock = Extract<ProjectArticleBlock, { type: 'numbered-cards' }>;
type BentoResultsBlock = Extract<ProjectArticleBlock, { type: 'bento-results' }>;
type ProcessTimelineBlock = Extract<ProjectArticleBlock, { type: 'process-timeline' }>;
type InterviewCardsBlock = Extract<ProjectArticleBlock, { type: 'interview-cards' }>;
type PersonasGridBlock = Extract<ProjectArticleBlock, { type: 'personas-grid' }>;
type UserFlowsBlock = Extract<ProjectArticleBlock, { type: 'user-flows' }>;
type OutcomesGridBlock = Extract<ProjectArticleBlock, { type: 'outcomes-grid' }>;

export type StructuredCaseStudyBlock =
  | NumberedCardsBlock
  | BentoResultsBlock
  | ProcessTimelineBlock
  | InterviewCardsBlock
  | PersonasGridBlock
  | UserFlowsBlock
  | OutcomesGridBlock;

const SectionKicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-[14px] text-[13px] font-medium tracking-[-0.01em] text-[#8a8a8a]">
    {children}
  </div>
);

const NumberBadge: React.FC<{ n: number }> = ({ n }) => (
  <span className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#111111] text-[11px] font-semibold text-white">
    {n}
  </span>
);

export const NumberedCardsSection: React.FC<{ block: NumberedCardsBlock }> = ({ block }) => {
  const gridClass =
    block.columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section className="my-[8px] w-full">
      {block.title && <SectionKicker>{block.title}</SectionKicker>}
      <div className={`grid gap-[14px] ${gridClass}`}>
        {block.cards.map((card) => (
          <div
            key={card.number}
            className="flex flex-col gap-[10px] rounded-[14px] border border-[#e6e6e6] bg-white p-[18px]"
          >
            <div className="flex items-center gap-[8px]">
              <NumberBadge n={card.number} />
              <h3 className="m-0 text-[14px] font-semibold leading-[1.35] text-[#111111]">
                {card.title}
              </h3>
            </div>
            <div className="flex flex-col gap-[8px] text-[13px] leading-[1.6] text-[#444444]">
              {card.paragraphs.map((p, idx) => (
                <p key={idx} className="m-0">
                  {p.leadBold && (
                    <strong className="font-semibold text-[#181818]">{p.leadBold} </strong>
                  )}
                  {p.text}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const BentoResultsSection: React.FC<{ block: BentoResultsBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    {block.title && (
      <h2 className="mt-0 mb-[16px] text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111]">
        {block.title}
      </h2>
    )}
    <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
      {block.cards.map((card, idx) => {
        const isDark = card.theme === 'dark';
        return (
          <div
            key={idx}
            className={`flex flex-col justify-between gap-[16px] rounded-[16px] border p-[20px] ${
              isDark
                ? 'border-[#262626] bg-[#141414] text-white'
                : 'border-[#e6e6e6] bg-white text-[#111111]'
            }`}
          >
            <div>
              <h3
                className={`m-0 text-[16px] font-semibold leading-[1.35] ${
                  isDark ? 'text-white' : 'text-[#111111]'
                }`}
              >
                {card.title}
              </h3>
              {card.description && (
                <p
                  className={`mt-[6px] mb-0 text-[13px] leading-[1.55] ${
                    isDark ? 'text-white/65' : 'text-[#555555]'
                  }`}
                >
                  {card.description}
                </p>
              )}
            </div>

            {card.variant === 'architecture' && (
              <div className="rounded-[10px] border border-white/10 bg-[#1d1d1d] p-[12px] font-mono text-[11px] text-white/75">
                <div className="mb-[6px] flex items-center gap-[8px] text-[10px] text-white/45">
                  <span className="font-semibold text-white/80">Layers</span>
                  <span>Assets</span>
                  <span className="ml-auto">STH</span>
                </div>
                <div className="flex flex-col gap-[4px] pl-[4px]">
                  <div className="text-white/55">▸ Page / Dashboard</div>
                  <div className="pl-[12px] text-white/70">▾ [Section]--search-hero</div>
                  <div className="pl-[24px] text-white/55">search-hero-bimg</div>
                  <div className="ml-[24px] inline-flex w-fit items-center gap-[6px] rounded-[4px] bg-[#6d4aff]/25 px-[8px] py-[2px] text-[#b8a6ff]">
                    ◆ Button / active
                  </div>
                </div>
              </div>
            )}

            {card.variant === 'screens' && (
              <div className="rounded-[10px] border border-[#ebebeb] bg-[#fafafa] p-[12px] text-[11px]">
                <div className="mb-[8px] flex items-center justify-between text-[#666666]">
                  <span className="font-semibold text-[#111111]">WHKH0000001</span>
                  <span className="rounded-full bg-[#e6f7f0] px-[8px] py-[2px] text-[10px] font-medium text-[#16794f]">
                    Hoàn thành
                  </span>
                </div>
                <div className="flex flex-wrap gap-[6px] text-[10px] text-[#555555]">
                  {['Đăng ký', 'Nhập kho', 'Xuất kho', 'Xe sang xe', 'Pallet', 'Hộp'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] border border-[#e4e4e4] bg-white px-[7px] py-[2px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {card.variant === 'design-system' && (
              <div className="flex flex-col gap-[10px] rounded-[10px] border border-[#ebebeb] bg-[#fafafa] p-[12px] text-[11px] text-[#444444]">
                <div className="flex flex-wrap gap-[6px]">
                  {['Tag 1', 'Link', 'Tag 2', 'Prevent Default'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-[#e0e0e0] bg-white px-[6px] py-[2px] text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#666666]">
                  <span>&lt; 1 2 3 4 5 &gt;</span>
                  <span>Steps: Finished · In Progress · Waiting</span>
                </div>
              </div>
            )}

            {card.variant === 'metrics' && card.metrics && (
              <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-3">
                {card.metrics.map((m, mIdx) => (
                  <div
                    key={mIdx}
                    className="flex flex-col justify-between gap-[8px] rounded-[10px] border border-white/12 bg-[#1c1c1c] p-[10px]"
                  >
                    <span className="text-[11px] leading-[1.35] text-white/70">{m.label}</span>
                    <div className="flex items-baseline justify-between gap-[4px]">
                      <span className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                        {m.value}
                      </span>
                      <span className="rounded-full bg-white/12 px-[6px] py-[2px] text-[10px] font-medium text-white/85">
                        {m.delta} {m.trend === 'up' ? '↗' : '↘'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </section>
);

export const ProcessTimelineSection: React.FC<{ block: ProcessTimelineBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    {block.title && (
      <h2 className="mt-0 mb-[16px] text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111]">
        {block.title}
      </h2>
    )}
    <div className="grid grid-cols-1 divide-y divide-[#e6e6e6] rounded-[16px] border border-[#e6e6e6] bg-[#fafafa] md:grid-cols-3 md:divide-x md:divide-y-0">
      {block.phases.map((phase, idx) => (
        <div key={idx} className="flex flex-col justify-between gap-[14px] p-[16px]">
          <div>
            <div className="text-[14px] font-semibold text-[#111111]">{phase.title}</div>
            <div className="mt-[2px] text-[12px] text-[#777777]">{phase.period}</div>
          </div>

          <div className="flex flex-col gap-[10px]">
            {phase.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className={`rounded-[12px] border border-[#e8e8e8] bg-white p-[12px] ${
                  step.offset ? 'md:ml-[10px]' : ''
                }`}
              >
                <div className="text-[13px] font-semibold text-[#111111]">{step.title}</div>
                <p className="mt-[4px] mb-0 text-[12px] leading-[1.5] text-[#555555]">
                  {step.description}
                </p>
                {step.tags && step.tags.length > 0 && (
                  <div className="mt-[8px] flex flex-wrap gap-[6px]">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#eef3f8] px-[9px] py-[3px] text-[11px] font-medium text-[#3b4a5a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {phase.footerTag && (
            <div className="rounded-full bg-[#eef3f8] px-[10px] py-[4px] text-center text-[11px] font-medium text-[#3b4a5a]">
              {phase.footerTag}
            </div>
          )}
        </div>
      ))}
    </div>
  </section>
);

export const InterviewCardsSection: React.FC<{ block: InterviewCardsBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    {block.title && <SectionKicker>{block.title}</SectionKicker>}
    <p className="mt-0 mb-[18px] text-[14px] leading-[1.7] text-[#222222]">{block.intro}</p>
    <div className="flex flex-col gap-[14px]">
      {block.groups.map((group) => (
        <div
          key={group.number}
          className="rounded-[14px] border border-[#e6e6e6] bg-white p-[18px]"
        >
          <div className="flex items-center gap-[8px]">
            <NumberBadge n={group.number} />
            <h3 className="m-0 text-[14px] font-semibold leading-[1.35] text-[#111111]">
              {group.title}
            </h3>
          </div>
          <p className="mt-[8px] mb-[10px] text-[13px] leading-[1.55] text-[#555555]">
            {group.description}
          </p>
          <ul className="my-0 flex list-disc flex-col gap-[6px] pl-[18px] text-[13px] leading-[1.6] text-[#222222]">
            {group.questions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export const PersonasGridSection: React.FC<{ block: PersonasGridBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    {block.title && <SectionKicker>{block.title}</SectionKicker>}
    <div className="grid grid-cols-1 gap-x-[28px] gap-y-[28px] md:grid-cols-2">
      {block.personas.map((persona, idx) => (
        <div key={idx} className="flex flex-col gap-[10px]">
          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-dashed border-[#cfcfcf] p-[3px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#efefef] text-[13px] font-semibold text-[#333333]">
              {persona.initials}
            </div>
          </div>

          <div>
            <div className="text-[14px] font-semibold text-[#111111]">{persona.name}</div>
            <div className="text-[12px] text-[#666666]">{persona.role}</div>
          </div>

          <div className="flex flex-col gap-[6px] text-[13px] leading-[1.6] text-[#333333]">
            <p className="m-0">
              <strong className="font-semibold text-[#111111]">Công việc chính:</strong>{' '}
              {persona.tasks}
            </p>
            <p className="m-0">
              <strong className="font-semibold text-[#111111]">Mục tiêu:</strong> {persona.goals}
            </p>
            <p className="m-0">
              <strong className="font-semibold text-[#111111]">Nhu cầu:</strong> {persona.needs}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export const UserFlowsSection: React.FC<{ block: UserFlowsBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    {block.title && <SectionKicker>{block.title}</SectionKicker>}
    <div className="flex flex-col gap-[14px]">
      {block.flows.map((flow) => (
        <div
          key={flow.number}
          className="rounded-[16px] border border-[#eaeaea] bg-[#fafafa] p-[18px]"
        >
          <div className="mb-[12px] flex items-center gap-[8px]">
            <NumberBadge n={flow.number} />
            <h3 className="m-0 text-[14px] font-semibold text-[#111111]">{flow.role}</h3>
          </div>

          <div className="flex flex-col gap-[10px]">
            {flow.lanes.map((lane, lIdx) => (
              <div key={lIdx} className="flex flex-col gap-[6px]">
                {lane.label && (
                  <span className="text-[11px] font-medium uppercase tracking-[0.02em] text-[#777777]">
                    {lane.label}
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-[6px]">
                  {lane.steps.map((step, sIdx) => (
                    <React.Fragment key={sIdx}>
                      <span className="rounded-[8px] border border-[#e5e5e5] bg-white px-[10px] py-[5px] text-[12px] leading-[1.4] text-[#181818]">
                        {step}
                      </span>
                      {sIdx < lane.steps.length - 1 && (
                        <span className="text-[12px] text-[#999999]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export const OutcomesGridSection: React.FC<{ block: OutcomesGridBlock }> = ({ block }) => (
  <section className="my-[12px] w-full">
    <h2 className="m-0 text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111]">
      {block.title}
    </h2>
    {block.subtitle && (
      <p className="mt-[4px] mb-[20px] text-[14px] text-[#8a8a8a]">{block.subtitle}</p>
    )}
    <div className="grid grid-cols-1 gap-x-[24px] gap-y-[24px] sm:grid-cols-2 lg:grid-cols-3">
      {block.items.map((item, idx) => (
        <div key={idx} className="flex flex-col gap-[8px]">
          <div className="flex items-start gap-[10px]">
            <span
              className="mt-[2px] inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-dashed border-[#2bb5a0] text-[12px] font-semibold text-[#2bb5a0]"
              aria-hidden="true"
            >
              ✓
            </span>
            <h3 className="m-0 text-[14px] font-semibold leading-[1.4] text-[#111111]">
              {item.title}
            </h3>
          </div>
          <p className="m-0 pl-[32px] text-[13px] leading-[1.6] text-[#555555]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export const StructuredCaseStudyBlockRenderer: React.FC<{ block: StructuredCaseStudyBlock }> = ({
  block
}) => {
  switch (block.type) {
    case 'numbered-cards':
      return <NumberedCardsSection block={block} />;
    case 'bento-results':
      return <BentoResultsSection block={block} />;
    case 'process-timeline':
      return <ProcessTimelineSection block={block} />;
    case 'interview-cards':
      return <InterviewCardsSection block={block} />;
    case 'personas-grid':
      return <PersonasGridSection block={block} />;
    case 'user-flows':
      return <UserFlowsSection block={block} />;
    case 'outcomes-grid':
      return <OutcomesGridSection block={block} />;
  }
};
