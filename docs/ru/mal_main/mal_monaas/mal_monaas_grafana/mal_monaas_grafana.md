# {heading(Сервис Grafana)[id=mal_monaas_dashboards]}

Вы можете визуализировать данные мониторинга ресурсов с помощью сервиса мониторинга и визуализации данных [Grafana](https://grafana.com).

## {heading(Установка Grafana)[id=mal_monaas_dashboards_grafana]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

Чтобы установить сервис Grafana в проекте:

1. Создайте сеть, если она не была создана ранее. Подробнее в разделе — {linkto(../../../vnet_main/vnet_network/vnet_network_create#vnet_network_create)[text=%text]}.

   <warn>

   ВМ для Grafana должна иметь доступ к API {var(sys2)}.
   
   </warn>

1. Разверните сервис Grafana (подробнее в разделе — {linkto(../../../xaas_main/xaas_service_install#xaas_service_install)[text=%text]}).

1. Настройте параметры сервиса Grafana:

   * **Как будет размещена Grafana** — выберите внешнюю или внутреннюю сеть.
   
     Если выбрана внешняя сеть, установите параметр:
     
     * **Внешняя сеть** — из выпадающего списка выберите необходимую внешнюю сеть.

     Если выбрана внутренняя сеть, установите параметр:

     * **Подсеть** — из выпадающего списка выберите необходимую подсеть внутренней сети.

   * **Виртуальная машина** — установите параметры виртуальной машины.
   * **Системный диск** — установите тип и размер системного диска.
   * **Диск с данными** — установите тип и размер диска для хранения данных Grafana.

   * **Включить отправку метрик в Мониторинг** — установите переключатель в активное положение, чтобы отправлять метрики для мониторинга инстанса Grafana в сервис Мониторинга {var(sys2)}.
   * **Добавить источники данных Мониторинга Private Cloud** — установите переключатель в активное положение, чтобы автоматически настроить в Grafana интеграцию с сервисом Мониторинга {var(sys2)} для чтения метрик.

   * **Настроить HTTPS** — установите переключатель в активное положение и введите доменное имя, сертификат и ключ. Инстанс Grafana будет настроен для доступа по указанному доменному имени по HTTPS. После окончания установки назначенный IP-адрес будет указан в письме или в настройках виртуальной машины. Для завершения настройки создайте DNS-запись для указанного доменного имени, используя полученный IP-адрес. 
     
     <info>

     Если оставить переключатель в неактивном положении — сервис Grafana будет доступен по IP-адресу виртуальной машины.
     Настроить HTTPS можно вручную после установки сервиса (подробнее — в разделе {linkto(#mal_monaas_dashboards_grafana)[text=Настройка HTTPS вручную для сервиса Grafana]})

     </info>

   * **Резервное копирование в S3** — установите переключатель в активное положение и настройте параметры хранилища S3 Cloud Storage:

     * **API Endpoint** — входная точка в сервис S3, по умолчанию задан URL {var(sys2)}.
     * **Название bucket-а** — имя бакета в объектном хранилище, куда будут загружаться резервные копии.
     * **Префикс (подпапка)** — имя, которое будет добавлено к загруженным резервным копиям. Рекомендуется использовать, если в бакете хранятся и другие данные.
     * **Access Кey** и **Secret Key** — ключи доступа до бакета в сервисе S3.
     * **Шифрование объектов на стороне S3** — необходимо задать в соответствии с настройками сервиса S3, который будет использоваться.

     <info>

     Запустить резервное копирование можно вручную после установки сервиса (подробнее — в разделе {linkto(#mal_monaas_dashboards_backup)[text=Резервное копирование]})

     </info>

1. Перейдите в консоль Grafana по ссылке `grafana_url` из письма.

1. Нажмите кнопку **Sign in**.

1. В появившемся окне введите логин `admin` и пароль из письма.

1. Укажите новый пароль.

1. Создайте дашборд Grafana. Подробнее — в [официальной документации](https://grafana.com/docs/grafana/v10.0/getting-started/build-first-dashboard/).

## {heading(Настройка HTTPS вручную для сервиса Grafana)[id=mal_monaas_dashboards_grafana]}

Чтобы настроить HTTPS для Grafana, выполните следующие шаги:

1. Установите Grafana.
1. Скопируйте файлы сертификата и ключа на виртуальную машину. Переместите их в директорию `/data`, чтобы они сохранились при пересоздании виртуальной машины. Пример:  
   * Сертификат — `/data/manual_certs/grafana.crt`.  
   * Ключ — `/data/manual_certs/grafana.key`.
1. Задайте права файлам:

   ```bash
   # chmod 644 /data/manual_certs/grafana.crt
   # chmod 600 /data/manual_certs/grafana.key
   ```
1. Укажите путь к сертификатам в конфигурации Grafana. Для этого откройте файл `/data/grafana/grafana.ini` и добавьте или измените следующие строки:

   ```ini
   # https certs & key file
   cert_file = /data/manual_certs/grafana.crt
   cert_key = /data/manual_certs/grafana.key
   ```
1. Настройте HTTPS и доменное имя. Для этого в файле `/data/grafana/grafana.ini` внесите изменения в раздел `[server]`:

   ```ini
   [server]
   # Protocol (http, https, h2, socket)
   protocol = https  # <= Установите значение "https"
   
   # The ip address to bind to, empty will bind to all interfaces
   ;http_addr =

   # The http port  to use
   http_port = 443  # <= Установите значение "443"

   # The public facing domain name used to access grafana from a browser
   domain = grafana.my.org  # <= Укажите доменное имя

   # Redirect to correct domain if host header does not match domain
   # Prevents DNS rebinding attacks
   enforce_domain = true

   # The full public facing url you use in browser, used for redirects and emails
   # If you use reverse proxy and sub path specify full url (with sub path)
   root_url = https://grafana.my.org  # <= Укажите полный URL
   ```

1. Перезапустите Grafana для применения изменений с помощью команды `systemctl`:

   ```bash
   # sudo systemctl restart grafana
   ```
   После перезапуска убедитесь, что Grafana успешно запущена:

   ```bash
   # sudo systemctl status grafana
   ```

## {heading(Резервное копирование)[id=mal_monaas_dashboards_backup]}

Резервное копирование опционально. Если включено, то резервное копирование выполняется раз в сутки в `00:00` по времени виртуальной машины. Настроить время резервного копирования можно в файле: `/etc/systemd/system/backup.timer`. Чтобы применить изменения, перезагрузите `systemd` с помощью команды `systemctl daemon-reload`.

Резервное копирование будет производиться автоматически в соответствии с параметром `backup.timer`. Сохраняется целиком папка `/data/grafana`, которая архивируется и загружается на S3.

Чтобы запустить резервное копирование вручную:

1. На виртуальной машине выполните команду:

   ```bash
   # systemctl start backup.service
   ```
1. Проверьте логи выполнения в журнале событий системы с помощью команды:
   
   ```bash
   # journalctl -u backup
   ```
### {heading(Просмотр доступных резервных копий)[id=mal_monaas_dashboards_backup_list]}

Чтобы посмотреть доступные для восстановления резервные копии, запустите скрипт `/opt/backup_list.sh` от имени администратора `root`. 

{caption(Пример вывода скрипта)[align=left;position=above]}

```console
ok: [localhost] => {
    "msg": [
        "grafana/2024-02-13-00-00-30/2024-02-13-00-00-30.tar.gz (Size: 74.66 MB)",
        "grafana/2024-02-14-00-00-30/2024-02-14-00-00-30.tar.gz (Size: 75.11 MB)",
        "grafana/2024-02-15-00-00-31/2024-02-15-00-00-31.tar.gz (Size: 81.33 MB)"
    ]
}
```
{/caption}

### {heading(Восстановление из резервной копии)[id=mal_monaas_dashboards_backup_recovery]}

Чтобы восстановить Grafana из резервной копии, запустите скрипт `/opt/backup_restore.sh` с параметром в виде имени резервной копии. Пример: `/opt/backup_restore.sh grafana/2024-02-14-00-00-30/2024-02-14-00-00-30.tar.gz`. Имя необходимо указать с префиксом.


