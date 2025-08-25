import ContactsList from "@/components/ui/contactsList/ContactsList";
import ContactForm from "@/components/ui/form/Form";



export default function Contacts() {

    return (
        <div id="contacts" className="py-10 sm:py-20">
            <div className="container flex lg:flex-row flex-col justify-between items-center gap-5">
                <div className="w-full md:w-[75%] lg:w-[55%]">
                    <div className="text-3xl sm:text-5xl mb-8">
                        Контакты
                    </div>
                    <div className="mb-3">
                        <ContactsList />
                    </div>
                    <div className="w-full h-[200px] sm:h-[350px]">
                        <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A9dbd28b22721a2248068061f537eb2d45720e4f0943e915a5cfd3a073aaeb853&amp;source=constructor" width="100%" height="100%"></iframe>
                    </div>
                </div>
                <div className="w-full md:w-[75%] lg:w-[40%]">
                    <ContactForm title="Оставить заявку" />
                </div>
            </div>
        </div>

    )
}