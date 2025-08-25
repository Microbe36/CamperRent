import Socials from "../social/Socials";

export default function ContactsList() {

    const contacts = [
        { label: "Адрес", value: "Красноярский край, г. Красноярск, ул. Линейная 112." },
        { label: "Почта", value: "campRent24@mail.ru" },
        { label: "Телефон", value: "+7 (999) 999-99-99" }
    ];

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-4">
                {
                    contacts.map((cont, index) => (
                        <div key={index}>
                            <span className="font-semibold">{cont.label}</span> {cont.value}
                        </div>
                    ))

                }
            </div>
            <div>
                <Socials />
            </div>
        </div>
    )
}