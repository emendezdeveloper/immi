import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/shared/Navbar";
import { Footer } from "../components/shared/Footer";
import { Banners } from "../components/home/Banner";
import { NewsLetter } from "../components/home/Newsletter";

export const RootLayout = () => {

    const { pathname } = useLocation();

    return (
        <div className="h-screen flex flex-col font-montserrat">
            <Navbar />
            {pathname === "/" && <Banners />}
            <main className="container my-8 flex-1">
                <Outlet />
            </main>

            {pathname === "/" && <NewsLetter />}

            <Footer />
        </div>)
};