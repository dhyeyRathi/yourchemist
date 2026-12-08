import { type SchemaTypeDefinition } from 'sanity'
import { testimonials } from './schemas/testmonials'
import { metaObject } from './schemas/metadata'
import { product } from './schemas/product'
import { faqs } from './schemas/faq'
import { meta } from './schemas/metadata'
import { conditions } from './schemas/condtions'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [testimonials,
    metaObject,
    product,
    faqs,
    meta,
    conditions],
}
