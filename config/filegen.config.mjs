import { tableOfContents as toc1 } from './user-guide-box.toc.js'; // Импорт содержания, который прописан в файле user-guide-box.toc.js.
import { tableOfContents as toc2 } from './user-guide-go.toc.js'; // Импорт содержания, который прописан в файле user-guide-go.toc.js.
import { tableOfContents as toc3 } from './user-guide-cer.toc.js'; // Импорт содержания, который прописан в файле user-guide-cer.toc.js.
import { tableOfContents as toc4 } from './user-guide-pg.toc.js'; // Импорт содержания, который прописан в файле user-guide-pg.toc.js, содержащий Postgres Pro.

export const config = {
    docsRelativePath: null,
    resultRelativePath: '/d11n-data/result',
    documents: [
        { // Первый документ для коробки
            buildPoints: ['box'], // Для каких окружений собрать документ
            description: 'Руководство пользователя', // Заголовок документа, нужен только для вывода в консоли при сборке (поле Description)
            key: 'user-guide-box', // Ключ сборки, необходим для сборки документа в docker
            htmlTemplate: null, // Какой шаблон для html использовать, необязательное поле
            fodtTemplate: 'fodt-template', // Какой fodt-шаблон использовать для сборки PDF/DOCX
            fodtParams: {
                system: 'Private Cloud',
                doctitle: 'Руководство пользователя', // Название документа. Используется для формирования имения файла и выводится на титульной странице
                revnumber1: 'Версия 4.2', // Переменная, отвечающая за версию документа. Выводится на титульной странице
                revdate1: process.env?.date1 ?? ' от 12.09.2019', // Автоподстановка даты сборки документа. По умолчанию берется текущая системная дата. Если невозможно подхватить системную, подставляется 12.09.2019
            },
            tableOfContents: toc1, // Подстановка содержания из файла user-guide-box.toc.js
        },
        { // Второй документ для ГО
            buildPoints: ['go'],
            description: 'Руководство пользователя для ГО',
            key: 'user-guide-go',
            htmlTemplate: null,
            fodtTemplate: 'fodt-template',
            fodtParams: {
                system: 'Private Cloud от VK',
                doctitle: 'Руководство пользователя',
                revnumber1: 'Версия 4.1',
                revdate1: process.env?.date1 ?? ' от 12.09.2019',
            },
            tableOfContents: toc2, // Подстановка содержания из файла user-guide-go.toc.js
        },
        { // Третий документ для сертификации
            buildPoints: ['cer'],
            description: 'Руководство пользователя для сертификации',
            key: 'user-guide-cer',
            htmlTemplate: null,
            fodtTemplate: 'fodt-template',
            fodtParams: {
                system: 'Private Cloud от VK',
                doctitle: 'Руководство пользователя',
                revnumber1: 'RU.19678294.00006-02 РП 01',
                revdate1: ' ',
            },
            tableOfContents: toc3, // Подстановка содержания из файла user-guide-cer.toc.js
        },
        { // Четвертый документ, содержит описание Postgres Pro
            buildPoints: ['pg'],
            description: 'Руководство пользователя',
            key: 'user-guide-pg',
            htmlTemplate: null,
            fodtTemplate: 'fodt-template',
            fodtParams: {
                system: 'Private Cloud ',
                doctitle: 'Руководство пользователя',
                revnumber1: 'Версия 4.2',
                revdate1: process.env?.date1 ?? ' от 12.09.2019',
            },
            tableOfContents: toc4, // Подстановка содержания из файла user-guide-cer.pg.js
        }
    ]
};