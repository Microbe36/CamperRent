import { useState } from "react";
import { Car } from "./cars.types";
import ContactForm from "@/components/ui/form/Form";

type CarModalProps = {
    car: Car;
    currentImageIndex: number;
    onClose: () => void;
    onImageChange: (index: number) => void;
};

type TabType = "description" | "specs" | "booking";

const specLabels: Record<string, string> = {
    rudder: "Руль",
    driversLicense: "Категория прав",
    engine: "Двигатель",
    TransmissionBox: "Коробка передач",
    places: "Спальные места",
    fuelTank: "Топливный бак",
    bigBed: "Большая кровать",
    regularBed: "Обычная кровать",
    refrigerator: "Холодильник",
    freezer: "Морозильная камера",
    waterSupply: "Запас воды",
    airConditioning: "Кондиционер",
    diningGroup: "Столовая группа"
};

export default function CarModal({
    car,
    currentImageIndex,
    onClose,
    onImageChange,
}: CarModalProps) {
    const [currentTab, setCurrentTab] = useState<TabType>("description");
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [galleryIndex, setGalleryIndex] = useState(currentImageIndex);

    const openGallery = (index: number) => {
        setGalleryIndex(index);
        setIsGalleryOpen(true);
    };

    const closeGallery = () => setIsGalleryOpen(false);

    const navigateGallery = (direction: "prev" | "next") => {
        setGalleryIndex(prev => {
            if (direction === "prev") {
                return prev === 0 ? car.images.length - 1 : prev - 1;
            } else {
                return prev === car.images.length - 1 ? 0 : prev + 1;
            }
        });
    };

    const renderContent = () => {
        switch (currentTab) {
            case "description":
                return (
                    <div className="h-full flex flex-col justify-between">
                        <div>{car.description}</div>
                        <PriceBlock />
                    </div>
                );
            case "specs":
                return (
                    <div className="h-full flex flex-col justify-between">
                        <div className="h-[250px] overflow-y-auto">
                            <div className="flex flex-col gap-2">
                                {Object.entries(car.specifications).map(([key, value]) => (
                                    <div key={key} className="flex justify-between">
                                        <span className="text-gray-600">{specLabels[key] || key}:</span>
                                        <span>{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <PriceBlock />
                    </div>
                );
            case "booking":
                return <ContactForm />;
            default:
                return null;
        }
    };

    const PriceBlock = () => (
        <div>
            <div className="font-semibold">{car.price}</div>
            <div className="w-full">
                <button
                    onClick={() => setCurrentTab("booking")}
                    className="w-full bg-[var(--card)] hover:bg-[var(--cardHov)] text-white py-2.5 px-3 text-[18px] font-semibold transition m-0 cursor-pointer"
                >
                    Забронировать
                </button>
            </div>
        </div>
    );

    const getTitle = () => {
        switch (currentTab) {
            case "description": return "Описание";
            case "specs": return "Характеристики";
            case "booking": return "Бронирование";
            default: return "";
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

            <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
                <div className="bg-[var(--background)] rounded-lg w-[98%] lg:w-[90%] mx-auto overflow-hidden shadow-xl max-h-[96vh] overflow-y-auto">
                    <div className="p-6 h-full">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-2.5 flex-wrap items-end">
                                <div className="text-2xl font-bold">{car.name}</div>
                                <div className="text-lg text-gray-600">{car.model}</div>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-gray-500 hover:text-gray-700 text-3xl cursor-pointer"
                            >
                                ×
                            </button>
                        </div>

                        <div className="bg-white flex items-center flex-wrap gap-5 py-2 px-4 mb-5">
                            <button
                                onClick={() => setCurrentTab("description")}
                                className={`text-[18px] cursor-pointer ${currentTab === "description"
                                    ? "text-[var(--card)] font-semibold"
                                    : "text-gray-500"
                                    }`}
                            >
                                Описание
                            </button>
                            <button
                                onClick={() => setCurrentTab("specs")}
                                className={`text-[18px] cursor-pointer ${currentTab === "specs"
                                    ? "text-[var(--card)] font-semibold"
                                    : "text-gray-500"
                                    }`}
                            >
                                Характеристики
                            </button>
                            <button
                                onClick={() => setCurrentTab("booking")}
                                className={`text-[18px] cursor-pointer ${currentTab === "booking"
                                    ? "text-[var(--card)] font-semibold"
                                    : "text-gray-500"
                                    }`}
                            >
                                Забронировать
                            </button>
                        </div>

                        <div>
                            <div className="text-2xl font-semibold mb-5 lg:text-start text-center">
                                {getTitle()}
                            </div>
                            <div className="flex lg:flex-row flex-col justify-center lg:justify-between gap-5 items-center lg:h-[430px]">
                                <div className="w-full lg:w-[49%] h-full">
                                    {renderContent()}
                                </div>

                                <div className="w-full lg:w-[49%] h-full flex flex-col gap-4">
                                    <div
                                        className="h-[300px] w-full bg-gray-100 overflow-hidden cursor-pointer"
                                        onClick={() => openGallery(currentImageIndex)}
                                    >
                                        <img
                                            src={car.images[currentImageIndex]}
                                            alt={`${car.name} ${currentImageIndex + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex gap-2 overflow-x-auto py-2">
                                        {car.images.map((img, index) => (
                                            <div
                                                key={index}
                                                className={`flex-shrink-0 w-20 h-20 cursor-pointer overflow-hidden border-2 ${currentImageIndex === index
                                                    ? "border-[var(--card)]"
                                                    : "border-transparent"
                                                    }`}
                                                onClick={() => onImageChange(index)}
                                            >
                                                <img
                                                    src={img}
                                                    alt={`${car.name} thumbnail ${index + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Полноэкранная галерея */}
            {isGalleryOpen && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
                    <button
                        onClick={closeGallery}
                        className="absolute top-4 right-4 text-white text-4xl cursor-pointer z-50"
                    >
                        ×
                    </button>

                    <button
                        onClick={() => navigateGallery("prev")}
                        className="absolute left-4 md:left-10 text-white text-4xl cursor-pointer z-50"
                    >
                        ‹
                    </button>

                    <div className="relative w-full h-full flex items-center justify-center">
                        <img
                            src={car.images[galleryIndex]}
                            alt={`${car.name} ${galleryIndex + 1}`}
                            className="max-w-[90%] max-h-[90%] object-contain"
                        />
                    </div>

                    <button
                        onClick={() => navigateGallery("next")}
                        className="absolute right-4 md:right-10 text-white text-4xl cursor-pointer z-50"
                    >
                        ›
                    </button>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                        <div className="flex gap-2 overflow-x-auto px-4 py-2">
                            {car.images.map((img, index) => (
                                <div
                                    key={index}
                                    className={`flex-shrink-0 w-12 h-12 cursor-pointer overflow-hidden border-2 ${galleryIndex === index
                                        ? "border-white"
                                        : "border-transparent"
                                        }`}
                                    onClick={() => setGalleryIndex(index)}
                                >
                                    <img
                                        src={img}
                                        alt={`${car.name} thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}