import { z } from "zod"


const updateProductSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, "Name is required")
            .max(200, "Name too long")
            .optional(),

        brand: z
            .string()
            .trim()
            .min(1, "Brand is required")
            .max(150, "Brand name too long")
            .optional(),

        sku: z
            .string()
            .trim()
            .min(1, "SKU is required")
            .optional(),

        category: z
            .string()
            .trim()
            .min(1, "Category is required")
            .max(100, "Category too long")
            .optional(),

        stock: z
            .number()
            .int("Stock must be a whole number")
            .min(1, "Stock must be at least 1")
            .optional(),

        status: z
            .enum(["ACTIVE", "INACTIVE"], { message: "Invalid status" })
            .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required",
    })

export const updateProductIdSchema = z.object({
    id: z
        .string()
        .regex(/^[1-9]\d*$/, "invalid product id type"),
})

export default updateProductSchema
