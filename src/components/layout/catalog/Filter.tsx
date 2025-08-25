"use client"

import { useState } from 'react';
import { FilterType, FilterKeys, Car } from './cars.types';

interface FilterProps {
    cars: Car[];
    onFilter: (filteredCars: Car[]) => void;
}

export default function Filter({ cars, onFilter }: FilterProps) {
    const [isOpen, setIsOpen] = useState({
        types: false,
        capacity: false,
        transmission: false,
        steering: false
    });

    const [selectedFilters, setSelectedFilters] = useState<FilterType>({
        types: [],
        capacity: [],
        transmission: [],
        steering: []
    });

    const toggleDropdown = (filterName: FilterKeys) => {
        setIsOpen(prev => ({ ...prev, [filterName]: !prev[filterName] }));
    };

    const handleFilterChange = (filterName: FilterKeys, value: string) => {
        setSelectedFilters(prev => {
            const currentFilters = [...prev[filterName]];
            const index = currentFilters.indexOf(value);

            if (index === -1) {
                currentFilters.push(value);
            } else {
                currentFilters.splice(index, 1);
            }

            return { ...prev, [filterName]: currentFilters };
        });
    };

    const applyFilters = () => {
        const filtered = cars.filter(car => {
            if (selectedFilters.types.length > 0 && !selectedFilters.types.includes(car.type)) {
                return false;
            }

            if (selectedFilters.capacity.length > 0 && !selectedFilters.capacity.includes(car.specifications.places)) {
                return false;
            }

            if (selectedFilters.transmission.length > 0 &&
                !selectedFilters.transmission.includes(car.specifications.TransmissionBox)) {
                return false;
            }

            if (selectedFilters.steering.length > 0 &&
                !selectedFilters.steering.includes(car.specifications.rudder)) {
                return false;
            }

            return true;
        });

        onFilter(filtered);
    };

    const resetFilters = () => {
        setSelectedFilters({
            types: [],
            capacity: [],
            transmission: [],
            steering: []
        });
        onFilter(cars);
    };

    const renderFilterOption = (filterName: FilterKeys, value: string, label: string) => {
        const isChecked = selectedFilters[filterName].includes(value);

        return (
            <div key={value} className="flex items-center gap-2 py-1 ">
                <div
                    className="relative w-5 h-5"
                    onClick={() => handleFilterChange(filterName, value)}
                >
                    {/* Неактивная радио-кнопка */}
                    <img
                        src="/img/radio.svg"
                        alt=""
                        className={`absolute inset-0 w-full h-full ${isChecked ? 'opacity-0' : 'opacity-100'}`}
                    />

                    {/* Активная радио-кнопка */}
                    <img
                        src="/img/radioActive.svg"
                        alt=""
                        className={`absolute inset-0 w-full h-full ${isChecked ? 'opacity-100' : 'opacity-0'}`}
                    />
                </div>
                <span>{label}</span>
            </div>
        );
    };

    return (
        <div className="w-full sm:w-[240px]">
            <div className="text-2xl font-medium mb-5">Параметры</div>

            {/* Фильтр по типам */}
            <div className="w-full mb-4">
                <div
                    className="flex justify-between items-center border-b border-[#A96D24] pb-2 cursor-pointer"
                    onClick={() => toggleDropdown('types')}
                >
                    <div className="text-[16px]">Типы</div>
                    <div>
                        <img src="/img/strelka.svg" alt="" className={`transition-transform ${isOpen.types ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {isOpen.types && (
                    <div className="mt-2 pl-2">
                        {renderFilterOption('types', 'Камперван', 'Камперваны')}
                        {renderFilterOption('types', 'Интегрированный', 'Интегрированные автодома')}
                        {renderFilterOption('types', 'Полуинтегрированный', 'Полуинтегрированные автодома')}
                    </div>
                )}
            </div>

            {/* Фильтр по вместимости */}
            <div className="w-full mb-4">
                <div
                    className="flex justify-between items-center border-b border-[#A96D24] pb-2 cursor-pointer"
                    onClick={() => toggleDropdown('capacity')}
                >
                    <div className="text-[16px]">Вместимость</div>
                    <div>
                        <img src="/img/strelka.svg" alt="" className={`transition-transform ${isOpen.capacity ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {isOpen.capacity && (
                    <div className="mt-2 pl-2">
                        {renderFilterOption('capacity', '2', '2')}
                        {renderFilterOption('capacity', '4', '4')}
                        {renderFilterOption('capacity', '6', '6')}
                    </div>
                )}
            </div>

            {/* Фильтр по коробке передач */}
            <div className="w-full mb-4">
                <div
                    className="flex justify-between items-center border-b border-[#A96D24] pb-2 cursor-pointer"
                    onClick={() => toggleDropdown('transmission')}
                >
                    <div className="text-[16px]">Коробка передач</div>
                    <div>
                        <img src="/img/strelka.svg" alt="" className={`transition-transform ${isOpen.transmission ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {isOpen.transmission && (
                    <div className="mt-2 pl-2">
                        {renderFilterOption('transmission', 'МКПП', 'МКПП')}
                        {renderFilterOption('transmission', 'АКПП', 'АКПП')}
                    </div>
                )}
            </div>

            {/* Фильтр по положению руля */}
            <div className="w-full mb-6">
                <div
                    className="flex justify-between items-center border-b border-[#A96D24] pb-2 cursor-pointer"
                    onClick={() => toggleDropdown('steering')}
                >
                    <div className="text-[16px]">Положение руля</div>
                    <div>
                        <img src="/img/strelka.svg" alt="" className={`transition-transform ${isOpen.steering ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {isOpen.steering && (
                    <div className="mt-2 pl-2">
                        {renderFilterOption('steering', 'Правый', 'Правый')}
                        {renderFilterOption('steering', 'Левый', 'Левый')}
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-2 mt-4">
                <button
                    className="w-full text-[16px] font-semibold py-2.5 px-4 bg-[var(--card)] hover:bg-[var(--cardHov)] text-white cursor-pointer duration-300"
                    onClick={applyFilters}
                >
                    Применить
                </button>
                <button
                    className="w-full text-[16px] font-semibold py-2.5 px-4 bg-[var(--card)] hover:bg-[var(--cardHov)] text-white cursor-pointer duration-300"
                    onClick={resetFilters}
                >
                    Сбросить
                </button>
            </div>
        </div>
    );
}