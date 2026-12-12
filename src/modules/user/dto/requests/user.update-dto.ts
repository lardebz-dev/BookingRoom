// 1. Модуль User (Пользователь)
// id -субд
// name - клиент
// email -клиент
// password - клиент
// phone -клиент
// room -приложение
// active -приложение/автоматически
import { IsEmail, Length, Matches, NotContains,ValidateIf } from 'class-validator';
export class UserUpdateDto {
    ///name//////
    @ValidateIf((_dto, value) => value !== undefined)
    @Length(2, 30) ///Длина name от 2 до 20 символов
    @Matches(/^\p{L}+(?:[ '-]\p{L}+)*$/u, {
        message:
            'Name should contain only capital and small letters, spaces, dashes and apostrophes',
    })
    name?: string;
    /////////email/////////////////////
    @ValidateIf((_dto, value) => value !== undefined)
    @IsEmail()
    email?: string;
    /////////password////////////////////////////////////
    @ValidateIf((_dto, value) => value !== undefined)
    @Length(8, 20)
    @NotContains(' ', {
        message: 'Password should not contain spaces',
    })
    @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
        message:
            'Password should contain at least one digit, one capital letter and one small letter',
    })
    password?: string;
    //////////phone//////////////////////////////////////
    @ValidateIf((_dto, value) => value !== undefined)
    @Length(3, 16)
    @Matches(/^\+?[0-9]+$/, {
    message: 'Phone must contain only digits and may start with a plus sign',
    })
    phone?: string;
}

// Когда пользователь вводит новый пароль, он сначала попадает в данные формы на экране. 
// Объект User на сервере изменится после того, как пользователь нажмёт «Сохранить».
// 1. Пользователь входит в приложение. Приложение получает сессию или токен. 
// По нему сервер при следующих запросах определяет, что это пользователь с id = 15.
// 2. Пользователь открывает форму и вводит новый пароль. Пока введённое значение хранится в форме.
// 3. Пользователь нажимает «Сохранить». Приложение отправляет значение из формы отдельным запросом,
//  например PATCH /users/me/password. me означает «текущий пользователь». Сервер сам определяет его id.
// 4. Сервис загружает из базы пользователя №15, вычисляет хеш нового пароля, 
// заменяет прежний хеш и сохраняет запись. Имя, email и телефон остаются прежними.
// То есть объект формы содержит то, что пользователь ввёл, а User в сервисе содержит данные записи,
//  которую нужно изменить. DTO описывает, какие данные из формы сервер принимает в этом запросе.
// @ValidateIf((_dto, value) => value !== undefined) @ValidateIf означает «проверяй это поле, 
// если условие вернуло true».
// В стрелочную функцию class-validator передаёт два аргумента:
// - _dto — весь объект UserUpdateDto. Подчёркивание показывает, 
// что в этой функции мы его не используем.
// - value — значение поля под декоратором. Здесь это email. 
// Над phone тот же код получил бы значение phone.
// Выражение value !== undefined возвращает true, когда значение задано. Вот как это работает для email:
// Клиент отправил	Что произойдёт
// { "phone": "+436641234567" }	email отсутствует. Условие вернёт false, проверка @IsEmail() 
// пропускается.
// { "email": "john@example.com" }	Условие вернёт true, @IsEmail() пропустит адрес.
// { "email": null }	null отличается от undefined, поэтому @IsEmail() запустится и отклонит значение.


// В твоём UserUpdateDto это позволяет клиенту прислать только те поля, 
// которые он хочет изменить, и проверить каждое из них.