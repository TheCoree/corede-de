'use client'
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { Github, Mail, Code, Server, Monitor, Globe, Terminal, Cpu, Book } from 'lucide-react';
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/components/magicui/text-animate";
import { AuroraBackground } from '@/components/ui/aurora-background';
import Header from '@/components/header';

const Home = () => {
  const techStack = [
    { name: 'Linux', icon: <Monitor className="w-6 h-6" />, description: 'Мастер настройки серверов, автоматизации и скриптов на Bash.' },
    { name: 'Python', icon: <Code className="w-6 h-6" />, description: 'Создаю скрипты, API на FastAPI и экспериментирую с ML.' },
    { name: 'React', icon: <Code className="w-6 h-6" />, description: 'Динамичные интерфейсы для современных веб-приложений.' },
    { name: 'Docker', icon: <Server className="w-6 h-6" />, description: 'Контейнеризация для упрощения деплоя и масштабирования.' },
  ];

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1 },
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Функция для определения размера экрана
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Проверка при загрузке
    checkScreenSize();

    // Проверка при ресайзе
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  return (
    <>
      <Header />
      <div className="min-h-screen font-inter overflow-x-hidden">
        {/* Hero Section */}
        {/* {isMobile ? (
        <Meteors
          className="absolute inset-0 z-0"
          quantity={150}
          ease={50}
        />
      ) : (
        <Particles
          className="absolute inset-0 z-0"
          quantity={150}
          ease={50}
        />
      )} */}
        <AuroraBackground showRadialGradient className="relative min-h-screen flex items-center justify-center">
          <div className="container mx-auto px-4 text-center z-2">
            <BlurFade inView>
              <h1 className="text-5xl md:text-5xl font-bold mb-6 text-white">
                <span className='font-display'>corede</span> — свобода в коде
              </h1>
            </BlurFade>
            <BlurFade delay={0.1} inView>
              <p className="text-md md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                Я просто парень, которому интересно, как всё работает. Не фанат громких слов — просто пишу код, разбираюсь в технологиях и стараюсь каждый день становиться немного лучше. Если коротко: люблю, когда работает.
              </p>
            </BlurFade>
            <div className="flex justify-center gap-4">
              <BlurFade delay={0.3}>
                <Button asChild className="rounded-full bg-white text-black hover:bg-gray-200 font-semibold py-3 px-6">
                  <a href='https://github.com/TheCoree' target="_blank">Мои проекты</a>
                </Button>
              </BlurFade>
              <BlurFade delay={0.43}>
                <Button variant="outline" className="rounded-full text-neutral-300">
                  <Link href='/whoami'>Связаться</Link>
                </Button>
              </BlurFade>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.05),_transparent_70%)]"></div>
        </AuroraBackground>

        {/* About Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <TextAnimate delay={0.3} className='text-4xl md:text-5xl font-bold mb-8 text-white' animation="blurInUp" by="character" once>Кто такой corede?</TextAnimate>
              <p className="text-lg text-gray-400 mb-6">
                Мне 15, я из Бахчисарая. Всё началось с Python — просто захотел понять, как всё это работает, и как-то втянулся. Писал скрипты, потом перешёл к API на FastAPI, ну и дальше понеслось: немного машинного обучения, автоматизация — в общем, начал разбираться в теме.
              </p>
              <p className="text-lg text-gray-400 mb-6">
                Потом появился интерес к Linux. Захотелось не просто писать код, а понимать, как всё работает под капотом. Начал ставить сервера, писать bash-скрипты, настраивать окружение — типа собрал себе свою песочницу.
              </p>
              <p className="text-lg text-gray-400 mb-6">
                Дальше — больше. Docker, Git, DevOps, вся эта история. Постепенно втянулся в веб: React, Next.js — нравится собирать простые, но стильные интерфейсы. Иногда захожу в open-source, читаю доки, если не лень (а лень бывает часто, не буду врать).
              </p>
              <p className="text-lg text-gray-400">
                В целом, я просто учусь, пробую, ошибаюсь и снова пробую. Хочется делать проекты, которые что-то значат, а не просто ради галочки. Если ты тоже в этой теме — why not, может, сделаем что-то интересное вместе.
              </p>
            </div>
          </div>
        </section>



        {/* Interests Section */}
        <section className="py-24 bg-background/5">
          <div className="container mx-auto px-4">
            <TextAnimate delay={0.3} className="text-3xl md:text-4xl font-bold md:text-center mb-12 text-white" animation="blurInUp" by="character" once>
              Чем я увлекаюсь
            </TextAnimate>
            <Accordion type="single" collapsible className="max-w-2xl mx-auto">
              <AccordionItem value="python">
                <AccordionTrigger className="text-white">Python — мой первый шаг</AccordionTrigger>
                <AccordionContent className="text-gray-400">
                  Именно с Python у меня всё и началось. Прост в освоении, но мощный — писал автоматизации, парсеры, API и всякое по мелочи. До сих пор остаётся моим основным языком, потому что просто удобно.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="linux">
                <AccordionTrigger className="text-white">Linux — просто интересно</AccordionTrigger>
                <AccordionContent className="text-gray-400">
                  Сначала было страшно, потом понравилось. Терминал, настройка систем, работа с серверами — всё это со временем стало частью моего процесса. Не то чтобы фанат, но люблю, когда могу всё настроить под себя.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="open-source">
                <AccordionTrigger className="text-white">Open Source — по настроению</AccordionTrigger>
                <AccordionContent className="text-gray-400">
                  Когда есть время и энергия, захожу в open-source: что-то фикслю, читаю чужой код, смотрю, как устроены крутые проекты. Иногда затягивает, иногда — «ладно, потом». Но в целом тема годная.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        <section className="py-24 bg-background/5">
          <div className="container mx-auto px-4">
            <TextAnimate delay={0.3} className="text-3xl md:text-4xl font-bold md:text-center mb-12 text-white" animation="blurInUp" by="character" once>
              Мой подход
            </TextAnimate>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Terminal className="w-6 h-6 text-white" />,
                  title: 'Автоматизация',
                  tooltip: 'Делаю так, чтобы работало само',
                  text: 'Скрипты, cron, bash — я не люблю делать одну и ту же задачу дважды. Если можно автоматизировать — автоматизирую.',
                },
                {
                  icon: <Cpu className="w-6 h-6 text-white" />,
                  title: 'Чистый код',
                  tooltip: 'Код, который не страшно открыть через месяц',
                  text: 'Стараюсь писать просто. Без лишней магии. Чтобы сам понял потом и другим не стыдно показать было.',
                },
                {
                  icon: <Book className="w-6 h-6 text-white" />,
                  title: 'Обучение',
                  tooltip: 'Пока не понял — не успокоюсь',
                  text: 'Если не понимаю — гуглю. Если всё равно не понимаю — гуглю по-другому. Учусь каждый день, потому что технологии не стоят на месте (и потому что иногда ломаю всё сам).',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: 'backOut' }}
                >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Card className="bg-background/40 border border-border hover:border-white/30 transition-all duration-300 h-full">
                          <CardHeader className="flex flex-row items-center gap-3">
                            {item.icon}
                            <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-400">{item.text}</p>
                          </CardContent>
                        </Card>
                      </TooltipTrigger>
                      <TooltipContent>{item.tooltip}</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              ))}
            </div>

            <Separator className="my-12 bg-white/10" />
            <TextAnimate className="text-center text-gray-400 max-w-3xl mx-auto" animation="slideLeft" by="word" once>
              Для меня код — это не работа, а способ думать. Я просто делаю так, как считаю правильным: понятно, стабильно, и без лишнего шума.
            </TextAnimate>
          </div>
        </section>


        {/* Experience Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <TextAnimate delay={0.3} className="text-3xl md:text-4xl font-bold mb-12 text-white" animation="blurInUp" by="character" once>
              Что я делал
            </TextAnimate>
            <div className="space-y-8">
              <motion.div {...fadeIn} className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">VPN на WireGuard</h3>
                  <p className="text-gray-400">
                    Настроил свой личный VPN на сервере с WireGuard, заморочился с iptables и маршрутами. Было больно, но теперь всё летает.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">WireGuard</Badge>
                    <Badge variant="secondary">iptables</Badge>
                    <Badge variant="secondary">Linux</Badge>
                  </div>
                </div>
                <div className="flex-1 bg-background/50 p-6 rounded-lg border border-border">
                  <p className="text-gray-400 italic">
                    "Неделю копался в iptables, зато теперь — свой VPN и понимание, как работает сеть!" — corede
                  </p>
                </div>
              </motion.div>

              <motion.div {...fadeIn} className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">Парсер с логином и Excel</h3>
                  <p className="text-gray-400">
                    Сделал парсер на Python, который логинится на сайт, собирает нужные данные и сохраняет всё в Excel. Автоматизировал по расписанию.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Requests</Badge>
                    <Badge variant="secondary">OpenPyXL</Badge>
                  </div>
                </div>
                <div className="flex-1 bg-background/50 p-6 rounded-lg border border-border">
                  <p className="text-gray-400 italic">
                    "Парсинг — это как хакерство, только легально. А Excel — чтобы взрослые поняли результат." — corede
                  </p>
                </div>
              </motion.div>

              <motion.div {...fadeIn} className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">Автоматизация под себя</h3>
                  <p className="text-gray-400">
                    Написал скрипты для удобной смены тем в терминале, автоочистки, а ещё утилиты и для Linux, и для Windows. Всё, чтобы работалось кайфово.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">Bash</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Windows</Badge>
                  </div>
                </div>
                <div className="flex-1 bg-background/50 p-6 rounded-lg border border-border">
                  <p className="text-gray-400 italic">
                    "Сделал пару скриптов — и жить стало легче. Особенно когда всё само настраивается." — corede
                  </p>
                </div>
              </motion.div>

              <motion.div {...fadeIn} className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">Небольшие сайты</h3>
                  <p className="text-gray-400">
                    Верстал сайты с фишками и приколами: анимации, темы, авторские шрифты. Каждый — с душой и своей идеей.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">Tailwind</Badge>
                    <Badge variant="secondary">React</Badge>
                  </div>
                </div>
                <div className="flex-1 bg-background/50 p-6 rounded-lg border border-border">
                  <p className="text-gray-400 italic">
                    "Сайт без изюминки — не сайт. Всегда стараюсь сделать так, чтобы человек улыбнулся." — corede
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>


        {/* Inspiration Section */}
        <section className="py-24 bg-background/5">
          <div className="container mx-auto px-4">
            <TextAnimate delay={0.3} className="text-3xl md:text-4xl font-bold md:text-center mb-12 text-white" animation="blurInUp" by="character" once>
              Мои маяки
            </TextAnimate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  quote: "Код — это не поэзия. Это когда ты не ешь, не спишь, а потом случайно всё починил, даже не поняв как.",
                  author: "corede",
                },
                {
                  quote: "FastAPI — это когда хочешь сделать сервер быстро, а в итоге целый вечер дебажишь, почему endpoint возвращает 500. Зато чувствуешь себя почти взрослым.",
                  author: "corede",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: 'backOut' }}
                >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Card className="bg-background/40 border border-border hover:border-white/30 transition-all duration-300 h-full">
                          <CardContent className="pt-6">
                            <p className="text-gray-400 italic mb-4">{item.quote}</p>
                            <p className="text-white font-semibold">— {item.author}</p>
                          </CardContent>
                        </Card>
                      </TooltipTrigger>
                      <TooltipContent>Мои мысли о коде и свободе</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 relative">
          <div className="container mx-auto px-4 text-center">
            <TextAnimate delay={0.3} className="text-3xl md:text-4xl font-bold text-center mb-12 text-white" animation="blurInUp" by="character" once>
              Давай творить!
            </TextAnimate>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-lg text-gray-400 max-w-3xl mx-auto mb-8"
            >
              Могу помочь с сайтом, ботом, автоматизацией — или просто поболтаем про код, игры, сервера и всё такое. Без напряга, просто напиши. Всегда рад прикольным проектам.
            </motion.p>
            <div className="flex justify-center gap-4">
              {[
                { href: "https://github.com/TheCoree", icon: <Github className="w-6 h-6" />, label: "GitHub" },
                { href: "mailto:coreespace@gmail.com", icon: <Mail className="w-6 h-6" />, label: "Почта" },
                { href: "https://coree.space", icon: <Globe className="w-6 h-6" />, label: "Сайт" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: 'backOut' }}
                >
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          className="rounded-xl bg-background/40 text-white hover:bg-white/20 hover:text-white font-semibold p-3"
                        >
                          <a href={item.href} target="_blank" rel="noopener noreferrer">
                            {item.icon}
                          </a>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{item.label}</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;