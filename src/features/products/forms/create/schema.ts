import { z } from 'zod';

export const createProductSchema = z.object({
    title: z.string().min(1, "Title is required"),
    brand: z.string().min(1, "Brand is required"),
    price: z.number(),
    sku: z.string().min(1, "Sku is required"),
});

export type CreateProductFormValues = z.infer<typeof createProductSchema>;
