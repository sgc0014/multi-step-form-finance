import z from "zod";



export const ServiceSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.any(),
  iconUrl: z.string().optional(),
});

export const CreateServiceSchema = z.object({
  title: z.string(),
  content: z.any(),
  iconUrl: z.string().optional(),
});

export const EditServiceSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.any(),
  iconUrl: z.string().optional(),
});

export type ServiceSchema = z.TypeOf<typeof ServiceSchema>;
export type CreateServiceInput = z.TypeOf<typeof CreateServiceSchema>;
export type EditServiceInput = z.TypeOf<typeof EditServiceSchema>;

export const FilterServiceSchema = z.object({
  filter: z.string(),
});

export type FilterServiceInput = z.TypeOf<typeof FilterServiceSchema>;

export const getSingleServiceSchema = z.object({
  postId: z.number(),
});
