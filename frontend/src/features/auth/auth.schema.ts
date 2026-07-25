import { z } from 'zod'

export const loginSchema = z.object({
    username: z
    .string()
    .min(1, "Username is required")
    .min(3, "Username must be at least 3 characters long"),
    password: z
    .string()
    .min(1, "Password is required")
    .min(4, "Password must be at least 4 characters long"),
});

export type LoginFormValuesSchemaType = z.infer<typeof loginSchema>;