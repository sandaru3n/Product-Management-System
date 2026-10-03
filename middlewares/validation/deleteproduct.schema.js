import { z } from "zod"

const deleteProductSchema = z.object({
    id: z
        .string()
        .regex(/^[1-9]\d*$/, "invalid product id type"),
})

export default deleteProductSchema
