"use server";
import { client } from "@/sanity/lib/client";
import { defineQuery } from "next-sanity";


export interface ProductType {
    _id?: string;
    id: string;
    name: string;
    description: string;
    image: string;
    price: number;
    oldPrice?: number;
    discount?: string;
    unit?: string;
    rating: number;
    reviews: number;
    size?: string;
    prescriptionsOnly?: boolean;
    pricePerUnit: string;
};

const PRODUCT_QUERY = defineQuery(`*[_type == "product"] |  order(_createdAt) {
    "id":  _id,
    name,
    description,
    "image": image.asset->url,
    price,
    oldPrice,
    unit,
    discount,
    prescriptionsOnly,
    rating,
    reviews,
    size,
    pricePerUnit,
}`);

export async function getProducts() {
    const products = await client.fetch<ProductType[]>(PRODUCT_QUERY);

    if (!products || products.length === 0) {
        return [];
    }

    return products;
}