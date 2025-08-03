'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { AnimatedSpan, Terminal, TypingAnimation } from '@/components/magicui/terminal';
import { AnimatedBeamMultipleOutputDemo } from './beam';

export function WebStalker() {
	const [isVisible, setIsVisible] = useState(false);
	const terminalRef = useRef(null);

	// Debug: Log the ref to ensure it's a valid RefObject
	useEffect(() => {
		console.log('terminalRef:', terminalRef);
	}, []);

	useEffect(() => {
		if (!terminalRef.current) {
			console.warn('terminalRef.current is null, skipping IntersectionObserver');
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					console.log('Terminal is visible, starting animation');
					setIsVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.1 }
		);

		observer.observe(terminalRef.current);

		return () => {
			if (terminalRef.current) {
				observer.unobserve(terminalRef.current);
			}
		};
	}, []);

	return (
		<>
			<div className="flex flex-col overflow-hidden">
				<ContainerScroll
					titleComponent={
						<>
							<h1 className="text-md md:text-4xl font-semibold text-black dark:text-white">
								Разбери сайт по частям <br />
								<span className="font-display text-4xl md:text-[6rem] font-bold mt-1 leading-none">
									Web Stalker
								</span>
							</h1>
						</>
					}
				>
					<Image
						src="/web-stalker.png"
						alt="web-stalker"
						height={820}
						width={1500}
						className="mx-auto rounded-2xl object-cover h-full object-left-top"
						draggable={false}
					/>
				</ContainerScroll>
			</div>
			<section className="py-12 px-4 md:px-8 lg:px-16">
				<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
					<div className="space-y-6">
						<h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black dark:text-white">
							Анализируй структуру сайтов и технологии за ними
						</h1>
						<p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
							Web Stalker — это локальная программа, написанная на Python, которая позволяет определить, на чём сделан любой сайт. Она анализирует исходный код страницы и извлекает информацию о применяемых фреймворках, языках программирования, библиотеках и других технологиях.
							<br /><br />
							Программа предназначена для разработчиков и тех, кто хочет понять, как устроены чужие проекты изнутри. Web Stalker не использует облачные сервисы и не передаёт данные — всё происходит на вашей машине.
							<br /><br />
							Это удобный инструмент, чтобы быстро разобраться в технической стороне любого сайта, не загружая лишнего и не тратя время на ручной разбор кода.
						</p>
					</div>
					<div ref={terminalRef} className="w-full">
						<Terminal className="w-full max-w-2xl mx-auto rounded-lg shadow-lg">
							{isVisible && (
								<>
									<TypingAnimation>&gt; python3 web-stalker.py https://coree.space</TypingAnimation>
									<AnimatedSpan delay={3000} className="text-green-500">
										<span>[INFO] Starting scan for coree.space</span>
									</AnimatedSpan>
									<AnimatedSpan delay={4500} className="text-green-500">
										<span>[INFO] Fetching content from coree.space</span>
									</AnimatedSpan>
									<AnimatedSpan delay={5500} className="text-green-500">
										<span>[SUCCESS] Web Server: Nginx</span>
									</AnimatedSpan>
									<AnimatedSpan delay={6500} className="text-green-500">
										<span>[SUCCESS] Frontend Next.js</span>
									</AnimatedSpan>
									<AnimatedSpan delay={7500} className="text-green-500">
										<span>[SUCCESS] Frontend React</span>
									</AnimatedSpan>
									<AnimatedSpan delay={8500} className="text-blue-500">
										<span>ℹ Scan info:</span>
										<span className="pl-2">- Frontend: Next.js</span>
										<span className="pl-2">- Web Server: Nginx</span>
									</AnimatedSpan>
									<TypingAnimation delay={9500} className="text-muted-foreground">
										Success! Scan complete.
									</TypingAnimation>
								</>
							)}
						</Terminal>
					</div>
				</div>
				<div className='h-screen'>
					<AnimatedBeamMultipleOutputDemo />
				</div>
			</section>
		</>
	);
}