# {heading(Типы и конфигурации)[id=dbaas_manage_type]}

{var(system)} Databases — базы данных как сервис (Database as a service). Сервис позволяет развернуть в облаке решения на основе следующих типов:

* PostgreSQL.

{ifdef(pg)}
* Postgres Pro Standard.
* Postgres Pro Enterprise.
{/ifdef}

* MySQL.
* MongoDB.
* ClickHouse.
* Redis.

Базы данных доступны в Single, Master-Replica и кластерных конфигурациях.

<warn>

Доступность типа конфигурации зависит от типа выбранной СУБД.

</warn>

## {heading(Конфигурации баз данных)[id=db_configuration]}

Варианты конфигураций БД приведены в {linkto(#tab_db_config_types)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_db_config_types]} — Типы конфигураций)[align=right;position=above;id=tab_db_config_types;number={const(numb_tab_db_config_types)}]}
[cols="1,2,2", options="header"]
|===
|Конфигурация
|Описание
|Использование

|Single
|Конфигурация содержит единичный инстанс СУБД без реплики
|Используется для разработки и тестирования

|Master-Replica
|Конфигурация содержит два инстанса СУБД с репликацией в режиме Master-Replica (active-passive)
|Используется для ускорения запросов на чтение и запись

|Кластер
|Кластер БД с синхронной репликацией данных в режиме Master-Master
|Используется при наличии повышенных требований к надежности и отказоустойчивости системы
|===
{/caption}

## {heading(Конфигурации для типов баз данных)[id=db_types]}

Конфигурации для БД приведены в {linkto(#tab_db_types)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_db_types]} — Конфигурации для типов баз данных)[align=right;position=above;id=tab_db_types;number={const(numb_tab_db_types)}]}
[cols="2,1,1,1", options="header"]
|===
| Тип СУБД
| Single
| Master-Replica
| Кластер

| MySQL
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")

| PostgreSQL
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")

| MongoDB
| ![](../../assets/check.svg "inline")
| ![](../../assets/no.svg "inline")
| ![](../../assets/no.svg "inline")

| ClickHouse
| ![](../../assets/check.svg "inline")
| ![](../../assets/no.svg "inline")
| ![](../../assets/check.svg "inline")

| Redis
| ![](../../assets/check.svg "inline")
| ![](../../assets/no.svg "inline")
| ![](../../assets/no.svg "inline")

{ifdef(pg)}
|Postgres Pro Standard
| ![](../../assets/check.svg "inline")
| ![](../../assets/no.svg "inline")
| ![](../../assets/no.svg "inline")

| Postgres Pro Enterprise
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")
| ![](../../assets/check.svg "inline")
{/ifdef}

|===
{/caption}

## {heading(Типы инстансов БД)[id=db_types_inst]}

Тип ВМ (flavor) определяет количество ресурсов ВМ: количество CPU и объем RAM.

При установке {var(sys2)} для инстансов БД создаются типы ВМ Standard со следующими характеристиками:

* vCPU: от 2 до 16.
* RAM: от 2 ГБ до 64 ГБ.

<info>

Полный перечень доступных типов ВМ можно увидеть, развернув список **Тип виртуальной машины** при создании базы данных (подробнее — в разделе {linkto(../dbaas_manage/dbaas_create#dbaas_create)[text=%text]}).

</info>

<warn>

Возможно добавление новых пользовательских типов ВМ с произвольными конфигурациями. Чтобы создать другие типы ВМ, обратитесь к администратору {var(sys2)}.

</warn>

## {heading(Статус инстанса БД)[id=db_types_inst_status]}

Текущий статус инстанса БД отображается в Портале самообслуживания слева от названия инстанса:

* Зеленый кружок — инстанс запущен.
* Красный кружок — ошибка.
* Вращающаяся линия:

   * Зеленая — инстанс создается, запускается или инстансу назначается внешний IP-адрес.
   * Фиолетовая — инстанс масштабируется.
   * Красная — инстанс останавливается или удаляется.

