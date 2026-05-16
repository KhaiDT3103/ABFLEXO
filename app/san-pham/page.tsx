
import { getProducts } from "@/lib/Products/product.service";
export default async function ProductPage() {
    const products = await getProducts();

    return (
        <div>
            <h1>Sản phẩm</h1>

            {products.map((product: any) => (
                <div key={product.id}>
                    <h2>{product.name}</h2>
                </div>
            ))}
        </div>
    );
}