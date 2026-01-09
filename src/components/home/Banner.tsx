import { Link } from "react-router-dom";

export const Banners = () => {
    return (<div className="relative bg-gray-900 text-white min-h-[500px] lg:min-h-[600px]">
        {/* Imagen de fondo */}
        <div
            className="absolute inset-0 bg-cover bg-center opacity-80 h-full"
            style={{ backgroundImage: "url('/img/img-banner2.jpg')" }}
        ></div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50">

        </div>
        {/* Contenido del banner */}
        <div className="relative z-10 flex flex-col items-center justify-center py-20 px-4 text-center lg:py-40 lg:px-8">
            <h1 className="text-4xl font-bold mb-4 lg:text-6xl">
                Los mejores productos de Immi
            </h1>
            <p className="text-lg mb-8 lg:text-2xl">
                Calidad y estilo en cada detalle
            </p>

            <Link to="/celulares" className="bg-gray-900 hover:bg-gray-950 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300 ease-in-out">
                Ver productos
            </Link>
        </div>
    </div>
    )
};