'use client'
import { useState, useEffect } from 'react';
import Hamburger from 'hamburger-react';
import { motion } from 'framer-motion';
import { NavigationMenuDemo, NavigationMenuDemoMobile } from '@/components/navigation-menu-demo';
import { ScrollProgress } from "@/components/magicui/scroll-progress";


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const menuItems = [
    { label: 'Главная', href: '/' },
    { label: 'Продукты', href: '/products' },
    { label: 'Обо мне', href: '/about' },
    { label: 'Ссылки', href: '/links' },
  ];

  // Обработчик Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    // Очистка при размонтировании компонента
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isMenuOpen]);


  return (
    <header className="h-[53px] bg-background fixed w-full flex z-40 items-center justify-between p-2 border-b border-white/[.145] xl:px-64">
      {/* Logo */}
      <div className='flex items-center gap-x-8'>
        <div className="text-2xl z-50 font-bold font-display pl-1">Corede</div>

        {/* {desktop} */}
        {/* <nav className="hidden md:flex space-x-6 text-sx mr-6 text-white/[.500]">
          {menuItems.map((item, index) => (
            <Link key={index} to={item.href} className="hover:text-white transition">
              {item.label}
            </Link>
          ))}
        </nav> */}
        <NavigationMenuDemo />
      </div>

      {/* Кнопка для открытия модального окна
      <button
        className="hidden md:flex px-4 py-2 rounded-full border border-white/[.145] hover:bg-white/[.145] transition items-center"
        onClick={() => setSearchOpen(true)}
      >
        <div className='mr-2'>
          <IoIosSearch size={20} />
        </div>
        Поиск
        <div className='rounded-sm border border-white/[.145] text-sm px-1 ml-2'>Ctrl K</div>
      </button> */}

      {/* Модальное окно поиска */}
      {/* <SearchModal isOpen={isSearchOpen} onClose={() => setSearchOpen(false)} /> */}

      {/* Hamburger Menu */}
      <div className="md:hidden relative z-50" onClick={() => setSearchOpen(false)}>
        <Hamburger
          rounded
          toggled={isMenuOpen}
          toggle={toggleMenu}
          size={20}
          duration={0.5}
        />
      </div>

      {/* Mobile Menu */}
      <motion.div
        style={{ height: 'calc(100vh - 53px)' }}
        initial={{ opacity: 0, y: -50 }} // Начальная прозрачность
        animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -50 }} // Плавное появление/исчезновение
        exit={{ opacity: 0 }} // Исчезновение
        transition={{
          duration: 0.3,
          ease: 'backOut',
        }}
        className={`overflow-scroll p-3 absolute top-full left-0 w-full bg-background flex flex-col items-start justify-start space-y-3 text-xl z-2 ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
      >
        {/* <button
          className="rounded-full justify-between border border-solid border-white/[.145] transition-colors flex items-center hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-full md:w-[158px]"
          onClick={() => setSearchOpen(true)}
        ><IoIosSearch size={20} className='start' />Поиск Инструментов</button>
        {menuItems.map((item, index) => (
          <Item key={index} href={item.href} onClick={closeMenu}>
            {item.label}
          </Item>
        ))} */}
        <NavigationMenuDemoMobile closeMenu={closeMenu} />
      </motion.div>
      <ScrollProgress />
    </header>
  );
}