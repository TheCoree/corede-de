"use client"
import Header from "@/components/header"
import { TextAnimate } from "@/components/magicui/text-animate"
import { AuroraBackground } from "@/components/ui/aurora-background"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, Github, Twitter, Instagram, Mail, Globe, Send } from "lucide-react"
import Link from "next/link"
import React from "react"

export default function WhoAmIPage() {
  const socialLinks = [
    {
      name: "Telegram",
      url: "https://t.me/coredeee",
      icon: Send,
    },
    {
      name: "GitHub",
      url: "https://github.com/TheCoree",
      icon: Github,
    },
    {
      name: "Twitter",
      url: "https://twitter.com/corede_dev",
      icon: Twitter,
    },
    {
      name: "Email",
      url: "mailto:coree.space@gmail.com",
      icon: Mail,
    },
    {
      name: "Website",
      url: "https://coree.space",
      icon: Globe,
    },
  ]

  return (
    <>
      <Header />
      <div className="h-[53px]"></div>
        <AuroraBackground showRadialGradient className="min-h-screen flex items-center justify-center p-6">
          <div className="w-full max-w-md mx-auto space-y-6 z-10">
            {/* Main Card */}
            <Card className="border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
              <CardContent className="p-8 text-center space-y-6">
                {/* Avatar */}
                <div className="flex justify-center">
                  <Avatar className="w-20 h-20 border border-gray-200 dark:border-neutral-700">
                    <AvatarImage src="/placeholder.svg?height=80&width=80" alt="corede" />
                    <AvatarFallback className="text-lg font-medium bg-gray-100 dark:bg-neutral-800 text-gray-900 dark:text-neutral-100">
                      CR
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <TextAnimate delay={0.3} animation="blurInUp" by="character" className="text-2xl font-semibold font-display text-gray-900 dark:text-neutral-100">corede</TextAnimate>
                  <TextAnimate delay={0.5} animation="blurInUp" by="character" className="text-lg font-display text-gray-600 dark:text-neutral-400">Кто я такой?</TextAnimate>
                </div>

                {/* Description */}
                <div className="pt-2">
                  <p className="text-sm text-gray-600 dark:text-neutral-400 leading-relaxed">
                    Разработчик, который создает современные веб-приложения. Люблю чистый код и минималистичный дизайн.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Social Links Block */}
            <Card className="border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-0 flex flex-col gap-0">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                const isLast = index === socialLinks.length - 1

                return (
                  <React.Fragment key={social.name}>
                    <Link href={social.url} target="_blank" rel="noopener noreferrer" className="block">
                      <Button
                        variant="ghost"
                        className="w-full h-14 justify-between px-32 rounded-md hover:bg-gray-50 dark:hover:bg-neutral-900 transition-colors"
                      >
                        <div className="flex items-center space-x-3 pl-1">
                          <Icon className="w-5 h-5 text-gray-600 dark:text-neutral-400" />
                          <span className="text-gray-900 dark:text-neutral-100 font-medium">{social.name}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 dark:text-neutral-500" />
                      </Button>
                    </Link>
                    {!isLast && (
                      <div className="mx-auto w-[calc(100%-4rem)] h-px bg-gray-200 dark:bg-neutral-800 my-0"></div>
                    )}
                  </React.Fragment>
                )
              })}
            </Card>

            {/* Footer */}
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-neutral-500">Связывайтесь через любую платформу выше</p>
            </div>
          </div>
        </AuroraBackground>
    </>
  )
}
