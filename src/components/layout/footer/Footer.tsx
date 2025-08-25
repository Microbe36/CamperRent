import ContactsList from "@/components/ui/contactsList/ContactsList"


export default function Footer() {

    const docs = [
        {
            title: "Чек лист",
            icon: "/img/footer/docs.svg",
            doc: "/docs/document.docx",
        },
        {
            title: "Договор аренды",
            icon: "/img/footer/docs.svg",
            doc: "/docs/document.docx",
        },
        {
            title: "Акт возврата",
            icon: "/img/footer/docs.svg",
            doc: "/docs/document.docx",
        },
    ]

    return (
        <div className="bg-[var(--foreground2)] text-white">
            <div className="container py-16 flex flex-col sm:flex-row justify-center sm:justify-between items-start sm:items-center gap-5">
                <div>
                    <img src="/img/logo.svg" alt="" />
                </div>
                <div>
                    <ContactsList />
                </div>
                <div>
                    <div className="font-semibold text-[18px] mb-6">
                        Документы
                    </div>
                    <div className="text-[var(--card)] flex flex-col gap-2.5">
                        {
                            docs.map((doc, index) => (
                                <a
                                    key={index}
                                    className="hover:underline flex gap-2 items-center w-fit"
                                    href={doc.doc}
                                    download
                                >
                                    <img src={doc.icon} alt={doc.title} />
                                    <span>{doc.title}</span>
                                </a>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="py-9 border-t border-white text-center">
                © {new Date().getFullYear()} CamperRent
            </div>
        </div>
    )
}