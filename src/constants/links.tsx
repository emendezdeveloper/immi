import { FaInstagram, FaSquareFacebook, FaTwitter } from "react-icons/fa6";
export const navbarLinks = [
    {
        id: 1,
        title: "Inicio",
        href: "/"
    },
    {
        id: 2,
        title: "Celulares",
        href: "/celulares"
    },
    {
        id: 3,
        title: "Sobre nosotros",
        href: "/nosotros"
    },
];

export const footerLinks = [

    {
        id: 1,
        title: "Facebook",
        href: "https://www.facebook.com",
        icon: <FaSquareFacebook />
    },
    {
        id: 2,
        title: "Twitter",
        href: "https://www.twitter.com",
        icon: <FaTwitter />
    },
    {
        id: 3,
        title: "Instagram",
        href: "https://www.instagram.com",
        icon: <FaInstagram />
    },
];