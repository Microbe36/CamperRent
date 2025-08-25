export type CarSpecification = {
    rudder: string;
    driversLicense: string;
    engine: string;
    TransmissionBox: string;
    places: string;
    fuelTank: string;         // Топливный бак
    bigBed: string;           // Большая кровать
    regularBed: string;       // Обычная кровать
    refrigerator: string;     // Холодильник
    freezer: string;          // Морозильная камера
    waterSupply: string;      // Запас воды
    airConditioning: string;  // Кондиционер
    diningGroup: string;      // Столовая группа
    [key: string]: string | undefined;
};

export type Car = {
    description: string;
    id: number;
    name: string;
    model: string;
    price: string;
    images: string[];
    dimensions: string;
    type: string;
    specifications: CarSpecification;
};

export type FilterType = {
    types: string[];
    capacity: string[];
    transmission: string[];
    steering: string[];
};

export type FilterKeys = keyof FilterType;