import AbstractCache from './abstract-cache';
import { ManySetRequest } from './schema/many-set-request';
import { operationOpt } from './schema/operation';

export default abstract class AbstractSetCache<E> extends AbstractCache<Set<E>> {
  /**
   * Retrieves an entity set by its ID from the cache.
   *
   * @param {string} id - The ID of the entity set to retrieve.
   * @returns {Set<E> | undefined} The entity set if found, otherwise `undefined`.
   */
  public override getById(id: string): Set<E> | undefined {
    if (!this.hasId(id)) {
      console.warn(`${this.getResource()} with id ${id} not found in cache.`);
    }

    const dataSet: Set<E> | undefined = this.getMap().get(id);

    return dataSet ? new Set(dataSet) : dataSet;
  }

  /**
   * Adds a new entity set to the cache by its ID.
   *
   * @param {string} id - The ID of the entity set to add.
   * @param {Set<E>} dataSet - The entity set data to add.
   */
  public addById(id: string, dataSet: Set<E>): void {
    if (this.hasId(id)) {
      console.warn(`${this.getResource()} with id ${id} already exists in cache, skipping...`);

      return;
    }

    this.getMap().set(id, new Set(dataSet));
  }

  /**
   * Adds multiple entity set to the cache.
   *
   * @param {{id:string, dataSet:Set<E>}} addManyReqList - The list of objects with sets to add.
   */
  public addMany(addManyReqList: ManySetRequest<E>[]): void {
    this.processMany(operationOpt.ADD, addManyReqList);
  }

  public updateById(id: string, dataSet: Set<E>): void {
    const currentSet: Set<E> | undefined = this.getById(id);

    if (!currentSet) {
      console.warn(`(updateById) can't be update a set that does not exist.`);

      return;
    }

    this.getMap().set(id, new Set([...currentSet, ...dataSet]));
  }

  public updateMany(updateManyReqList: ManySetRequest<E>[]): void {
    this.processMany(operationOpt.UPDATE, updateManyReqList);
  }

  /**
   * Replaces an existing entity set in the cache by its ID.
   *
   * @param {string} id - The ID of the entity set to replace.
   * @param {Set<E>} dataSet - The new entity set data to store.
   */
  public replaceById(id: string, dataSet: Set<E>): void {
    if (!this.hasId(id)) {
      console.warn(`(replaceById) can't be replace a set that does not exist.`);

      return;
    }

    this.getMap().set(id, new Set(dataSet));
  }

  /**
   * Replaces multiple entity sets in the cache.
   *
   * @param {ManySetRequest<E>[]} replaceManyReqList - The list of requests with sets to replace.
   */
  public replaceMany(replaceManyReqList: ManySetRequest<E>[]): void {
    this.processMany(operationOpt.REPLACE, replaceManyReqList);
  }

  /**
   * Processes multiple cache operations (add, update, replace) for entity sets.
   *
   * @param {string} operation - The operation to perform (ADD, UPDATE, REPLACE).
   * @param {ManySetRequest<E>[]} manyRequestList - The list of requests to process.
   */
  private processMany(operation: string, manyRequestList: ManySetRequest<E>[]): void {
    if (!manyRequestList.length) {
      return;
    }

    for (const { id, dataSet } of manyRequestList) {
      if (!id || !(dataSet instanceof Set)) {
        continue;
      }

      switch (operation) {
        case operationOpt.ADD: {
          this.addById(id, dataSet);
          break;
        }
        case operationOpt.UPDATE: {
          this.updateById(id, dataSet);
          break;
        }
        case operationOpt.REPLACE: {
          this.replaceById(id, dataSet);
          break;
        }
        default: {
          console.warn(`[SYSTEM] (processMany) Operation unknown`);
        }
      }
    }
  }
}
