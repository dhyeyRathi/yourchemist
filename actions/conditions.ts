"use server"
import { client } from "@/sanity/lib/client";
import { metaProps } from "./meta";


export interface conditionType extends metaProps {
    condition?: string;
    _id?: string;
    slug: string;
    nhs?: boolean;
    desc?: string;
    bannerImg?: string;

};

const CONDITION_QUERY = `*[_type == "conditions"] {
    _id,
    condition,
    "desc" : description,
    "slug": slug.current ,
    nhs,
    "bannerImg": bannerImg.asset->url,
    }`;

export async function getCondition() {
    const conditions = await client.fetch<conditionType[]>(CONDITION_QUERY);

    if (conditions.length === 0) {
        return []
    }

    return conditions
}

