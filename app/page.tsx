"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Обо мне", href: "#about" },
  { label: "Стек", href: "#skills" },
  { label: "Проекты", href: "#projects" },
  { label: "Контакты", href: "#contact" },
];

const SKILLS = [
  {
    category: "Фронтенд",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    category: "Бэкенд",
    items: ["Node.js", "Python", "REST API", "Telegram-боты"],
  },
  {
    category: "Базы данных",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    category: "Инструменты",
    items: ["Git", "Vercel", "Figma"],
  },
];

const PROJECTS = [
  {
    title: "ABC Kids",
    href: "https://abckids-umber.vercel.app",
    role: "Fullstack-разработка / редизайн / миграция",
    description:
      "Редизайн и перенос действующего сайта образовательного проекта. Пересобрала структуру, навигацию и общую логику сайта, сохранив контент и подготовив основу для дальнейшего развития.",
    bullets: [
      "Спроектировала новую структуру и навигацию",
      "Реализовала сайт на Next.js",
      "Переорганизовала существующий контент",
      "Подготовила основу под дальнейшее расширение",
    ],
    stack: ["Next.js", "TypeScript", "React", "Vercel"],
  },
  {
    title: "UUS Online",
    href: "https://www.uusonline.ru",
    role: "Fullstack-разработка / запуск с нуля",
    description:
      "Сайт с нуля: проектирование структуры, сборка страниц, базовая backend-логика и деплой. Вся реализация была на мне — без готового ТЗ и шаблонного решения.",
    bullets: [
      "Самостоятельно продумала структуру страниц",
      "Реализовала frontend и базовую backend-логику",
      "Настроила деплой проекта",
      "Принимала решения по реализации без готового ТЗ",
    ],
    stack: ["React", "Node.js", "JavaScript", "Vercel"],
  },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-black/10 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-black/50">
      {children}
    </span>
  );
}

