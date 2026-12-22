import { IsEmail, Length, Matches, NotContains } from 'class-validator';

// 1. Модуль User (Пользователь)
// id -субд
// name - клиент
// email -клиент
// password - клиент
// phone -клиент
// room -приложение
// active -приложение/автоматически

export class UserSaveDto {
    ///name//////
    @Length(2, 30) ///Длина name от 2 до 20 символов
    @Matches(/^\p{L}+(?:[ '-]\p{L}+)*$/u, {
        message:
            'Name should contain only capital and small letters, spaces, dashes and apostrophes',
    })
    name: string;
    /////////email/////////////////////
    @IsEmail()
    email: string;
    /////////password////////////////////////////////////
    @Length(8, 20)
    @NotContains(' ', {
        message: 'Password should not contain spaces',
    })
    @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
        message:
            'Password should contain at least one digit, one capital letter and one small letter',
    })
    password: string;
    //////////phone//////////////////////////////////////
    @Length(3, 16)
    @Matches(/^\+[0-9]+$/, {
    message: 'Phone must contain only digits and may start with a plus sign',
    })
    phone: string;
    
}
// - / открывает регулярное выражение, а ^ обозначает начало строки.
// - \+ означает «символ +». Обратный слеш говорит, что здесь плюс нужно понимать буквально.
// - ? означает, что предыдущий символ может встретиться один раз или отсутствовать. Поэтому подходят и +43664, и 0664.
// - [0-9]+ означает «одна или больше цифр». Здесь плюс без обратного слеша задаёт количество повторений.
// - $ обозначает конец строки.
// \p{L}+ означает одну или несколько букв любого алфавита, 
// а [ '-] — один разделитель: пробел, апостроф или дефис

// {
//     "name":"Igor Chesnov",
//     "email":"casper@gmail.com",
//     "password":"Ch123456789",
//     "phone":"+491786035096"
// }