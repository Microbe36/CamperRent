"use client"

import { useState, useEffect, useRef } from 'react';
import Cart from "./Cart";
import Filter from "./Filter";
import cars from "../../../../public/catalog.json";
import { Car } from './cars.types';

export default function Catalog() {
    const [filteredCars, setFilteredCars] = useState<Car[]>(cars);
    const [visibleCars, setVisibleCars] = useState<number>(6);
    const [showAll, setShowAll] = useState<boolean>(false);

    const catalogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setVisibleCars(6);
        setShowAll(false);
    }, [filteredCars]);

    const showMoreCars = () => {
        const newVisibleCount = visibleCars + 6;
        setVisibleCars(newVisibleCount);
        if (newVisibleCount >= filteredCars.length) {
            setShowAll(true);
        }
    };

    const hideExtraCars = () => {
        setVisibleCars(6);
        setShowAll(false);
        catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div id='catalog' className="py-10 sm:py-24" ref={catalogRef}>
            <div className="container">
                <div className="text-3xl sm:text-6xl mb-12">
                    Каталог автодомов в аренду
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start gap-10">
                    <div className='w-full sm:w-auto'>
                        <Filter cars={cars} onFilter={setFilteredCars} />
                    </div>
                    <div className="w-full">
                        {filteredCars.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filteredCars.slice(0, visibleCars).map((car) => (
                                        <Cart 
                                            key={car.id} 
                                            carId={car.id}
                                            carData={car}
                                        />
                                    ))}
                                </div>

                                <div className="mt-8 text-center">
                                    {!showAll && visibleCars < filteredCars.length && (
                                        <button 
                                            onClick={showMoreCars}
                                            className="bg-[var(--card)] hover:bg-[var(--cardHov)] text-white font-semibold py-3 px-6 rounded transition-colors duration-300 mr-2 cursor-pointer"
                                        >
                                            Показать ещё
                                        </button>
                                    )}
                                    
                                    {showAll && (
                                        <button 
                                            onClick={hideExtraCars}
                                            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded transition-colors duration-300 cursor-pointer"
                                        >
                                            Скрыть
                                        </button>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="">
                                <div className="text-2xl text-gray-500 mb-4">Ничего не найдено</div>
                                <p className="text-gray-400  max-w-md">
                                    Попробуйте изменить параметры фильтрации или сбросить фильтры
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}