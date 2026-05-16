import { apiFetch } from "../apiFetch/api";

export async function getProducts() {
    return apiFetch("/api/products");
}

export async function getProductBySlug(slug: string) {
    return apiFetch(`/api/products/${slug}`);
}