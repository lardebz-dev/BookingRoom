import { HttpException } from '@nestjs/common';//кастомные обработчики ошибок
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