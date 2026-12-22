import { HttpException } from '@nestjs/common';

export class EntityDeleteException extends HttpException {
  constructor(entityName: string,
              fieldName?: string,
              fieldVal?: string | number,
              reason?: string,
              id?: number,
              

  ) {
    if (id) {
      super(`${entityName} with id ${id} is already deleted`,404);
    }
    super(`${entityName} with ${fieldName} ${fieldVal} cannot be deleted. Reason: ${reason}`, 400);
  }
}