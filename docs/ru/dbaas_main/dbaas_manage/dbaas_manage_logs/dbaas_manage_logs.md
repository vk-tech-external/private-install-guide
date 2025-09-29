# {heading(Получение логов БД)[id=dbaas_manage_logs]}

Можно получить логи БД следующих типов:

* PostgreSQL.

{ifdef(pg)}
* Postgres Pro Standard.
* Postgres Pro Enterprise.
{/ifdef}

* ClickHouse.
* MongoDB.
* MySQL.
* Redis.

Чтобы получить логи:

1. Подключитесь к инстансу БД (подробнее — в разделе {linkto(../../../dbaas_main/dbaas_manage/dbaas_connect#dbaas_connect)[text=%text]}).

1. Выведите логи:
   
   ```console
   $ journalctl -u <UNIT>
   ```

Здесь `<UNIT>` — показать сообщения для указанного системного модуля. Используйте значения: `postgresql`, `clickhouse-server`, `mongodb`, `mysql`, `redis`.

{caption(Пример вывода логов для инстанса БД PostgreSQL)[align=left;position=above]}
```console
-- Logs begin at Sat 2022-04-02 14:04:46 UTC, end at Sat 2022-04-02 17:10:32 UTC. --
Apr 02 14:07:14 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 14:07:14.903 GMT [8388] DETAIL:  The failed archive command was: /bin/check_archivin
Apr 02 14:07:15 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 14:07:15.941 GMT [8388] LOG:  archive command failed with exit code 1
Apr 02 14:07:15 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 14:07:15.941 GMT [8388] DETAIL:  The failed archive command was: /bin/check_archivin
Apr 02 16:07:10 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 16:07:10.396 GMT [8381] LOG:  received SIGHUP, reloading configuration files
Apr 02 16:07:10 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 16:07:10.398 GMT [8381] LOG:  parameter "checkpoint_timeout" changed to "5000"
Apr 02 16:31:06 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 16:31:06.646 GMT [8381] LOG:  received SIGHUP, reloading configuration files
Apr 02 16:36:08 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 16:36:08.122 GMT [8381] LOG:  received SIGHUP, reloading configuration files
Apr 02 17:04:59 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 17:04:59.657 GMT [8381] LOG:  received SIGHUP, reloading configuration files
Apr 02 17:04:59 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 17:04:59.658 GMT [8381] LOG:  parameter "checkpoint_timeout" removed from configurat
Apr 02 17:04:59 postgresql-8552-1.novalocal postmaster[8381]: 2022-04-02 17:04:59.658 GMT [8381] LOG:  parameter "enable_mergejoin" removed from configuratio
lines 1-11/11 (END)
```
{/caption}

На {var(sys3)} ведется журнал событий БД следующих типов:

* PostgreSQL.

{ifdef(pg)}
* Postgres Pro Standard.
* Postgres Pro Enterprise.
{/ifdef}

* ClickHouse.

Подробнее о работе с журналом событий БД — в разделе {linkto(../../../mal_main/mal_logaas/mal_logaas_event_log_display#mal_logaas_event_log_display)[text=%text]}.