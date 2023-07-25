import z from "zod";

export const getSingleUserSchema = z.object({
  userId: z.string(),
});

export const signInWithEmailSchema = z.object({
  username: z.string().email(),
  password: z.string(),
});

export type SignInWithEmailInput = z.TypeOf<typeof signInWithEmailSchema>;
