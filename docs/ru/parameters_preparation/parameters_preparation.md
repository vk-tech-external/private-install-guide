# {heading(Подготовка параметров для инсталляции)[id=parameters_preparation]}

Подготовка параметров для инсталляции состоит из следующих последовательных шагов:

1. {linkto(#parameters_preparation_inventory)[text=%text]}.
1. {linkto(#parameters_preparation_settings)[text=%text]}.
1. {linkto(#parameters_preparation_archive)[text=%text]}.
1. {linkto(#parameters_preparation_ansible)[text=%text]}.

<err>

Все перечисленные в разделе операции выполняются на деплой-ноде, если не указано иного.

</err>

После настройки всех параметров `inventory` перейдите к запуску инсталлятора (подробнее — в разделе {linkto(../installer_launching#installer_launching)[text=%text]}).

## {heading(Подготовка inventory окружения)[id=parameters_preparation_inventory]}

Для создания первоначального `inventory` для первичной установки {var(sys2)} используется Inventory-генератор (`invgen`).

Inventory-генератор выполняет следующие функции:

* Копирование необходимых уникальных параметров из файла конфигурации `minimal.yml` в структуру `inventory`.

   <err>

   Inventory-генератор не выполняет валидацию параметров `minimal.yml`.

   </err>
* Включение или отключение установки определённых компонентов {var(sys2)} (DBaaS, K8saas и прочее).
* Генерирование внутренних секретных переменных (сложные уникальные пароли, ключи в правильном формате, токены с правильной длиной и пр.)

Подготовьте параметры для автоматической Inventory-генерации:

1. Распакуйте архив с генератором:

   {ifdef(box)}
   ```console
   $ cd ~
   $ RELEASE_NAME='4.0'
   $ tar -xzf invgen_box-${RELEASE_NAME}.tar.gz
   $ cd invgen_box-${RELEASE_NAME}
   ```
   {/ifdef}

   {ifndef(box)}
   ```console
   $ cd ~
   $ RELEASE_NAME='4.0-gov'
   $ tar -xzf invgen_box-${RELEASE_NAME}.tar.gz
   $ cd invgen_box-${RELEASE_NAME}
   ```
   {/ifndef}

   Архив содержит пять исполняемых файлов для Inventory-генерации:

   * `invgen-darwin-amd64` — для macOS с архитектурой amd64.
   * `invgen-darwin-arm64` — для macOS с архитектурой arm64.
   * `invgen-linux-amd64` — для Linux с архитектурой amd64.
   * `invgen-linux-arm64` — для Linux с архитектурой arm64.
   * `invgen-windows-amd64.exe` — для Windows с архитектурой amd64.

1. Скопируйте подходящий исполняемый файл в домашний каталог:

   ```console
   $ cp invgen-linux-amd64 ~
   $ cd ~
   ```
1. Перейдите в данный каталог и запустите выгрузку основных параметров в `minimal.yml`:

   ```console
   $ chmod 755 invgen-linux-amd64
   $ ./invgen-linux-amd64 config-example > minimal.yml
   ```

### {heading(Подготовка файла конфигурации minimal.yml)[id=parameters_preparation_minimal]}

Заполните файл `minimal.yml` значениями из **Паспорта проекта**. В файле приведено описание переменных с примерами заполнения в виде комментариев.

```console
$ vi minimal.yml
```

<err>

Не заполняйте переменные вида `name: {{ value }}`, значения которых заданы в фигурных скобках. Они будут заполнены автоматически.

</err>

Файл `minimal.yml` поделён на разделы:

1. `equipment` — управление количеством узлов для серверов разного назначения (например, можно развернуть вычислительный узел через данный параметр).
1. `components` — управление компонентами {var(sys2)}.
1. `vars` — переменные, которые необходимо заполнить под вашу среду (IP, домены, названия VLAN и прочее).
1. `networks` — параметры для подключения {var(sys2)} к внешней корпоративной среде (BGP, MTU и прочее).
1. `host_templates` — правила именования и нумерации узлов по hostname и по IP.
1. `hosts` — дополнительные переменные для определённых хостов.
1. `groups` — включение определённых хостов в определённые группы (например, чтобы включить поддержку scsi не на всех вычислительных узлах, а только на некоторых).
1. `vault` — секретные данные, которые не могут быть сгенерированы самостоятельно на этапе первичной установки (доступы к AD, к email, сертификаты, прочее).

В разделе `components` можно включать или отключать следующие компоненты {var(sys2)}:

1. LaaS — Logging as a Service. Чтобы включить:

   * Добавьте параметр `laas` в раздел `components`.
   * Заполните переменную `laas_public_endpoint_domain`.
   * Настройте глубину хранения логов в днях. Внутри переменной `helm_laas_admin_api_builtin_services_raw_content` заполните переменные `ttl` для следующих объектов виртуализации:

      * IaaS-сервисы (`id:Default`).
      * Контейнеры (`id:Containers`).
      * DBaaS-сервисы (`id:Databases`).

1. MaaS — Monitoring as Service. Чтобы включить:

   * Добавьте параметр `maas` в раздел `components`.
   * Заполните переменную `maas_public_endpoint_domain`.
   * Заполните переменные почтового сервера в файле `~/inventory/vkcloud/group_vars/vkcloud_kube/cloud-alerting.yml`:

      * `helm_cloud_alerting_smtp_host`.
      * `helm_cloud_alerting_smtp_port`.
      * `helm_cloud_alerting_smtp_user`.
      * `helm_cloud_alerting_smtp_password`.
      * `helm_cloud_alerting_smtp_from_addr`.

1. Sprut — Software Defined Network, реализованный VK Cloud. Альтернатива Neutron. Чтобы включить:

   * Добавьте параметр `sprut` в раздел `components`.
   * Заполните переменные:

      * `network_address_dns_internal_pool_sprut`.
      * `network_address_dns_exchange_sprut`.
      * `network_address_ephn_internal_sprut`.
      * `network_address_ephn_exchange_sprut`.
      * `network_address_metadata_internal_pool_sprut`.
      * `network_address_metadata_exchange_pool_sprut`.
      * `privatedns_host`.
      * `sprut_dns_exchange_pool_proxy_address`.
      * `both_sdn_enabled_projects`.
      * `groups.private_dns`.

1. HighIOPS — вид хранилища, реализованного поверх нескольких SSD- или NVME-дисков. Чтобы включить:

   * Добавьте параметр `highiops` в раздел `components`.
   * Заполните переменные:

      * `cinder_hiops_cinder_state_vol_size`.
      * `lvm_mirrors_count`.
      * `hiops_disk_format_name`.
      * `hiops_disks_regexp`.
      * `groups.highiops`.

1. Network — установка инсталляции с выделенным Network-узлом. Чтобы включить:

   * Добавьте параметр `network` в раздел `components`.
   * Заполните переменные:

      * `equipment.network`.
      * `host_templates.network`.

1. External Network — способ подачи внешних сетей в {var(sys4)}.

   * `shared` — одна общая внешняя сеть на все проекты. Чтобы включить, заполните переменные:

      * `network_address_cloudexternal`.
      * `external_network_name`.
      * `external_networks_extend`.

   * `provider` (сети провайдера) — отдельные внешние сети на каждый проект. Чтобы включить:

      * Оставьте пустой или уберите переменную `network_address_cloudexternal`.
      * Заполните список провайдерских сетей `postdeploy_provider_network`.

1. Glance-S3 — хранение образов сервиса Glance в S3. Чтобы включить:

   * Добавьте значение `s3` в переменную `glance_type_store`.
   * Заполните переменные из раздела {linkto(../install_preparation#glance_s3)[text=%text]}.

      <info>

      Если компонент Glance-S3 отключён, образы сервиса Glance будут храниться в Ceph (значение переменной `glance_type_store` по умолчанию — `rbd`).

      </info>

Раскомментируйте необходимые компоненты для включения, остальные закомментируйте.

В зависимости от включенных компонентов в разделе `components` файла `minimal.yml` Inventory-генератор создаст `inventory` с нужными параметрами для выбранной конфигурации.

Поддерживаемые наборы компонентов и параметров:

1. `cloud-audit-logs`, `octavia`, `magnum`, `trove`, `xaas`, `manila`, `external_network`(`shared`), `glance_type_store`(`rbd`).
1. `cloud-audit-logs`, `octavia`, `magnum`, `trove`, `xaas`, `manila`, `external_network`(`provider`), `glance_type_store`(`rbd`).
1. `cloud-audit-logs`, `octavia`, `magnum`, `trove`, `xaas`, `manila`, `external_network`(`provider`), `glance_type_store`(`s3`), `laas`, `maas`.
1. `cloud-audit-logs`, `octavia`, `magnum`, `trove`, `xaas`, `manila`, `external_network`(`shared`), `glance_type_store`(`rbd`), `laas`, `maas`, `sprut`.

Компоненты `network`, `highiops` можно включать в любую из перечисленных конфигураций. Компонент `network` нужно включать в инсталляциях, где количество виртуальных портов превышает 5000.

{caption(Пример конфигурации)[align=left;position=above]}
```console
...
components:
  - cloud_audit_logs
  - highiops
  - octavia
  - magnum
  - trove
  - manila
  - xaas
  - network
  - sprut
  - maas
  - laas
...
```
{/caption}

<warn>

Значение параметра `session_expire_period` в файле `minimal.yml` задаёт:

* Время жизни токена авторизации API в секундах.
* Время неактивности (бездействия) пользователя.

Значение переменной `session_expire_period` установите равной 28800 секунд (8 часов).

{caption(Пример конфигурации)[align=left;position=above]}
```console
...
session_expire_period: 3600
...
```
{/caption}

Подробнее об изменении времени жизни токена и времени неактивности (бездействия) пользователя — в **Руководстве администратора {var(system)}**.

</warn>

### {heading(Запуск генератора)[id=parameters_preparation_generator]}

<info>

Чтобы узнать синтаксис команды `invgen`, выполните команду:

```console
$ ./invgen-linux-amd64 help
```

Чтобы вывести описание определённой команды, выполните команду:

```console
$ ./invgen-linux-amd64 generate --help
```

</info>

1. После заполнения файла `minimal.yml` запустите `invgen`:

   ```console
   $ ./invgen-linux-amd64 generate
   ```
 
   Генератор создаст папку `inventory` в текущей директории. Внутри папки `inventory` будут конфигурационные файлы, необходимые для установки {var(sys2)}. При необходимости их можно отредактировать до запуска установщика {var(sys2)} (подробнее — в разделе {linkto(#parameters_preparation_settings)[text=%text]}).

   ```console
   $ ls ~/inventory/vkcloud/
   ansible.cfg  group_vars  hosts.yml  host_vars  README.md  vkcloud.yml
    ls ~/inventory/vkcloud/group_vars/
   vkcloud                               vkcloud_magnum_addons_stolon_cluster
   vkcloud_audit                         vkcloud_magnum_etcd_cluster
   vkcloud_az1_storage                   vkcloud_magnumrapid_redis
   vkcloud_barbican                      vkcloud_magnum_rapid_stolon_cluster
   vkcloud_billingcore_stolon_cluster    vkcloud_mcs
   vkcloud_ceph_osd                      vkcloud_mcs_apex_breeze
   vkcloud_ch_cluster_audit_logs         vkcloud_mcs_breeze
   vkcloud_cinder                        vkcloud_mcs_dusk
   vkcloud_cinder_backup                 vkcloud_mcs_nginx
   vkcloud_cinder_ceph                   vkcloud_mcs_policy
   vkcloud_clickhouse                    vkcloud_mcs_sundog
   vkcloud_compute                       vkcloud_mcs_zephyr
   vkcloud_consul                        vkcloud_monitoring_frontend
   vkcloud_dhcp                          vkcloud_nbgp
   vkcloud_elk_kafka                     vkcloud_network
   vkcloud_etcd_cluster                  vkcloud_neutron_controller
   vkcloud_galera_barbican               vkcloud_nova_controller
   vkcloud_galera_billingaccountservice  vkcloud_octavia
   vkcloud_galera_cinder                 vkcloud_ost_kube
   vkcloud_galera_ghosts                 vkcloud_panko
   vkcloud_galera_glance                 vkcloud_preinstall
   vkcloud_galera_karboii                vkcloud_private_haproxy
   vkcloud_galera_keycloak               vkcloud_projectsservice_stolon_cluster
   vkcloud_galera_keystone               vkcloud_proxysql
   vkcloud_galera_magnum                 vkcloud_public_haproxy
   vkcloud_galera_neutron                vkcloud_rabbitmq_persistent
   vkcloud_galera_nova                   vkcloud_redis
   vkcloud_galera_octavia                vkcloud_rs
   vkcloud_galera_quotamanager           vkcloud_scrooge_etcd_cluster
   vkcloud_galera_scrooge                vkcloud_scst_iscsi
   vkcloud_galera_scroogearchive         vkcloud_service_galera
   vkcloud_galera_sdnbilling             vkcloud_servicesmanager_stolon_cluster
   vkcloud_galera_zabbix                 vkcloud_sprut
   vkcloud_glance                        vkcloud_stolon_cluster
   vkcloud_iam_etcd_cluster              vkcloud_syncservice_stolon_cluster
   vkcloud_katana                        vkcloud_uncert_kube
   vkcloud_kube                          vkcloud_zabbix
   vkcloud_logstash                      vkcloud_zookeeper
   $ ls ~/inventory/vkcloud/group_vars/vkcloud/
   addresses.yml    freeipa.yml               networks.yml               version_locks.yml
   bgp.yml          iam.yml                   packages.yml               versions.yml
   box-builder.yml  imageloader.yml           postdeploy.yml             yum-repos.yml
   ceph.yml         initial-install-vars.yml  README.md                  yum.yml
   common.yml       INVENTORY.md              test-stand-app-limits.yml  zabbix.yml
   deprecated.yml   logging.yml               vars.yml
   feature.yml      memcached.yml             vault.yml
   ```
1. Удалите исполняемый файл Inventory-генератора и файл `minimal.yml`:

   ```console
   $ rm -f invgen-* minimal.yml
   ```

## {heading(Настройка параметров {var(sys2)})[id=parameters_preparation_settings]}

Ряд параметров производительности в инсталляторе настроен таким образом, чтобы {var(sys1)} могла запуститься даже на малых ресурсах. При использовании высокопроизводительной конфигурации отредактируйте параметры, указанные далее.

### {heading(Количество подключений к БД)[id=parameters_preparation_connection_database]}

В файлах `~/inventory/vkcloud/group_vars/vkcloud_galera_<SERVICE>/vars.yml` измените значения параметров `max_connections`, которые ограничивают количество одновременных подключений к БД MySQL и нагрузку на неё:

{caption(Пример фрагмента файла ~/inventory/vkcloud/group_vars/vkcloud_galera_<SERVICE>/vars.yml)[align=left;position=above]}
```yaml
mysql:
  # Калибровка Mysql. Название переменной должно соответствовать названию параметра в MySQL
  innodb_io_capacity: 8000
  innodb_buffer_pool_instances: 2
  max_connections: 700
  max_connect_errors: 4294967295
  max_heap_table_size: 134217728
  tmp_table_size: 134217728
  innodb_read_io_threads: 16
  innodb_buffer_pool_size: "{{ default_innodb_buffer_pool_size }}"
  key_buffer_size: 134217728
```
{/caption}

<!--- // (НКС) Перечень БД для 4.1 (18 шт): -->

<!--- // * vkcloud_galera_barbican -->

<!--- // * vkcloud_galera_billingaccountservice -->

<!--- // * vkcloud_galera_cinder -->

<!--- // * vkcloud_galera_ghosts -->

<!--- // * vkcloud_galera_glance -->

<!--- // * vkcloud_galera_karboii -->

<!--- // * vkcloud_galera_keycloak -->

<!--- // * vkcloud_galera_keystone -->

<!--- // * vkcloud_galera_magnum -->

<!--- // * vkcloud_galera_neutron -->

<!--- // * vkcloud_galera_nova -->

<!--- // * vkcloud_galera_octavia -->

<!--- // * vkcloud_galera_quotamanager -->

<!--- // * vkcloud_galera_scrooge -->

<!--- // * vkcloud_galera_scroogearchive -->

<!--- // * vkcloud_galera_sdnbilling -->

<!--- // * vkcloud_galera_trove -->

<!--- // * vkcloud_galera_zabbix -->

Значения параметров `max_connections` необходимо изменять пропорционально по компонентам, в зависимости от нагрузки на {var(sys4)}. Конкретные значения зависят от многих факторов и вычисляются эмпирически.

Примерные пропорциональные значения приведены в {linkto(#tab_options)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_options]} — Пример значений параметров max_connections)[align=right;position=above;id=tab_options;number={const(numb_tab_options)}]}
[cols="1,1", options="header"]
|===
|Компонент
|Значение

|
Neutron
|
`500000`

|
Nova
|
`50000`

|
Cinder
|
`50000`

|
BillingAccountService
|
`50000`

|
Scrooge
|
`50000`

|
ScroogeArchive
|
`50000`

|
Karboii
|
`50000`

|
Glance
|
`50000`

|
Karboii
|
`50000`

|
QuotaManager
|
`50000`

|
SDNBilling
|
`50000`

|
Keystone
|
`50000`

|
Glance
|
`50000`

|
Keycloak
|
`50000`

|
Zabbix
|
`20000`
{ifdef(box)}

|
Barbican
|
`50000`

|
GHost
|
`50000`

|
Octavia
|
`50000`

|
Magnum
|
`50000`

|
Manila
|
`50000`

|
Trove
|
`50000`
{/ifdef}
|===
{/caption}

Для инсталляции без пользователей достаточно указать значение `1000` для всех компонентов.

При увеличении нагрузки на {var(sys4)} значения `max_connections` необходимо увеличить.

### {heading(Буфер в ОЗУ для БД)[id=parameters_preparation_database]}

В файле `~/inventory/vkcloud/group_vars/vkcloud/common.yml` измените значение переменной `default_innodb_buffer_pool_size` (размер буфера в ОЗУ, выделяемого для каждой БД).

<info>

По мере роста инсталляции может потребоваться увеличение выделенной под БД памяти. Подробная информация о переменной `innodb_buffer_pool_size` приведена в [официальной документации](https://mariadb.org/documentation/).

</info>

{ifndef(cer)}
Увеличить значение в переменной `innodb_buffer_pool_size` можно в файле настроек для конкретной БД `group_vars/vkcloud_galera_<DATABASE>/vars.yml`.
{/ifndef}

{ifdef(cer)}
Увеличить значение в переменной `innodb_buffer_pool_size` можно в файле настроек для конкретной БД `~/vars.yml`.
{/ifdef}

<err>

Суммарный объём значений переменной `innodb_buffer_pool_size` по всем БД не должен превышать размера оперативной памяти control-сервера. В противном случае инсталляция завершится ошибкой с предложением уменьшить данный параметр.

</err>

<warn>

Для переменных `default_innodb_buffer_pool_size` и `innodb_buffer_pool_size` значение больше 7ГБ является избыточным. Превышать его допустимо только в исключительных случаях.

</warn>

<info>

Переменные `innodb_buffer_pool_size` и `default_innodb_buffer_pool_size` поддерживают только числовые значения в байтах. Варианты вида `1G` или `1024M` не допускаются: в этом случае инсталлятор завершит работу корректно, но изменения не будут внесены.

</info>

### {heading(Пароль от root)[id=parameters_preparation_root]}

По умолчанию пароль от пользователя root генерируется автоматически из 32 символов, закодированных поверх в Base64.

<err>

Пароль будет применён на все узлы без возможности восстановления. Возможна потеря доступов к серверам.

</err>

Пароль от пользователя root содержится в файле `~/inventory/vkcloud/group_vars/vkcloud/vault.yml` в переменной `vault_root_password_plain_text` в открытом виде и в переменной `vault_root_password` в закодированном виде.

<info>

Паролем является Base64-кодировка.

</info>

{caption(Пример сгенерированного пароля)[align=left;position=above]}
```console
$ grep vault_root_password  ~/inventory/vkcloud/group_vars/vkcloud/vault.yml
vault_root_password_plain_text: Uzl5YTA3MDdTR3djUDlNUDMxNTA=
vault_root_password: $6$Bq.lsw6tyfI/jsJw$95eqFapn0Lt.XbvY9bErYRRBoRvM0FHMITB8dh0a8bYO3QJHsT47d3InDObKRELPKeMyELXl36Yj9X3I3z2Op0
```
{/caption}

Оставьте сгенерированный пароль в качестве root-пароля, либо поменяйте его на свой.

Чтобы применить сгенерированный пароль в качестве root, сохраните пароль из переменной `vault_root_password_plain_text` для инвентаризации секретов. Переменную `vault_root_password_plain_text` при этом можно удалить.

Чтобы поменять пароль на свой:

1. Зашифруйте свой пароль через Python:

   ```console
   $ python3 -c 'import crypt,getpass;pw=getpass.getpass();print(crypt.crypt(pw) if (pw==getpass.getpass("Confirm: ")) else exit())'
   Password: *password*
   Confirm: *password*
   $6$AZAax7ZhzC3Mmv9A$KVc8C5odjXjz1A94ZvaYLpjSXh4hqZBlkpEHIZkhWveCJsrEaYYWpVHdqGaIezL/x3yaaOtXVEoveC6Iu0NXi1
   ```
1. Получившуюся строку внесите в переменную `vault_root_password`. При этом переменную `vault_root_password_plain_text` можно удалить из файла:

   ```console
   $ vi  ~/inventory/vkcloud/group_vars/vkcloud/vault.yml
   ...
   vault_root_password: $6$AZAax7ZhzC3Mmv9A$KVc8C5odjXjz1A94ZvaYLpjSXh4hqZBlkpEHIZkhWveCJsrEaYYWpVHdqGaIezL/x3yaaOtXVEoveC6Iu0NXi1
   ...
   ```

## {heading(Распаковка архива дистрибутива)[id=parameters_preparation_archive]}

1. Распакуйте и откройте архив дистрибутива:

   {ifdef(box)}
   ```console
   $ cd ~
   $ RELEASE_NAME='4.0'
   $ tar -xzf repos_mcs_distr_box-${RELEASE_NAME}.tar.gz
   $ cd repos_mcs_distr_box-${RELEASE_NAME}/
   $ ls -l
   ```
   {/ifdef}
   
   {ifndef(box)}
   ```console
   $ cd ~
   $ RELEASE_NAME='4.0-gov'
   $ tar -xzf repos_mcs_distr_box-${RELEASE_NAME}.tar.gz
   $ cd repos_mcs_distr_box-${RELEASE_NAME}/
   $ ls -l
   ```
   {/ifndef}

   Распакованный архив включает в себя следующие файлы и папки:

   * `ansible-openstack/` — Ansible-плейбуки и роли для установки {var(sys2)}.
   * `gitinfo.txt` — техническая информация для разработки. Необходим на случай отладки.
   * `invgen-version` — версия Inventory-генератора под ваш релиз. Необходим на случай отладки.
   * `mcs-ceph-deploy/` — вспомогательные инструменты для настройки Ceph.
   * `terraform_manifests/` — примеры Terraform-манифестов для проверки работы IaC-составляющей облака.

1. Скопируйте каталог `ansible-openstack/` в каталог `~/inventory`.

   ```console
   $ cp -r ansible-openstack ~/inventory/ansible-openstack
   ```

## {heading(Проверка полученных артефактов)[id=parameters_preparation_artifacts]}

После выполнения всех шагов данного раздела проверьте содержимое каталога `inventory`:

```console
$ ls ~/inventory/*
/home/ansible/inventory/ansible-openstack:
inventory  library  playbooks  roles  upgrade

/home/ansible/inventory/tools:
box.sh.d

/home/ansible/inventory/vkcloud:
ansible.cfg  group_vars  hosts.yml  host_vars  README.md  vkcloud.yml
```

Каталог содержит:

* `ansible-openstack` — каталог с Ansible-ролями и плейбуками.
* `tools` — настройки скрипта установки `box.sh`.
* `vkcloud` — сгенерированный инвенторник.

## {heading(Правка конфигурации Ansible)[id=parameters_preparation_ansible]}

Файл конфигурации Ansible (`ansible.cfg`) расположен в каталоге `~/inventory/vkcloud`.

Создайте каталог для хранения логов из параметра `log_path`:

```console
$ mkdir $HOME/ansible/
```

Файл `group_vars/vkcloud/vault.yml` содержит пароли {var(sys2)}. При условии, что злоумышленники гарантированно не смогут его прочитать, вы можете оставить его в открытом виде. Иначе зашифруйте его с помощью `ansible-vault`.

<warn>

Для сохранности паролей от {var(sys2)} перенесите все переменные из `group_vars/vkcloud/vault.yml` в зашифрованный файл `group_vars/vkcloud/vault`, после чего удалите файл `group_vars/vkcloud/vault.yml`. Это повысит безопасность хранения паролей, но усложнит администрирование {var(sys2)}.

</warn>

Чтобы оставить файл `group_vars/vkcloud/vault.yml` открытым, удалите из файла `ansible.cfg` строку с параметром `vault_identity_list`:

```console
$ cd ~/inventory/vkcloud
$ sed -i '/vault_identity_list/d' ansible.cfg
```


В случае необходимости зашифруйте файл `group_vars/vkcloud/vault.yml`:

1. Создайте файл с новым паролем для Ansible vault:

   ```console
   $ echo "my-vault-secret-password" > ~/.ansible.vault-vkcloud
   ```

1. Зашифруйте файл `group_vars/vkcloud/vault.yml`:

   ```console
   $ ansible-vault encrypt group_vars/vkcloud/vault.yml
   ```
   После этого содержимое файла `group_vars/vkcloud/vault.yml` станет зашифрованным:

   ```console
   $ head group_vars/vkcloud/vault.yml
   $ANSIBLE_VAULT;1.2;AES256;vkcloud
   35613832303463393339383864336530656561323661363235356263653738663066363230343836
   6363386337356434373362303062633662313266396235310a356164626431393531333663633131
   62396433646131383263353435376235353432613731336239323736636666626364373736656630
   3161326262313732350a343666353336323433643535306233356434383933363331623539333964
   38653363343031383966393664396161303065376263353032383733383435663962356238663431
   35626361663536626539613435643032383361356132346536353635386461383637343363623138
   34663632386139393362363632396232633366653838656138303963306534356130643030643866
   66306366373262353736633336663637383434626131623063663437396436636662383961336638
   33326636633338646239373362376134353938646161396433633365313531663332353138303732
   ```

   Чтобы внести в него изменения выполните команду `ansible-vault`:

   ```console
   $ ansible-vault edit group_vars/vkcloud/vault.yml
   ```
   
Откроется текстовый редактор с расшифрованным текстом. После сохранения и выхода из него файл снова зашифруется.