function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.22em] text-black/35">{index}</p>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-[#111111] md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-md text-[15px] leading-7 text-black/55">{description}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("lenaflex@mail.ru");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#111111] selection:bg-[#111111] selection:text-[#f7f3ec]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');

        :root {
          --bg: #f7f3ec;
          --text: #111111;
          --muted: rgba(17, 17, 17, 0.58);
          --line: rgba(17, 17, 17, 0.1);
          --accent: #111111;
        }

        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Playfair Display', Georgia, serif; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f3ec]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
          <div>
            <div className="font-body text-[12px] uppercase tracking-[0.28em] text-black/38">Лена</div>
          </div>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-[12px] uppercase tracking-[0.16em] text-black/42 transition hover:text-black"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="font-body text-[12px] uppercase tracking-[0.16em] text-black/70 transition hover:text-black"
          >
            Связаться
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 font-body md:px-8">
        <section className="grid gap-12 border-b border-black/10 py-20 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="text-[12px] uppercase tracking-[0.22em] text-black/38">
              Fullstack-разработчик · Москва / удалённо
            </p>

            <h1 className="font-display mt-8 text-[clamp(3rem,8vw,6.4rem)] leading-[0.96] tracking-[-0.05em] text-[#111111]">
              Лена —<br />
              веб-разработчик,
              <br />
              который делает
              <br />
              реальные проекты.
            </h1>

            <p className="mt-8 max-w-xl text-[18px] leading-8 text-black/60">
              Самостоятельно веду проект от структуры и интерфейса до реализации, базовой backend-части и деплоя.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-[#f7f3ec] transition hover:opacity-90"
              >
                Смотреть проекты
              </a>
              <a
                href="https://t.me/lenaitt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-black/12 px-6 py-3 text-sm text-black/70 transition hover:border-black/25 hover:text-black"
              >
                Telegram
              </a>
            </div>
          </div>

          <div className="grid content-end gap-6">
            <div className="border-t border-black/10 pt-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-black/35">Формат</div>
              <div className="mt-2 text-[15px] leading-7 text-black/68">
                Стажировка / junior-позиция / проектная работа
              </div>
            </div>
            <div className="border-t border-black/10 pt-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-black/35">Контакты</div>
              <div className="mt-2 space-y-1 text-[15px] leading-7 text-black/68">
                <div>Telegram — @lenaitt</div>
                <div>Email — lenaflex@mail.ru</div>
              </div>
            </div>
            <div className="border-t border-black/10 pt-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-black/35">Фокус</div>
              <div className="mt-2 text-[15px] leading-7 text-black/68">
                Структура, frontend, базовая backend-логика и запуск проекта в прод.
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="grid gap-12 border-b border-black/10 py-16 lg:grid-cols-[0.42fr_1.58fr] lg:gap-16">
          <SectionHeading
            index="01"
            title="Обо мне"
            description="Спокойный, собранный подход без воды и без попытки казаться кем-то другим."
          />

          <div className="max-w-4xl space-y-6 text-[18px] leading-9 text-black/66">
            <p>
              Начинала с Python и Telegram-ботов, затем перешла в веб и fullstack-разработку.
              Привыкла самостоятельно выстраивать структуру проекта, принимать решения по реализации и доводить продукт до рабочего состояния.
            </p>
            <p>
              Мне комфортно работать без жёсткого ТЗ, быстро ориентироваться в задаче и собирать решение целиком, а не только отдельные части интерфейса.
            </p>
          </div>
        </section>

        <section id="skills" className="grid gap-12 border-b border-black/10 py-16 lg:grid-cols-[0.42fr_1.58fr] lg:gap-16">
          <SectionHeading
            index="02"
            title="Стек"
            description="Только то, с чем реально работаю и что могу использовать в боевых задачах."
          />

          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            {SKILLS.map((group) => (
              <div key={group.category}>
                <p className="text-[13px] uppercase tracking-[0.18em] text-black/40">{group.category}</p>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="text-[15px] leading-7 text-black/62">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-16 border-b border-black/10">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_1.58fr] lg:gap-16">
            <SectionHeading
              index="03"
              title="Проекты"
              description="Здесь лучше всего видно мой текущий уровень: не учебные лендинги, а реальные сайты."
            />

            <div className="space-y-14">
              {PROJECTS.map((project, index) => (
                <article
                  key={project.title}
                  className={index === 0 ? "" : "border-t border-black/10 pt-14"}
                >
                  <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-black/35">{project.role}</p>
                      <h3 className="font-display mt-3 text-[34px] leading-[1.04] tracking-[-0.04em] text-[#111111] md:text-[42px]">
                        {project.title}
                      </h3>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block text-[12px] uppercase tracking-[0.16em] text-black/42 transition hover:text-black"
                      >
                        {project.href}
                      </a>
                    </div>

                    <div>
                      <p className="max-w-xl text-[16px] leading-8 text-black/62">{project.description}</p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {project.bullets.map((bullet) => (
                          <div key={bullet} className="text-[15px] leading-7 text-black/58">
                            {bullet}
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <Tag key={item}>{item}</Tag>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="grid gap-12 py-16 lg:grid-cols-[0.42fr_1.58fr] lg:gap-16">
          <SectionHeading
            index="04"
            title="Контакты"
            description="Ищу сильную команду, стажировку или junior/fullstack-позицию."
          />

          <div className="space-y-4">
            <p className="max-w-xl text-[16px] leading-8 text-black/60">
              Лучше всего подойдут задачи, где можно брать на себя не только вёрстку, но и логику проекта целиком.
            </p>

            <div className="grid gap-3 sm:max-w-xl">
              <a
                href="https://t.me/lenaitt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-black/10 px-5 py-4 transition hover:border-black/20 hover:bg-black/[0.02]"
              >
                <span className="text-[12px] uppercase tracking-[0.16em] text-black/35">Telegram</span>
                <span className="text-[15px] text-black/72">@lenaitt</span>
              </a>

              <button
                onClick={copyEmail}
                className="flex items-center justify-between border border-black/10 px-5 py-4 text-left transition hover:border-black/20 hover:bg-black/[0.02]"
              >
                <span className="text-[12px] uppercase tracking-[0.16em] text-black/35">Email</span>
                <span className="text-[15px] text-black/72">{copied ? "Скопировано" : "lenaflex@mail.ru"}</span>
              </button>

              <div className="flex items-center justify-between border border-black/10 px-5 py-4">
                <span className="text-[12px] uppercase tracking-[0.16em] text-black/35">Локация</span>
                <span className="text-[15px] text-black/72">Москва / удалённо</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
