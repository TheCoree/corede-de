'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Header from '@/components/header'

export default function NotFound() {
  const router = useRouter();

  return (
    <>
      <Header />
      <div className="h-screen flex flex-col items-center justify-center p-10 text-center">
        <Image
          src="/travis-scott.gif"
          alt="Travis Scott meme"
          className="mb-6 max-w-xs shadow-lg size-[220px]"
          width={220}
          height={220}
          priority // Опционально: ускоряет загрузку изображения
        />
        <p className="mb-8 text-lg text-muted-foreground">
          Страницы нет, но ты не зря сюда зашёл.
        </p>
        <Button onClick={() => router.back()} variant="default">
          Вернуться назад
        </Button>
      </div>
    </>
  );
}