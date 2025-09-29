# {heading(Подготовка к работе)[id=prerequisites]}

<!--- #todo на раздел **Подключение к OpenStack CLI** есть ссылка в ПМИ, РР и РА Private Cloud. -->

<!--- #todo на раздел **Точка доступа сервиса (Endpoints)** есть ссылка в РА Private Cloud. -->

{ifdef(cer)}
Запуск {var(sys_go)} осуществляет Администратор {var(sys2_go)}.
{/ifdef}

{ifndef(box, pg)}
## {heading(Способы управления)[id=management_methods]}
{/ifndef}

{ifdef(box, pg)}
## {heading(Вход в Портал самообслуживания)[id=prerequisites_vkc_ui]}

<!--- #todo на раздел ссылаются в Руководстве пользователя Dev Platform -->
{/ifdef}

{ifndef(box, pg)}
### {heading(Портал самообслуживания)[id=prerequisites_vkc_ui]}
{/ifndef}

Чтобы получить доступ к Порталу самообслуживания, необходимо пройти двухфакторную аутентификацию. {ifdef(box, pg)}На {var(sys6)}{/ifdef}{ifndef(box, pg)}В {var(sys6_go)}{/ifndef} для двухфакторной аутентификации используется пароль учетной записи и код, приходящий по электронной почте.

Чтобы использовать Портал самообслуживания:

1. С помощью любого поддерживаемого веб-браузера откройте страницу с адресом:

   ```console
   vkc.<ДОМЕННОЕ_ИМЯ>
   ```
   
    Здесь `<ДОМЕННОЕ_ИМЯ>` — это доменное имя вашей компании, где развернута {ifdef(box, pg)}{var(sys1)}{/ifdef}{ifndef(box, pg)}{var(sys1_go)}{/ifndef}.

1. Введите логин и пароль своей учетной записи.

   <warn>

   Для получения учетных данных обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.

   </warn>

{ifndef(box, pg)}
1. Нажмите кнопку **Войти**. На электронную почту, которая используется в качестве логина, придет письмо с кодом.
1. Введите код из письма и нажмите кнопку **Войти**.
{/ifndef}

{ifdef(box, pg)}
1. Нажмите кнопку **Войти**.

   Если при развертывании {var(sys2)} была включена двухфакторная аутентификация, на электронную почту, которая используется в качестве логина, придет письмо с кодом. Введите код из письма и нажмите кнопку **Войти**.

   <info>

   Двухфакторная аутентификация может быть включена или отключена администратором при развертывании {var(sys2)}.

   </info>

