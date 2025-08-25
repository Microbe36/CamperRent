import { useState, useEffect } from "react";
import { Car } from "./cars.types";
import CarModal from "./CarModal"; // Импортируем новый компонент

type CartProps = {
    carId: number;
    carData: Car;
};

export default function Cart({ carId, carData }: CartProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const car = carData;
    const mainImage = car.images[0];

    // Эффект для блокировки скролла при открытом модальном окне
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Очистка эффекта при размонтировании компонента
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

    const displaySpecs = [
        { label: "Руль", key: "rudder" },
        { label: "Категория прав", key: "driversLicense" },
        { label: "Двигатель", key: "engine" },
        { label: "Коробка передач", key: "TransmissionBox" },
        { label: "Спальные места", key: "places" },
    ];

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleImageChange = (index: number) => {
        setCurrentImageIndex(index);
    };

    return (
        <>
            <div className="w-full sm:w-[300px] lg:w-[350px] px-4 py-6 bg-white shadow-2xl">
                <div className="h-[200px] mb-5 cursor-pointer" onClick={openModal}>
                    <img
                        className="w-full h-full object-cover"
                        src={mainImage}
                        alt={car.name}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <div className="text-2xl font-medium">{car.name}</div>
                    <div className="text-[18px] font-light">{car.model}</div>
                    <div className="text-[12px] text-[var(--foreground3)]">
                        Длина/Ширина/Высота, мм: {car.dimensions}
                    </div>
                </div>

                <div className="mt-3 flex flex-col gap-2">
                    {displaySpecs.map((spec) => (
                        <div key={spec.key} className="flex items-end justify-between">
                            <div>{spec.label}</div>
                            <div className="flex-grow border-b-2 border-[var(--card)] mb-[3px]"></div>
                            <div>{car.specifications[spec.key]}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-7 font-semibold">{car.price}</div>
                <div className="mt-3">
                    <button
                        onClick={openModal}
                        className="w-full bg-[var(--card)] hover:bg-[var(--cardHov)] text-white py-2.5 px-3 text-[18px] font-semibold transition m-0 cursor-pointer"
                    >
                        Подробнее
                    </button>
                </div>
            </div>

            {isModalOpen && (
                <CarModal
                    car={car}
                    currentImageIndex={currentImageIndex}
                    onClose={closeModal}
                    onImageChange={handleImageChange}
                />
            )}
        </>
    );
}