import { HttpException } from '@nestjs/common';//кастомные обработчики ошибок
export class EntitiesNotFoundException extends HttpException {
  constructor(
    entityTitle: string,
    id?: number) {
      if (id){
        super(`${entityTitle} with id ${id} not found`,404);
      } else {
        super(`There is no a single ${entityTitle} in the db`,404);
      }
    }
  }
export class EntityNotFoundException extends HttpException {
  constructor(
    entityTitle: string,
    fieldName: string,
    fieldValue: string | number)
{
         super(`${entityTitle} with ${fieldName} ${fieldValue} is not found`, 404);
         //super(message, 404) 
}
}