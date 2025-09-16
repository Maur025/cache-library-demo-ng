import z, { object, string } from 'zod';

/**
 * Base schema for entities with a unique identifier.
 * Uses Zod to validate that the 'id' field is a non-empty, required string.
 */
export const BaseData = object({
  id: string().nonempty().nonoptional(),
});

/**
 * TypeScript type inferred from the BaseData schema.
 * Represents objects that must have a required, non-empty 'id' field.
 */
export type BaseData = z.infer<typeof BaseData>;
