'use client';
import React from "react"
import Link from 'next/link'

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from '@/components/ui/button'

// Shared data for both components
const components = [
  {
    title: "Обо мне",
    href: "/about",
    description: "Немного обо мне — кто я, чем увлекаюсь и почему решил заняться программированием.",
  },
  {
    title: "Проекты",
    href: "/projects",
    description: "Мои пробные проекты: от простых сайтов до игр и ботов. Постоянно учусь и пробую что-то новое.",
  },
  {
    title: "Навыки",
    href: "/skills",
    description: "Что я умею: языки программирования, фреймворки и просто полезные штуки, которые использую.",
  },
  {
    title: "Блог",
    href: "/blog",
    description: "Мои заметки о коде, идеях, фейлах и победах. Иногда просто пишу, что на уме.",
  },
  {
    title: "Контакты",
    href: "/contact",
    description: "Если хочешь пообщаться или задать вопрос — пиши в Telegram или на почту!",
  },
  {
    title: "FAQ",
    href: "/faq",
    description: "Ответы на частые вопросы обо мне и моём сайте. Да, я сам всё делал :)",
  },
]

const gettingStartedItems = [
  {
    title: "С чего всё началось",
    href: "/docs",
    description: "Как я начал кодить, что изучаю и что мне больше всего нравится в этом деле.",
  },
  {
    title: "Мой сетап",
    href: "/docs/installation",
    description: "Чем я пользуюсь: редакторы, расширения, сайты и всякие полезные штуки.",
  },
  {
    title: "Оформление",
    href: "/docs/primitives/typography",
    description: "Как я оформляю проекты: шрифты, цвета, стиль. Не дизайнер, но стараюсь!",
  },
]


// Shared ListItem component for consistent styling
const ListItem = React.forwardRef((props, ref) => {
  const { className, title, children, href, ...rest } = props

  return (
    <li>
      <Link
        href={href}
        ref={ref}
        className={cn(
          "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
          className
        )}
        {...rest}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {children}
        </p>
      </Link>
    </li>
  )
})
ListItem.displayName = "ListItem"

// Desktop Navigation Menu
export function NavigationMenuDemo() {
  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Мой путь</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <Link
                    href="/"
                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                  >
                    <div className="mb-2 mt-4 text-lg font-medium font-display">
                      corede
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Я работаю с Linux, пишу на Python и FastAPI, а на фронтенде использую React и Next.js.
                    </p>

                  </Link>
                </NavigationMenuLink>
              </li>
              {gettingStartedItems.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  href={item.href}
                >
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Покажи, что есть</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href="/projects/web-stalker" className="flex items-center gap-2">Web Stalker</Link>
        </NavigationMenuLink>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function NavigationMenuDemoMobile({ closeMenu }) {
  return (
    <>
      <Accordion type="single" collapsible className="w-full md:hidden" defaultValue="getting-started">
        <AccordionItem value="getting-started">
          <AccordionTrigger>Мой путь</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex flex-col rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
            >
              <div className="mb-2 text-lg font-medium font-display">corede</div>
              <p className="text-sm leading-tight text-muted-foreground">
                Узнайте обо мне больше
              </p>
            </Link>
            <ul className="grid gap-3">
              {gettingStartedItems.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="components">
          <AccordionTrigger>Покажи, что есть</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <ul className="grid gap-3">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                  onClick={closeMenu}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Button variant="ghost" asChild><Link href='/projects/web-stalker'>Web Stalker</Link></Button>
    </>
  );
}

