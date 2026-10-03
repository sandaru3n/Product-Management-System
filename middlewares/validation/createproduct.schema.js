import { z } from "zod"


const createProductSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(200, "Name too long"),

    brand: z
        .string()
        .trim()
        .min(1, "Brand is required")
        .max(150, "Brand name too long"),

    sku: z
        .string()
        .trim()
        .min(1, "SKU is required"),


    category: z
        .string()
        .trim()
        .min(1, "Category is required")
        .max(100, "Category too long")
        .optional(),

    stock: z
        .number()
        .int("Stock must be a whole number")
        .min(1, "Stock must be at least 1"),

    status: z
        .enum(["ACTIVE", "INACTIVE"], { message: "Invalid status" })
        .optional(),
})

export default createProductSchema
