/**
 * Enum-like object representing supported cache operations.
 * - ADD: Add a new item to the cache.
 * - UPDATE: Update an existing item in the cache.
 * - REPLACE: Replace an item in the cache.
 */
export const operationOpt = {
  ADD: 'ADD',
  UPDATE: 'UPDATE',
  REPLACE: 'REPLACE',
} as const;