1. В шапке Портала самообслуживания выберите проект для дальнейшей работы (подробнее — в разделе {linkto(../projects_roles_users#project_selection)[text=%text]}).
{/ifdef}

При работе с Порталом самообслуживания:

{ifdef(box, pg)}
* По умолчанию ограничений на количество одновременных сеансов доступа нет. Установить ограничение в один активный сеанс доступа для каждой учетной записи может только администратор.
{/ifdef}

{ifndef(box, pg)}
* Для каждой учетной записи единовременно может быть запущен только один сеанс доступа.
{/ifndef}

* После 1 часа бездействия сеанс доступа будет завершен. Пройдите аутентификацию заново.
* Учетная запись может быть заблокирована, если {ifdef(box, pg)}{var(sys1)}{/ifdef}{ifndef(box, pg)}{var(sys1_go)}{/ifndef} не использовалась более 45 дней.

   {ifdef(box, pg)}
   <warn>

   Администратор {var(sys2)} может изменить период неактивности пользователя, заданный по умолчанию.

   </warn>
   {/ifdef}

   При входе в Портал самообслуживания с помощью заблокированной учетной записи на экране появится ошибка входа «403».

   Блокировка учетной записи владельца проекта не ограничивает работу других пользователей в проекте. Для разблокировки учетной записи обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.

{ifdef(box, pg)}
## {heading(Подключение к OpenStack CLI)[id=prerequisites_openstack_cli]}

<!--- #todo на раздел есть ссылка в ПМИ, РР и РА Private Cloud. -->
{/ifdef}

{ifndef(box, pg)}
### {heading(OpenStack CLI)[id=prerequisites_openstack_cli]}
{/ifndef}

Для пользователей {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef} с любой ролью интерфейс OpenStack CLI позволяет выполнять множество операций по управлению ресурсами в рамках их проекта.

Для доступа к OpenStack CLI пользователю {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef} потребуются следующие инструменты и файлы:

{ifndef(cer)}
* Программное обеспечение (ПО), обеспечивающее доступ к OpenStack CLI (подробнее — в разделе {linkto(#prerequisites_openstack_cli_software)[text=%text]}).
* Конфигурационный файл с параметрами подключения к проекту (подробнее — в разделе {linkto(#prerequisites_openstack_cli_config)[text=%text]}).
{/ifndef}

{ifdef(cer)}
* Программное обеспечение (ПО), обеспечивающее доступ к OpenStack CLI.
* Конфигурационный файл с параметрами подключения к проекту.
{/ifdef}

{ifdef(box, pg)}
### {heading(Процесс подключения)[id=prerequisites_connect]}
{/ifdef}

{ifndef(box, pg)}
#### {heading(Процесс подключения)[id=prerequisites_connect]}
{/ifndef}

{ifdef(box, pg)}
Чтобы подключиться к среде с установленным {linkto(#prerequisites_openstack_cli_software)[text=ПО для доступа к OpenStack CLI]}:
{/ifdef}

{ifndef(box, pg)}
Чтобы подключиться к среде с установленным ПО для доступа к OpenStack CLI:
{/ifndef}

{ifdef(box, pg)}
1. Установите OpenStack CLI:

   ```console
   $ pip install python-openstackclient
   ```
   
{/ifdef}

{ifndef(box, pg)}

1. Установите OpenStack CLI:

   ```console
   $ dnf install python3-openstackclient
   ```

{/ifndef}

{ifdef(box, pg)}
1. Установите службу Manila:

   ```console
   $ pip install python-manilaclient
   ```

1. Установите службу Trove:
   
   ```console
   $ pip install python-troveclient
   ```

1. Выполните загрузку параметров подключения из {linkto(#prerequisites_openstack_cli_config)[text=конфигурационного файла]}:
{/ifdef}

{ifdef(cer)}
1. Выполните загрузку параметров подключения из конфигурационного файла:
{/ifdef}

   ```console
   $ source ~/<USER_PROJECT>-openrc.sh
   ```

   Здесь `~/<USER_PROJECT>-openrc.sh` — путь к конфигурационному файлу для подключения к соответствующему проекту.

1. При необходимости введите токен API.

   {caption(Пример запроса токена API)[align=left;position=above]}
   ```console
   Please enter your API token for project 5e5653f0e0024f9a9da58aa7573997be
   ```
   {/caption}
   
1. Проверьте подключение OpenStack CLI:
   
   ```console
   $ openstack flavor list
   ```
   
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +-----+-----------+-------+------+-----------+-------+-----------+
   | ID  |   Name    |  RAM  | Disk | Ephemeral | VCPUs | Is_Public |
   +-----+-----------+-------+------+-----------+-------+-----------+
   |  1  | m1.tiny   | 512   |    1 |         0 |     1 | True      |
   +-----+-----------+-------+------+-----------+-------+-----------+
   ```
   {/caption}

   В случае получения ошибки, обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.

{ifndef(cer)}

### {heading(ПО для подключения к OpenStack CLI)[id=prerequisites_openstack_cli_software]}

<!--- //Версии пакетов, используемые в продукте, по информации от Дмития Краснова на 15.12.2023. -->

Для подключения рекомендуется использование пакета `python3-openstackclient-5.6.0`.

Пакеты для запуска:

* `python3-keystoneclient-3.10.0`.
* `python3-novaclient-7.1.2`.
* `python3-cinderclient-1.11.1`.
* `python3-glanceclient-2.6.0`.
* `python3-neutronclient-6.1.1`.
* `python3-octaviaclient-1.8.2`.

### {heading(Конфигурационный файл для подключения)[id=prerequisites_openstack_cli_config]}

Конфигурационный файл содержит необходимые параметры для подключения к проекту и выполнения запросов.

Чтобы получить конфигурационный файл в Портале самообслуживания:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **Доступ по API** и нажмите кнопку **Скачать openrc версии 3**.
1. Сохраните файл на локальном диске. Скачанный файл является конфигурационным файлом для подключения к OpenStack CLI.

{caption(Пример содержания конфигурационного файла)[align=left;position=above]}
```yaml
#!/usr/bin/env bash

export OS_AUTH_URL="https://URL.ru:5000/v3/"
export OS_AUTH_TYPE="v3token"
export OS_PROJECT_ID="7a1dd7b9be3246a4b113e349b288a210"
export OS_REGION_NAME="RegionOne"
unset OS_PROJECT_NAME
unset OS_PROJECT_DOMAIN_ID

# unset v2.0 items in case set
unset OS_TENANT_ID
unset OS_TENANT_NAME

echo "Please enter your API token for project $OS_PROJECT_ID"
read -sr OS_TOKEN_INPUT
export OS_TOKEN=$OS_TOKEN_INPUT

export OS_INTERFACE=public
export OS_IDENTITY_API_VERSION=3
```
{/caption}

{/ifndef}

{ifdef(box, pg)}
## {heading(Использование REST API для управления {var(sys5)})[id=prerequisites_rest_api]}
{/ifdef}

{ifndef(box, pg)}
### {heading(Использование REST API для управления {var(sys5_go)})[id=prerequisites_rest_api]}
{/ifndef}

Некоторые операции {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef}
{ifndef(cer)}
(например, удаление вычислительного узла из `nova-placement-api`)
{/ifndef}
выполняются только с помощью REST API.

HTTP/HTTPS запросы к REST API по умолчанию будут работать с деплой-ноды и/или управляющего узла. Для того чтобы они работали из других подсетей необходимо открыть доступ из них (Firewall и маршрутизация).

<!--- //#todo уточнить, где и что требуется настроить, чтобы выполнять запросы из любого места -->

{ifdef(box, pg)}
### {heading(Получение токена авторизации)[id=prerequisites_rest_api_get_token]}
{/ifdef}
{ifndef(box, pg)}
#### {heading(Получение токена авторизации)[id=prerequisites_rest_api_get_token]}
{/ifndef}

Перед выполнением запроса к REST API {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef} требуется получение токена аутентификации.

<warn>

Все выпущенные токены сохраняют свою валидность до истечения времени их жизни.

</warn>

Получить токен аутентификации можно в
Портале самообслуживания:

1. Выполните вход в Портал самообслуживания с учетными данными Пользователя {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.
1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **Доступ по API**.
1. Скопируйте значение параметра **Токен для доступа к API**.

<warn>

Время жизни токена аутентификации отображается при наведении на значение параметра **Токен для доступа к API**.

</warn>

{ifdef(box, pg)}
{caption(OpenStack CLI)[align=left;position=above]}
```console
TOKEN=$(openstack token issue -c id -f value)
```
{/caption}
{/ifdef}

{caption(Пример использования токена авторизации в запросах)[align=left;position=above]}
```console
# curl -X POST -H "X-Auth-Token: <ТОКЕН>" <ТЕКСТ_ЗАПРОСА>
```
{/caption}

{ifdef(box, pg)}
### {heading(Перевыпуск токена авторизации)[id=prerequisites_rest_api_reissue_token]}
{/ifdef}
{ifndef(box, pg)}
#### {heading(Перевыпуск токена авторизации)[id=prerequisites_rest_api_reissue_token]}
{/ifndef}

После завершения времени действия перевыпустить токен авторизации можно в Портале самообслуживания:

1. Выполните вход в Портал самообслуживания с учетными данными Пользователя {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.
1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **Доступ по API**.
1. В нижней части экрана нажмите кнопку **Перевыпустить**.

{ifdef(box, pg)}

### {heading(Точка доступа сервиса (Endpoints))[id=prerequisites_terraform]}

<!--- #todo на раздел есть ссылка в РА Private Cloud. -->

Чтобы получить точки доступа к API, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

#### {heading(Портал самообслуживания)[id=prerequisites_terraform_ui]}

1. Выполните вход в Портал самообслуживания с учетными данными Пользователя {var(sys2)}.
1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **API Endpoints**.
1. Скопируйте значение параметра **Точка доступа сервиса**.

#### {heading(OpenStack CLI)[id=prerequisites_terraform_cli]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(#prerequisites_openstack_cli)[text=%text]}).
1. Выполните команду:

```console
$ openstack catalog list
```

{/ifdef}

## {heading(Установка Terraform c помощью конфигурационного файла)[id=prerequisites_terraform]}

1. Установите Terraform c официального [зеркала](https://hashicorp-releases.mcs.mail.ru/terraform).
1. Выполните подготовительные операции (подробнее — в разделе {linkto(#prerequisites_openstack_cli)[text=%text]}).
1. Перейдите в Портал самообслуживания.
1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **Terraform**.
1. Скачайте основной файл конфигурации Terraform и файл конфигурации зеркала Terraform, нажав одноименные кнопки.

   Будут скачаны файлы с именами `vkcs_provider.tf` и `terraform.rc`.
1. Выполните с файлами следующие действия:

   Для Windows — введите `%APPDATA%` в адресную строку проводника Windows и скопируйте в открывшуюся директорию `terraform.rc`.

   Для других ОС — переименуйте файл конфигурации зеркала Terraform из `terraform.rc` в `.terraformrc` и скопируйте его в корень домашней директории пользователя.
1. Скопируйте файл `vkcs_provider.tf` в рабочую директорию, из которой планируете работать с проектом.

Под каждый проект рекомендуется создавать отдельную рабочую директорию.

<warn>

Конфигурационные файлы можно создавать и редактировать самостоятельно. Например, для добавления дополнительного Terraform-провайдера.

</warn>

### {heading(Инициализация Terraform)[id=prerequisites_terraform_initialisation]}

В директории, из которой планируете работать с проектом, выполните команду `terraform init`.

Будут созданы дополнительные файлы, необходимые для работы Terraform.

### {heading(Создание ресурсов с помощью Terraform)[id=prerequisites_terraform_create_resource]}

1. Создайте манифест ресурсов в рабочей директории, например конфигурацию для создания виртуальной машины.

   <warn>

   Манифесты для создания ресурсов доступны в дистрибутиве {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}. Обратитесь к администратору.

   </warn>
   
1. Выполните команду `terraform apply`.
1. При запросе подтверждения введите `yes`.

Дождитесь завершения операции.

Созданные ресурсы появятся в Портале самообслуживания.