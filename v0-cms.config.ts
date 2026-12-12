import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    rooms: defineCollection({
      label: 'Rooms & suites',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        category: z.enum(['double', 'four-bed']),
        description: fields.textarea(),
        image: fields.image(),
        occupancy: z.string(),
        bed: z.string(),
        size: z.string(),
        bathroom: z.string(),
        amenities: fields.tags(),
        policies: fields.textarea(),
        order: z.number(),
        sample: z.boolean(),
      }),
    }),
  },
})
