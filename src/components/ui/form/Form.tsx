"use client"

import { useForm } from "react-hook-form";
import { useState } from "react";


type FormData = {
    name: string;
    phone: string;
    message?: string;
};

type Props = {
    title?: string;
}

export default function ContactForm({title}: Props) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        console.log(data); // Можно заменить на отправку на сервер
        setIsSubmitted(true);
        reset();
    };
    const validatePhone = (value: string) => {
        const regex = /^(\+7|8)[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
        return regex.test(value) || "Введите корректный номер (например: +7 999 123-45-67)";
    };

    return (
        <div className="w-full">
            {isSubmitted ? (
                <div className=" text-center py-4">
                    <div className="text-2xl font-semibold mb-2">
                        Ваша заявка отправлена!
                    </div>
                    <div className="text-[18px]">
                        Мы свяжемся с вами в течение 30 минут.
                    </div>
                </div>
            ) : (
                <div>
                    {
                        title && (
                            <div className="text-2xl text-center mb-4 sm:mb-6">
                            {title}
                        </div>
                        )
                    }
                    
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Поле "Имя" */}
                        <div>
                            <label className="">Имя*</label>
                            <input
                                {...register("name", { required: "Это поле обязательно" })}
                                className="w-full px-3 py-2 sm:px-5 sm:py-4 border outline-0"
                                placeholder="Иван Иванов"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Поле "Телефон" */}
                        <div>
                            <label className="">Телефон*</label>
                            <input
                                {...register("phone", {
                                    required: "Это поле обязательно",
                                    validate: validatePhone,
                                })}
                                className="w-full px-3 py-2 sm:px-5 sm:py-4 border outline-0"
                                placeholder="+7 999 123-45-67"
                            />
                            {errors.phone && (
                                <p className="text-red-500 text-sm">{errors.phone.message}</p>
                            )}
                        </div>

                        {/* Поле "Сообщение" (необязательное) */}
                        <div>
                            <label className="">Сообщение</label>
                            <textarea
                                {...register("message")}
                                className="w-full px-3 py-2 sm:px-5 sm:py-4 border min-h-[100px] max-h-[250px] outline-0"
                                placeholder="Ваш вопрос..."
                                rows={3}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-[var(--card)] hover:bg-[var(--cardHov)] text-white py-2 sm:py-3.5 px-3 sm:px-4 text-[18px] font-semibold transition mb-2 cursor-pointer"
                        >
                            Отправить
                        </button>
                        <div className="text-sm text-[var(--foreground3)]">
                            Нажимая кнопку “Отправить”, вы даёте согласие на обработку персональных данных.
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}