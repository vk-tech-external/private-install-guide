# {heading(Расширения БД)[id=dbaas_extensions]}

Расширения позволяют управлять дополнительными функциями БД без необходимости вносить дополнительные изменения в конфигурацию инстанса.

В данном разделе приведено описание для расширений:

* {linkto(#dbaas_extension_prometheus_exporters)[text=%text]}.
* {linkto(#dbaas_extension_postgres_extensions)[text=%text]}.
* {linkto(#dbaas_extension_pg_stat_statements)[text=%text]}.
* {linkto(#dbaas_extension_zabbix_agent)[text=%text]}.
* {linkto(#dbaas_extension_pg_hint_plan)[text=%text]}.
* {linkto(#dbaas_extension_timescaledb)[text=%text]}.
* {linkto(#dbaas_extension_pg_stat_kcache)[text=%text]}.
* {linkto(#dbaas_extension_postgis)[text=%text]}.

<!--- //источник для некоторых расширений https://mcs.mail.ru/docs/ru/dbs/dbaas/db-extensions -->

## {heading(Установка и настройка расширения)[id=extensions_install_edit]}

Чтобы установить расширение для развернутого инстанса БД:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Базы данных** → **Инстансы баз данных**.
1. Нажмите на имя инстанса БД.
1. Перейдите на вкладку **Расширения**.
1. Нажмите кнопку **Добавить**.
1. Выберите расширение из списка **Доступные расширения**.
1. При необходимости добавьте параметры, нажав кнопку **Добавить параметр** и указав название и значение параметра.
1. Нажмите кнопку **Добавить**.

Установленное расширение появится в общем списке на вкладке **Расширения** карточки инстанса БД. Статус расширения отображается слева от его названия.

<err>

Установленные расширения невозможно удалить.

</err>

К настройке расширения относится редактирование его параметров.

<warn>

Некоторые параметры могут быть недоступны для редактирования.

</warn>

Чтобы изменить параметры расширения:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Базы данных** → **Инстансы баз данных**.
1. Нажмите на имя инстанса БД.
1. Перейдите на вкладку **Расширения**.
1. Справа от названия расширения нажмите на значок карандаша.
1. Установите новые значения для параметров расширения.
1. Нажмите кнопку **Сохранить**. Дождитесь окончания выполнения операции.

## {heading(Prometheus Exporters)[id=dbaas_extension_prometheus_exporters]}

<!--- // node_exporter, postgres_exporter, mysqld_exporter, redis_exporter -->

Prometheus — центральный сервер, предназначенный для сбора и хранения данных. Данные постоянно изменяются во времени, например уровень заполненности диска, трафик через сетевой интерфейс, время отклика сайта. Элементы данных называются метриками.

Сервер Prometheus с заданной периодичностью считывает метрики и помещает полученные данные в базу данных Time Series DB. Time Series DB — это разновидность баз данных, предназначенная для хранения временных рядов (значений с привязкой ко времени).

Prometheus предоставляет интерфейс для выполнения запросов и визуализации полученных данных. Язык запросов Prometheus называется PromQL. Prometheus работает по модели `Pull`: он сам опрашивает эндпоинты с целью получения данных.

Exporters — процессы, обеспечивающие сбор и передачу метрик серверу Prometheus. После запуска exporter начинает сбор соответствующих метрик и ожидает запросов от сервера Prometheus по заданному порту (параметр `listen_port` при установке). Данные передаются в формате HTTP. Далее перечислены поддерживаемые на {var(sys3)} exporters.

<warn>

После установки расширения через Портал самообслуживания его повторная ручная установка не требуется.

</warn>

### {heading(Prometheus для серверных метрик)[id=prometheus_for_metrics]}

<!--- //node_exporter -->

Название модуля в Портале самообслуживания: `node_exporter`.

Существует разная поддержка для сборщиков в каждой операционной системе. Полный список всех сборщиков приведен в [официальной документации](https://github.com/prometheus/node_exporter#collectors).

Пример настройки мониторинга на основе Prometheus+Grafana+Node_exporter приведен в [официальной документации](https://mcs.mail.ru/docs/ru/additionals/cases/cases-monitoring/case-node-exporter) VK Cloud.

### {heading(PostgreSQL Server Exporter)[id=postgresql_server_exporter]}

<!--- // postgres_exporter -->

Название модуля в Портале самообслуживания: `postgres_exporter`.

PostgreSQL Server Exporter — утилита сбора метрик с экземпляров кластера СУБД PostgreSQL в формате, доступном Prometheus (подробнее — в [официальной документации](https://github.com/prometheus-community/postgres_exporter) на GitHub).

Пример настройки мониторинга на основе Prometheus+Grafana+PostgreSQL Exporter приведен в [официальной документации](https://mcs.mail.ru/docs/ru/additionals/cases/cases-monitoring/case-psql-exporter) VK Cloud.

### {heading(MySQL Server Exporter)[id=mysql_metrics_exporter]}

<!--- // mysqld_exporter -->

Название модуля в Портале самообслуживания: `mysqld_exporter`.

MySQL Server Exporter собирает такие метрики, как количество запросов в секунду (QPS) и размер пула буфера InnoDB (подробнее — в [официальной документации](https://github.com/prometheus/mysqld_exporter) на GitHub).

Пример настройки мониторинга на основе Prometheus+Grafana+MySQL Exporter приведен в [официальной документации](https://mcs.mail.ru/docs/ru/additionals/cases/cases-monitoring/case-mysql-exporter) VK Cloud.

### {heading(Redis Metrics Exporter)[id=redis_metrics_exporter]}

<!--- // redis_exporter -->

Название модуля в Портале самообслуживания: `redis_exporter`.

Redis Metrics Exporter позволяет собирать метрики для БД Redis (подробнее — в [официальной документации](https://github.com/oliver006/redis_exporter) на GitHub).

Пример настройки мониторинга на основе Prometheus+Grafana+Redis Exporter приведен в [официальной документации](https://mcs.mail.ru/docs/ru/additionals/cases/cases-monitoring/case-redis-exporter) VK Cloud.

## {heading(Набор расширений для PostgreSQL)[id=dbaas_extension_postgres_extensions]}

<!--- // postgres_extensions -->

Название модуля в Портале самообслуживания: `postgres_extensions`.

Набор расширений для PostgreSQL может существенно расширить функциональность БД как сервиса. Примеры: мониторинг, криптография, дополнительные типы данных и многое другое.

Параметры расширения:

* `database` — имя базы данных, для которой будет установлено расширение.
* `extension_list` — список дополнений для установки. Выбранные дополнения перечисляются через запятую. Если оставить параметр пустым, будут установлены все доступные дополнения.

Доступные для установки дополнения перечислены в [официальной документации](https://mcs.mail.ru/docs/dbs/dbaas/db-extensions/postgresql-optional-modules).

## {heading(pg_stat_statements)[id=dbaas_extension_pg_stat_statements]}

<!--- // pg_stat_statements -->

Название модуля в Портале самообслуживания: `pg_stat_statements`.

Расширение pg_stat_statements предоставляет возможность отслеживать статистику планирования и выполнения операторов SQL сервером PostgreSQL (подробнее — в [официальной документации](https://www.postgresql.org/docs/current/pgstatstatements.html)).

При установке расширения возможно добавить параметр `database` — имя базы данных, для которой будет установлено расширение.

## {heading(Zabbix агент)[id=dbaas_extension_zabbix_agent]}

<!--- // zabbix_agent -->

Zabbix — это ПО для мониторинга приложений, серверов и сетевых устройств. Zabbix агент — расширение Zabbix, может быть развернуто для разных СУБД.

Параметры расширения приведены в {linkto(#tab_extension_zabbix_params)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_extension_zabbix_params]} — Параметры для расширения мониторинга Zabbix)[align=right;position=above;id=tab_extension_zabbix_params;number={const(numb_tab_extension_zabbix_params)}]}
[cols="2,1,4", options="header"]
|===
|Параметр
|Значение по умолчанию
|Описание

|`server`
| ![](../../../assets/no.svg "inline")
|IP-адрес или имя сервера мониторинга Zabbix. Обязательный параметр

|`listen_port`
|`10050`
|Порт Zabbix агента для пассивных проверок

|`server_port`
|`10051`
|Порт Zabbix сервера для активных проверок

|`b64_pkcs12_container`
| ![](../../../assets/no.svg "inline")
|Файл в формате `PKS#12` без пароля, конвертированный в `base4`, содержащий сертификат удостоверяющего центра, закрытый ключ и сертификат Zabbix агента

|`psk`
| ![](../../../assets/no.svg "inline")
|Секретный ключ (Pre Shared Key)

|`active_refresh_interval`
|`120`
|Время обновления данных в секундах

|`zabbix_agent_version`
|`3.4`
|Версия Zabbix агента (возможные значения: `3.4` или `5.0`). Параметр доступен для PostgreSQL {ifdef(pg)}и Postgres Pro{/ifdef}

|`hostname`
| ![](../../../assets/no.svg "inline")
|Имя хоста (с учетом регистра) для отображения на сервере Zabbix. Допустимые символы: латинские строчные, заглавные, цифры и символы: точка, пробел, нижнее подчеркивание, дефис. По умолчанию — имя ВМ инстанса СУБД. Не использовать для кластеров СУБД
|===
{/caption}

Подробная информация о собираемых метриках для каждой СУБД и пример сценария подключения инстансов к серверу мониторинга приведены в [официальной документации](https://mcs.mail.ru/docs/dbs/dbaas/db-extensions/zabbix).

## {heading(Hints для планера PostgreSQL)[id=dbaas_extension_pg_hint_plan]}

<!--- // pg_hint_plan -->

Название модуля в Портале самообслуживания: `pg_hint_plan`.

Hint plan — управление планом выполнения запроса с помощью указаний, записываемых в комментариях особого вида. В {var(sys2)} поддерживается для СУБД PostgreSQL.

Параметры расширения перечислены в {linkto(#tab_extension_hint_plan_params)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_extension_hint_plan_params]} — Параметры для расширения Hint plan)[align=right;position=above;id=tab_extension_hint_plan_params;number={const(numb_tab_extension_hint_plan_params)}]}
[cols="1,1,3", options="header"]
|===
|Параметр
|Значение по умолчанию
|Описание

|`enable_hint_table`
|`on`
|Использование указаний из таблицы

|`parse_messages`
|`info`
|Уровень сообщений, которые будут попадать в журнал

|`debug_print`
|`off`
|Вывод и детализация отладочной информации

|`message_level`
|`info`
|Уровень отладочных сообщений, которые будут попадать в журнал
|===
{/caption}

<warn>

Если БД восстанавливается из резервной копии, установите повторно параметр базы данных `shared_preload_libraries` = `pg_hint_plan`.

</warn>

Подробная информация о расширении (его синтаксис, подзапросы, ошибки и прочее) приведена в [официальной документации](https://mcs.mail.ru/docs/ru/dbs/dbaas/db-extensions/hint-plan).

## {heading(TimescaleDB)[id=dbaas_extension_timescaledb]}

<!--- // timescaledb -->

Название модуля в Портале самообслуживания: `timescaledb`.

TimescaleDB — расширение PostgreSQL для работы с временными рядами, реализованными в виде гипертаблиц (`create_hypertable`).

Подробная информация о расширении приведена в [официальной документации](https://docs.timescale.com/api/latest/).

При установке расширения возможно добавить параметр `database` — имя базы данных, для которой будет установлено расширение.

## {heading(pg_stat_kcache)[id=dbaas_extension_pg_stat_kcache]}

<!--- // pg_stat_kcache -->

Название модуля в Портале самообслуживания: `pg_stat_kcache`.

`pg_stat_kcache` — расширение, предоставляющее статистику о реальных чтениях и записях на уровне файловой системы.

Подробная информация о расширении приведена в [официальной документации](https://github.com/powa-team/pg_stat_kcache) на GitHub.

При установке расширения возможно добавить параметр `database` — имя базы данных, для которой будет установлено расширение.

## {heading(PostGIS)[id=dbaas_extension_postgis]}

<!--- //postgis -->

Название модуля в Портале самообслуживания: `postgis`.

PostGIS — расширение PostgreSQL для работы с географическими объектами. Поддерживает несколько типов пространственных данных, обеспечивает хранение, индексирование и обработку геоданных.

Подробная информация о расширении приведена в [официальной документации](https://postgis.net).

Параметры расширения:

* `database` — список баз данных, в которых будет работать расширение.
* `extension_list` — список дополнительных расширений, которые нужно установить вместе с PostGIS (подробнее — в {linkto(#tab_extension_postgis)[text=таблице %number]}).

{caption(Таблица {counter(table)[id=numb_tab_extension_postgis]} — Доступные для установки расширения)[align=right;position=above;id=tab_extension_postgis;number={const(numb_tab_extension_postgis)}]}
[cols="2,3", options="header"]
|===
|Название
|Описание

|`address_standardizer_data_us`
|Нормализация адресов для США

|`address_standardizer`
|Нормализация адресов

|`postgis_tiger_geocoder`
|Геокодирование в формате TIGER

|`postgis_topology`
|Типы данных и функции для управления топологическими объектами

|`pgrouting`
|Геопространственная маршрутизация
|===
{/caption}