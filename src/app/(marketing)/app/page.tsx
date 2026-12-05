/**
 * page.tsx — страница мобильного приложения.
 *
 * Показывает офлайн-сценарий, сохранение прогресса без регистрации и главные
 * экраны приложения. Ссылка на страницу добавлена в верхнее меню.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw, Smartphone, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Мобильное приложение",
  description:
    "Мнемослов в мобильном приложении: полноценные занятия без интернета, прогресс на устройстве без регистрации и VIP-синхронизация между устройствами.",
  alternates: { canonical: "/app" },
};

const features = [
  {
    icon: WifiOff,
    title: "Полностью офлайн",
    text: "Слова, ассоциации и FSRS-повторения работают без сети.",
  },
  {
    icon: Smartphone,
    title: "Без регистрации",
    text: "Начните сразу: прогресс сохраняется на этом устройстве.",
  },
  {
    icon: RefreshCw,
    title: "Синхронизация с VIP",
    text: "С активным VIP прогресс переносится между устройствами.",
  },
  {
    icon: Check,
    title: "Тот же метод",
    text: "Созвучия, сцены и интервальные повторения, что и на сайте.",
  },
];

const screens = [
  { src: "/app/today-v2.png", title: "Сегодня", text: "План, серия и очередь повторений." },
  { src: "/app/words.png", title: "Слова", text: "Поиск, фильтры и статус каждой карточки." },
  { src: "/app/progress.png", title: "Прогресс", text: "Серия, этапы изучения и повторения за неделю." },
  { src: "/app/settings.png", title: "Настройки", text: "Цель, подсказки, TTS и напоминания." },
];

export default function AppPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
      <div className="max-w-3xl space-y-4">
        <Badge variant="primary">Приложение</Badge>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Мнемослов в кармане
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Полноценные занятия без интернета: слова, ассоциации и повторения уже на устройстве.
          Без регистрации прогресс сохраняется локально, а с VIP — синхронизируется между
          устройствами.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/demo" className={buttonVariants({ size: "lg" })}>
            Попробовать демо <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/gold" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Пример ассоциации gold
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.text}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <div className="mt-14">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Экраны</p>
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Всё главное под рукой
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Тот же прогресс и те же слова, что на сайте. Приложение не требует постоянного
            подключения к сети.
          </p>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {screens.map((screen) => (
            <figure key={screen.src} className="space-y-3">
              <div className="overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-sm">
                <Image
                  src={screen.src}
                  alt={`Экран «${screen.title}» в приложении Мнемослов`}
                  width={1206}
                  height={2454}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 260px"
                  className="h-auto w-full rounded-[1.55rem]"
                />
              </div>
              <figcaption className="px-1">
                <p className="text-sm font-semibold text-ink">{screen.title}</p>
                <p className="text-sm leading-relaxed text-muted">{screen.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-14 rounded-2xl border border-line bg-paper-warm p-6">
        <h2 className="font-serif text-2xl font-semibold text-ink">Как это устроено</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            Без входа прогресс хранится только на устройстве — регистрация не обязательна.
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            С активным VIP прогресс синхронизируется между сайтом и приложением.
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            Реклама отключается на время активного VIP.
          </li>
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/demo" className={buttonVariants({ size: "lg" })}>
          Открыть демо <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href="/pricing" className={buttonVariants({ variant: "secondary", size: "lg" })}>
          Тарифы
        </Link>
        <Link href="/gold" className={buttonVariants({ variant: "ghost", size: "lg" })}>
          Ассоциация gold
        </Link>
      </div>
    </div>
  );
}
