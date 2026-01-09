import type { Color, Product, VariantProduct } from "../interfaces";

//Funcion para formatear precios
export const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}

//Funcion para preparar los productos
export const PreparedProducts = (products: Product[]) => {
    return products.map(product => {
        const colors = product.variants.reduce((acc: Color[], variant: VariantProduct) => {
            const existingColor = acc.find(item => item.color === variant.color)
            if (existingColor) {
                existingColor.price = Math.min(existingColor.price, variant.price);
            } else {
                acc.push({ color: variant.color, price: variant.price, name: variant.color_name });
            }
            return acc;
        }, []);

        //Obtener el precio mas bajo de las variantes agrupadas
        const price = Math.min(...colors.map(item => item.price));

        return {
            ...product,
            price,
            colors: colors.map(({ name, color }) => ({ name, color })),
            variants: product.variants,
        }
    });
}