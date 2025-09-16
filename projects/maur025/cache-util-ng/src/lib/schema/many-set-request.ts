import z, { any, object, string } from 'zod';

/**
 * Zod schema for requests involving multiple items identified by 'id'.
 * - id: Required, non-empty string identifier for the request.
 * - dataSet: Any type, represents the set of items to be processed.
 */
export const ManySetRequest = object({
  id: string().nonempty().nonoptional(),
  dataSet: any(),
});

/**
 * Type representing a request to process a set of items.
 * - id: Required identifier for the request.
 * - dataSet: Set of items of type T.
 */
export type ManySetRequest<T> = Omit<z.infer<typeof ManySetRequest>, 'dataset'> & {
  dataSet: Set<T>;
};
