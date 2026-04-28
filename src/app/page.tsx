import Image from "next/image";

import {
  audience,
  benefits,
  bonuses,
  faqs,
  hero,
  metrics,
  modules,
  pricing,
  testimonials,
} from "@/content/landing";

function SectionTitle({
  eyebrow,
  title,
  description,
  eyebrowClassName,
  titleClassName,
  descriptionClassName,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <p
        className={[
          "text-xs font-semibold uppercase tracking-[0.32em] text-stone-500",
          eyebrowClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {eyebrow}
      </p>
      <h2
        className={[
          "text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl",
          titleClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            "text-base leading-8 text-stone-600 sm:text-lg",
            descriptionClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-[#f7f3ee] text-stone-900">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_right,_rgba(225,194,183,0.6),_transparent_38%),radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_transparent_42%)]" />
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-10 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between border-b border-black/5 pb-5">
            <div>
              <p className="text-xl uppercase tracking-[0.24em] text-stone-500 sm:text-2xl">
                TanzaBananza
              </p>
              <p className="mt-2 text-lg text-stone-700 sm:text-xl">Авторский курс по закупкам из Китая</p>
            </div>
            <a
              href="#pricing"
              className="rounded-full border border-stone-300 px-5 py-2.5 text-base font-medium text-stone-800 transition hover:border-stone-900"
            >
              Тарифы
            </a>
          </header>

          <div className="grid flex-1 items-center gap-8 py-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:py-24">
            <div className="order-2 space-y-8 lg:order-1">
              <div className="space-y-6">
                <h1 className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-stone-950 sm:text-4xl lg:text-5xl">
                  {hero.title}
                </h1>
                <p className="max-w-2xl text-xl leading-8 text-stone-700 sm:text-2xl">
                  {hero.subtitle}
                </p>
                <p className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
                  {hero.description}
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#pricing"
                  role="button"
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-black px-7 text-base font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                >
                  <span className="text-white [text-shadow:0_1px_0_rgba(0,0,0,0.18)]">{hero.primaryCta}</span>
                </a>
                <a
                  href="#program"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-stone-300 bg-white/70 px-7 text-sm font-medium text-stone-900 backdrop-blur transition hover:border-stone-900"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="order-1 relative lg:order-2">
              <div className="absolute -left-8 top-8 hidden h-32 w-32 rounded-full bg-[#ead4cb] blur-3xl lg:block" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-2 shadow-[0_30px_80px_rgba(60,40,30,0.08)] backdrop-blur sm:p-3">
                <div className="relative overflow-hidden rounded-[1.8rem] border border-stone-200 bg-[linear-gradient(145deg,#f8f0e7,#fffdf9)]">
                  <Image
                    src="/hero-user-business-woman.jpg"
                    alt="Успешная ученица курса TanzaBananza"
                    width={1280}
                    height={853}
                    priority
                    className="aspect-[5/4] h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <SectionTitle
          eyebrow="Для кого"
          title="Курс для тех, кто хочет покупать уверенно"
          description="Этот курс создан для тех, кто хочет не просто вдохновиться красивыми товарами, а действительно научиться заказывать их грамотно и спокойно."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {audience.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.5rem] border border-stone-200/80 bg-white px-6 py-7"
            >
              <h3 className="text-xl font-medium text-stone-950">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-stone-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/5 bg-white/65">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <SectionTitle
            eyebrow="Что получит клиент"
            title="Практический результат вместо перегруженного инфопродукта"
            description="Ты получишь не набор разрозненных советов, а целостную систему, которая помогает принимать решения увереннее и избегать типичных ошибок новичков."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {benefits.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-stone-200 bg-[#fbf8f4] p-7"
              >
                <h3 className="text-2xl font-medium text-stone-950">{item.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionTitle
            eyebrow="Почему доверяют"
            title="Спокойная экспертность вместо громких обещаний"
            description="Курс опирается на практический опыт, понятную подачу и реальные сценарии, с которыми сталкивается каждая девушка, начинающая заказывать из Китая."
          />
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-3">
              {metrics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-stone-200 bg-white px-6 py-7 text-center"
                >
                  <p className="text-4xl font-semibold tracking-tight text-stone-950">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.18em] text-stone-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-[1.75rem] border border-stone-200 bg-white px-7 py-8">
              <p className="text-base leading-8 text-stone-600 sm:text-lg">
                Здесь нет сложной терминологии ради впечатления. Всё построено
                вокруг результата: чтобы ты понимала, где искать товар, как
                проверять продавца, как рассчитывать заказ и как уверенно
                доводить его до получения — для себя или для клиентов.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="bg-stone-950 text-stone-50">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <SectionTitle
            eyebrow="Программа"
            title="Пять модулей, выстроенных по реальному пути закупки"
            description="Программа выстроена так, чтобы ты шаг за шагом разобралась в закупках — от поиска товара до доставки и первых заказов."
            eyebrowClassName="text-stone-400"
            titleClassName="text-white"
            descriptionClassName="text-lg text-stone-300"
          />
          <div className="mt-12 grid gap-4">
            {modules.map((module, index) => (
              <article
                key={module}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 px-6 py-6 backdrop-blur"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-medium text-white">
                    Модуль {index + 1}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.24em] text-stone-400">
                    step {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 max-w-3xl text-base leading-8 text-stone-300">
                  {module}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Бонусы"
            title="Дополнительная ценность, которая усиливает решение"
            description="Помимо основной программы ты получишь материалы, которые ускоряют путь к результату и помогают чувствовать себя увереннее уже с первых заказов."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {bonuses.map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-stone-200 bg-white px-6 py-6"
              >
                <p className="text-lg font-medium text-stone-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/5 bg-white/65">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <SectionTitle
            eyebrow="Отзывы"
            title="Отзывы учениц, которые уже начали заказывать увереннее"
            description="Самый ценный результат курса — не просто знания, а ощущение спокойствия и ясности, когда ты понимаешь, что и зачем делаешь на каждом этапе."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-[1.75rem] border border-stone-200 bg-white p-7"
              >
                <p className="text-base leading-8 text-stone-600">“{item.quote}”</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
                  {item.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <SectionTitle
          eyebrow="Тарифы"
          title="Выбери формат, который подходит именно тебе"
          description="Можно начать самостоятельно и получить сильную базу, а можно идти с поддержкой, если важно быстрее прийти к результату и получать обратную связь по пути."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {pricing.map((plan) => (
            <article
              key={plan.name}
              className="rounded-[2rem] border border-stone-200 bg-white p-8"
            >
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.24em] text-stone-500">
                  {plan.name}
                </p>
                <h3 className="text-4xl font-semibold tracking-tight text-stone-950">
                  {plan.price}
                </h3>
                <p className="text-base leading-8 text-stone-600">{plan.description}</p>
              </div>
              <ul className="mt-8 space-y-4 text-base leading-8 text-stone-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-stone-900" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-black px-7 text-base font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
              >
                <span className="text-white [text-shadow:0_1px_0_rgba(0,0,0,0.18)]">{plan.cta}</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/5 bg-[#f3ede6]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <SectionTitle
            eyebrow="FAQ"
            title="Снятие возражений перед записью"
            description="Собрали здесь ответы на вопросы, которые чаще всего останавливают перед первым заказом или перед покупкой самого курса."
          />
          <div className="mt-12 grid gap-4">
            {faqs.map((item) => (
              <article
                key={item.question}
                className="rounded-[1.5rem] border border-stone-200 bg-white px-6 py-6"
              >
                <h3 className="text-lg font-medium text-stone-950">{item.question}</h3>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <div className="rounded-[2.5rem] border border-stone-200 bg-stone-950 px-8 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-stone-400">
                Финальный CTA
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Готова начать закупать из Китая уверенно и спокойно?
              </h2>
              <p className="max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
                Если ты давно хотела разобраться в закупках из Китая, но всё
                время откладывала из-за страха ошибиться, потерять деньги или
                запутаться в деталях — этот курс поможет пройти путь спокойно,
                красиво и с пониманием каждого шага.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <a
                href="https://t.me/"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-stone-950 transition hover:bg-stone-200"
              >
                Записаться
              </a>
              <a
                href="mailto:hello@example.com"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-medium text-white transition hover:border-white/60"
              >
                Задать вопрос
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 bg-white/65">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-10 text-sm text-stone-500 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <p>© TanzaBananza · Авторский курс по закупкам из Китая</p>
          <div className="flex flex-wrap gap-5">
            <a href="#" className="transition hover:text-stone-900">
              Оферта
            </a>
            <a href="#" className="transition hover:text-stone-900">
              Privacy
            </a>
            <a href="#pricing" className="transition hover:text-stone-900">
              Тарифы
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
