/**
 * page.tsx — страница-пример ассоциации к слову gold.
 *
 * Показывает одну из самых наглядных связок метода: gold — «голод».
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getWord, imageUrl } from "@/content";

export const metadata: Metadata = {
  title: "Gold — ассоциация «голод»",
  description:
    "Пример ассоциации Мнемослов к слову gold: созвучие «голод» и сцена с драконом, который грызёт золотой слиток.",
  alternates: { canonical: "/gold" },
};

export default function GoldPage() {
  const word = getWord(1138);
  const primary =
    word?.mnemonics.find((mnemonic) => mnemonic.cueWord === "Голод") ?? word?.mnemonics[0];
  const alternate = word?.mnemonics.find((mnemonic) => mnemonic.id !== primary?.id);

  if (!word || !primary) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-serif text-3xl font-semibold text-ink">Ассоциация не найдена</h1>
        <p className="mt-2 text-sm text-muted">Вернитесь на главную и попробуйте демо.</p>
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8">
      <div className="max-w-3xl space-y-4">
        <Badge variant="primary">Пример ассоциации</Badge>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          gold — золото
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Один из самых наглядных примеров метода: английское gold звучит как «голод», а сцена
          делает значение «золото» очевидным.
        </p>
      </div>

      <div className="mt-9 grid gap-6 md:grid-cols-2 md:items-start">
        <Card className="overflow-hidden p-0">
          <div className="relative aspect-[4/3] bg-paper-warm">
            <Image
              src={imageUrl(primary.image)}
              alt={`Ассоциация к слову gold: ${primary.sceneText}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 440px"
              className="object-cover"
            />
          </div>
          <div className="space-y-3 p-5">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-serif text-3xl font-semibold text-ink">{word.lemma}</span>
              <span className="text-sm text-muted">{word.ipa} · {word.meanings[0]}</span>
            </div>
            <Badge variant="coral">Ключ: {primary.cueWord}</Badge>
            <p className="text-base leading-relaxed text-ink">{primary.sceneText}</p>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Почему связка работает</CardTitle>
              <CardDescription>
                Созвучие gold — «голод» цепляется за звучание. Дракон вместо булочки грызёт
                золотой слиток: значение «золото» считывается из действия, а не из подписи.
              </CardDescription>
            </CardHeader>
          </Card>

          {alternate ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Другой вариант</CardTitle>
                <CardDescription>
                  <span className="font-semibold text-ink">{alternate.cueWord}.</span>{" "}
                  {alternate.sceneText}
                </CardDescription>
              </CardHeader>
            </Card>
          ) : null}

          <div className="rounded-2xl border border-line bg-paper-warm p-5">
            <p className="text-sm leading-relaxed text-muted">
              Ассоциация субъективна. Если эта связка не сработает лично для вас, в приложении
              можно выбрать другой готовый вариант или добавить свой.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/app" className={buttonVariants({ size: "lg" })}>
              Как заниматься в приложении <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/demo" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              Попробовать демо
            </Link>
            <Link href="/method" className={buttonVariants({ variant: "ghost", size: "lg" })}>
              О методе
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
