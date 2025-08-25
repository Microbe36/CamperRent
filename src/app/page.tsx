import About from "@/components/layout/about/About";
import Catalog from "@/components/layout/catalog/Catalog";
import Contacts from "@/components/layout/contacts/Contacts";
import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import MainBlock from "@/components/layout/mainBlock/MainBlock";

export default function Home() {
    return (
        <div>
            <Header />
            <MainBlock />
            <Catalog />
            <About />
            <Contacts />
            <Footer />
        </div>
    );
}
