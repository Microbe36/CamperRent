"use client"

import { useEffect, useState } from "react";
import Socials from "@/components/ui/social/Socials";
import ContactForm from "@/components/ui/form/Form";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (isModalOpen || isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        
        return () => {
            document.body.style.overflow = '';
        };
    }, [isModalOpen, isMenuOpen]);

    const links = [
        { title: "Каталог", link: "#catalog" },
        { title: "О нас", link: "#about" },
        { title: "Контакты", link: "#contacts" },
    ];

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const handleCallOrder = (fromMobileMenu = false) => {
        if (fromMobileMenu) {
            setIsMenuOpen(false);
            setTimeout(() => setIsModalOpen(true), 300);
        } else {
            setIsModalOpen(true);
        }
    };

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(link);
        if (targetElement) {
            if (isMenuOpen) {
                setIsMenuOpen(false);
                setTimeout(() => {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }, 300); // Задержка для анимации закрытия меню
            } else {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    };

    return (
        <>
            <div className="py-2.5 bg-[#0000008c] fixed w-full z-40">
                <div className="container flex justify-between items-center">
                    <div>
                        <img src="/img/logo.svg" alt="" />
                    </div>

                    <div className="hidden lg:flex items-center gap-20">
                        <div className="flex gap-5 items-center">
                            {links.map((link, index) => (
                                <a 
                                    key={index} 
                                    className="text-white block hover:underline font-bold" 
                                    href={link.link}
                                    onClick={(e) => handleLinkClick(e, link.link)}
                                >
                                    {link.title}
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <div>
                                <Socials />
                            </div>
                            <div className="flex items-center gap-4">
                                <div>
                                    <a
                                        href="#"
                                        className="text-[var(--background)] hover:text-[var(--card)] font-medium"
                                    >
                                        +7 (999) 999-99-99
                                    </a>
                                </div>
                                <div>
                                    <button
                                        onClick={() => handleCallOrder()}
                                        className="text-[var(--card)] border border-solid border-[var(--card)] px-3 py-2 font-light cursor-pointer hover:text-white hover:bg-[var(--card)] duration-300"
                                    >
                                        ЗАКАЗАТЬ ЗВОНОК
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="block lg:hidden">
                        <button onClick={toggleMenu}>
                            <img src="/img/burger-menu.svg" alt="" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Мобильное меню */}
            <div className={`
                fixed top-0 right-0 w-full text-center h-full bg-[var(--foreground)] 
                shadow-lg z-50 transform transition-transform duration-300 ease-in-out
                ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <div className="p-6 h-full flex flex-col justify-between">
                    <div className="flex justify-end mb-8">
                        <button
                            onClick={toggleMenu}
                            className="text-white text-5xl"
                        >
                            ×
                        </button>
                    </div>

                    <div className="flex justify-center mb-10">
                        <img src="/img/logo.svg" alt="" />
                    </div>

                    <nav className="flex-1">
                        <ul className="space-y-6">
                            {links.map((link) => (
                                <li key={link.title}>
                                    <a
                                        href={link.link}
                                        className="text-white text-xl block hover:text-[var(--card)]"
                                        onClick={(e) => handleLinkClick(e, link.link)}
                                    >
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="mt-auto space-y-6">
                        <div>
                            <a
                                href="#"
                                className="text-[var(--background)] text-lg hover:text-[var(--card)] block"
                            >
                                +7 (999) 999-99-99
                            </a>
                        </div>

                        <div>
                            <button
                                onClick={() => handleCallOrder(true)}
                                className="text-[var(--card)] border border-solid border-[var(--card)] w-full py-3 font-light cursor-pointer hover:text-white hover:bg-[var(--card)] duration-300"
                            >
                                ЗАКАЗАТЬ ЗВОНОК
                            </button>
                        </div>

                        <div className="pt-4 flex justify-center">
                            <Socials />
                        </div>
                    </div>
                </div>
            </div>

            {/* Оверлей меню */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={toggleMenu}
                />
            )}

            {/* Модальное окно заказа звонка */}
            {isModalOpen && (
                <>
                    <div 
                        className="fixed inset-0 bg-black/50 z-50" 
                        onClick={() => setIsModalOpen(false)}
                    />
                    
                    <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-md mx-auto overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex justify-end">
                                    <button 
                                        onClick={() => setIsModalOpen(false)}
                                        className="text-gray-500 hover:text-gray-700 text-5xl cursor-pointer"
                                    >
                                        ×
                                    </button>
                                </div>
                                
                                <ContactForm title="Перезвоните мне"/>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}