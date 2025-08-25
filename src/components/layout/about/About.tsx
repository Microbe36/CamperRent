export default function About() {
    return (
        <div id="about" className="bg-center bg-cover bg-no-repeat py-14 lg:py-36"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('/img/about/1.jpg')`
            }}
        >
            <div className="container">
                <div className="text-white w-full lg:max-w-[70%]">
                    <div className="font-semibold text-3xl lg:text-5xl mb-8">
                        О нас
                    </div>
                    <div className="lg:text-[20px] sm:text-[18px] text-[16px] font-normal">
                        CamperRent – это современный сервис аренды домов на колёсах для тех, кто ценит свободу передвижения и комфорт в путешествиях. Наша компания предлагает полностью укомплектованные автодома последних моделей, оборудованные всем необходимым для жизни в дороге: от удобных спальных мест до компактных кухонь и душевых кабин.
                        <br /><br />
                        Мы тщательно подбираем и обслуживаем каждый автомобиль в нашем парке, чтобы гарантировать клиентам безопасность и безотказную работу техники. Наши кемперы идеально подходят как для коротких выездов на природу, так и для длительных путешествий по стране.
                    </div>
                </div>
            </div>
        </div>
    )
}