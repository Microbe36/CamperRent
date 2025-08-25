"use client"

import { useState, useEffect } from "react";

export default function MainBlock() {
    const images = [
        '/img/mainBlock/1.jpg',
        '/img/mainBlock/2.jpg',
        '/img/mainBlock/3.jpg',
        '/img/mainBlock/4.jpg',
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [nextImageIndex, setNextImageIndex] = useState(1);
    const [fade, setFade] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(true); 
            
            setTimeout(() => {
                setCurrentImageIndex(nextImageIndex);
                setNextImageIndex((nextImageIndex + 1) % images.length);
                setFade(false); 
            }, 1000); // нада шобы совпадала с duration анимации
            
        }, 7000);

        return () => clearInterval(interval);
    }, [nextImageIndex, images.length]);

    return (
        <div className="relative min-h-screen bg-black">
            <div 
                className={`absolute inset-0 bg-center bg-cover bg-no-repeat transition-opacity duration-1000 ${fade ? 'opacity-0' : 'opacity-100'}`}
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${images[currentImageIndex]})` }}
            />
                        <div 
                className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-0"
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${images[nextImageIndex]})` }}
            />
            
            <div className="relative z-10 min-h-screen flex flex-col justify-center items-center gap-8 lg:gap-40 pt-40">
                <div className="text-white text-center flex flex-col gap-5 lg:gap-20 max-w-[750px]">
                    <div className="font-bold text-5xl lg:text-8xl">
                        Camper<span className="text-[var(--card)]">Rent</span>
                    </div>
                    <div className="font-medium text-4xl lg:text-6xl">
                        Аренда дома на колёсах в Красноярске
                    </div>
                </div>
                <div>
                    <button>
                        <img src="/img/mainBlock/ruka.svg" alt="" />
                    </button>
                </div>
            </div>
        </div>
    )
}