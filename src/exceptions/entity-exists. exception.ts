import { HttpException, HttpStatus} from '@nestjs/common';

export class EntityAlreadyExistsException extends HttpException {
  constructor(entityTitle: string, 
              fieldTitle: string, 
              fieldValue:string | number) {
      
    super(`${entityTitle} with ${fieldTitle} ${fieldValue} already exists`, HttpStatus.CONFLICT);
  }
}