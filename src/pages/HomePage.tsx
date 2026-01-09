import { FeatureGrid } from "../components/home/FeatureGrid";
import { ProductGrid } from "../components/home/ProductGrid";
import { Brands } from "../components/home/Brands";
import { recentCelulares, popularCelulares } from '../data/initialData';
import { PreparedProducts } from '../helpers';
export const HomePage = () => {
    const preparedRecentProducts = PreparedProducts(recentCelulares);
    const preparedPopularProducts = PreparedProducts(popularCelulares);


    console.log(recentCelulares)

    return <div><FeatureGrid />
        <ProductGrid
            title="Nuevos productos"
            products={preparedRecentProducts}
        />
        <ProductGrid
            title="Productos destacados"
            products={preparedPopularProducts}
        />

        <Brands />
    </div>

};

//AQUI VAN LOS BANNERS