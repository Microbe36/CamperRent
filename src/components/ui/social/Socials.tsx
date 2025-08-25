
export default function Socials() {

    const socials = [
        {
            title: "Telegram",
            image: "/img/socials/tg.svg",
            link: "#",
        },
        {
            title: "Vk",
            image: "/img/socials/vk.svg",
            link: "#",
        },
        {
            title: "Whatsapp",
            image: "/img/socials/wtsp.svg",
            link: "#",
        },
    ];

    return(
        <div className="flex gap-2 items-center">
            {
                socials.map((social, index) => (
                    <a 
                        key={index}
                        href={social.link}
                        className="transition-transform duration-300 hover:scale-110"
                    >
                        <img src={social.image} alt={social.title} />
                    </a>
                ))
            }
        </div>
    )
}