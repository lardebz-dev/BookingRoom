import { HttpException } from '@nestjs/common';

export class EntityDeleteException extends HttpException {
  constructor(entityName: string,
              fieldName: string,
              fieldVal: string | number,
              reason: string

  ) {
    super(`${entityName} with ${fieldName} ${fieldVal} cannot be deleted. Reason: ${reason}`, 400);
  }
}