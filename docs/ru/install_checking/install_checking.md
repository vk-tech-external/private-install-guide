# {heading(Проверка установки)[id=install_checking]}

## {heading(Мониторинг)[id=install_checking_monitoring]}

Для входа в веб-интерфейс мониторинга используйте адрес, указанный в Техпаспорте, закладка «1. Требования к инфраструктуре», п.2.5b Список DNS записей, п.8 Портал мониторинга (Zabbix). Также этот URL можно найти в переменной `monitoring_endpoint_fqdn` файла `inventory/group_vars/vkcloud/vars.yml`.

Логин / пароль для входа можно найти в файле `inventory/group_vars/vkcloud/vault.yml`:

```console
${vault_zabbix_api_user}/${vault_zabbix_api_pass}
```

Проверьте функционирование {var(sys2)} согласно документу «Программа и методика испытаний».

## {heading(Базовая проверка системы после установки)[id=basic_system_check_after_installation]}

1. Проверьте, что появилась связность по BGP с control-нодами и с соседней AS (если настраивалось).

   {caption(Команда проверки BGP (запускается на RS-сервере))[align=left;position=above]}
   ```console
   birdc show protocols
   ```
   {/caption}

   {caption(Ожидаемый результат)[align=left;position=above]}
   ```console
   BIRD 1.6.4 ready.
   name     proto    table    state  since       info
   device1  Device   master   up     2022-10-07
   direct1  Direct   master   up     2022-10-07
   kernel1  Kernel   master   up     2022-10-07
   vkrouter BGP      master   up     2022-10-08  Established
   calico_c1 BGP      master   up     2022-10-07  Established
   exabgp_c1_alias BGP      master   up     2023-10-14  Established
   calico_c2 BGP      master   up     2022-12-07  Established
   exabgp_c2_alias BGP      master   up     2023-10-13  Established
   calico_c3 BGP      master   up     2022-12-07  Established
   exabgp_c3_alias BGP      master   up     2023-10-13  Established
   ```
   {/caption}

1. Проверьте, что все `systemd` сервисы на всех серверах кластера запущены без ошибок.

   {caption(Команда проверки запуска сервисов)[align=left;position=above]}
   ```console
   systemctl list-units --failed
   ```
   {/caption}

   {caption(Ожидаемый результат)[align=left;position=above]}
   ```console
   0 loaded units listed. Pass --all to see loaded but inactive units, too.
   To show all installed unit files use 'systemctl list-unit-files'.
   ```
   {/caption}

   Если обнаружены сервисы с ошибкой, проверьте логи и перезапустите сервис.

   {caption(Просмотр логов и перезапуск сервиса на примере public_haproxy)[align=left;position=above]}
   ```console
   journalctl -f --no-pager -u public_haproxy
   systemctl restart public_haproxy
   ```
   {/caption}

1. Проверьте состояние серверов в Kubernetes — все ноды должны быть в статусе `Ready`:

   {caption(Пример выполнения команды проверки состояния сервисов в Kubernetes)[align=left;position=above]}
   ```console
   kubectl get no
   ```
   {/caption}

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME          STATUS   ROLES    AGE   VERSION
   cpn001        Ready    <none>   13h   v1.17.4
   cpn002        Ready    <none>   13h   v1.17.4
   cpn003        Ready    <none>   13h   v1.17.4
   ```
   {/caption}

1. Проверьте состояние подов в Kubernetes — все они должны находиться в статусе `Running`:

   ```console
   kubectl get po -A | grep -v Running
   ```
   
1. Загрузите переменные для доступа к стенду (по умолчанию скрипт находится на управляющем узле №3):

   ```console
   source /root/openrc.sh
   ```
   
1. Проверьте состояние сетевых агентов в OpenStack:

   {caption(Команда проверки состояния сетевых агентов)[align=left;position=above]}
   ```console
   openstack network agent list -c Host -c Alive -c State -c Binary
   ```
   {/caption}

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------+-------+-------+---------------------------+
   | Host   | Alive | State | Binary                    |
   +--------+-------+-------+---------------------------+
   | cpn002 | True  | UP    | neutron-dhcp-agent        |
   | kcn002 | True  | UP    | neutron-metadata-agent    |
   | cpn002 | True  | UP    | neutron-l3-agent          |
   | cpn001 | True  | UP    | neutron-dhcp-agent        |
   | cpn003 | True  | UP    | neutron-openvswitch-agent |
   | cpn001 | True  | UP    | neutron-metadata-agent    |
   | cpn002 | True  | UP    | neutron-metadata-agent    |
   | cpn001 | True  | UP    | neutron-l3-agent          |
   | cpn001 | True  | UP    | neutron-openvswitch-agent |
   | kcn001 | True  | UP    | neutron-l3-agent          |
   | kcn002 | True  | UP    | neutron-openvswitch-agent |
   | cpn002 | True  | UP    | neutron-openvswitch-agent |
   | cpn003 | True  | UP    | neutron-metadata-agent    |
   | kcn001 | True  | UP    | neutron-openvswitch-agent |
   | kcn001 | True  | UP    | neutron-metadata-agent    |
   | cpn003 | True  | UP    | neutron-dhcp-agent        |
   | cpn003 | True  | UP    | neutron-l3-agent          |
   | kcn002 | True  | UP    | neutron-l3-agent          |
   +--------+-------+-------+---------------------------+
   ```
   {/caption}

   Поле `Alive` должно иметь значение `True`, поле `State` — `UP` (для всех сетевых агентов). Если есть сервисы с выключенным агентом, выполните шаги:

   1. Зайдите на сервер из колонки `Host` по SSH.
   1. Проверьте логи и перезагрузите выключенные сервисы:

      {caption(Просмотр логов и перезапуск сервиса на примере neutron-l3-agent)[align=left;position=above]}
      ```console
      journalctl -f --no-pager -u neutron-l3-agent
      systemctl restart neutron-l3-agent
      ```
      {/caption}

1. Проверьте число актуальных реплик у `deployments` и `statefulset` — в столбце `READY` первое и второе значения с разделителем `/` должны совпадать.

   {caption(Команды проверки числа актуальных реплик)[align=left;position=above]}
   ```console
   kubectl get deploy -A
   kubectl get sts -A
   ```
   {/caption}

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME                  READY   AGE
   rabbitmq-ceilometer   3/3     11h
   rabbitmq-nova         3/3     11h
   ```
   {/caption}

## {heading(OpenSearch Dashboard)[id=install_checking_opensearch_dashboard]}

Для входа в веб-интерфейс OpenSearch Dashboard используйте адрес, указанный в Техпаспорте, закладка «1. Требования к инфраструктуре», п.2.5b Список DNS записей, п.7 Портал просмотра журналов событий (OpenSearch). Также этот URL можно найти в переменной `logs_endpoint_fqdn` файла `inventory/group_vars/vkcloud/vars.yml`.

Логин / пароль для входа можно найти в файле `inventory/group_vars/vkcloud/vault.yml`:

```console
admin/${vault_opensearch_users_admin_password}
```

## {heading(Портал администратора)[id=superadmin_checking]}

Для входа в Портал администратора используйте адрес, указанный в Техпаспорте, закладка «1. Требования к инфраструктуре», п.2.5b Список DNS записей, п.2 Веб-портал: интерфейс суперадминистратора. Также этот URL можно найти в переменной `superadmin_public_endpoint_domain` файла `inventory/group_vars/vkcloud/vars.yml`.

Логин / пароль для входа можно найти в файле `inventory/group_vars/vkcloud/vault.yml`:

```console
superadmin/${vault_iam_sync_user_password}
```

<err>

В {var(sys6)} должна существовать хоть одна группа пользователей (см. раздел {linkto(#keycloak_checking)[text=%text]}).

</err>

Создайте первый проект и назначьте группе пользователей доступ на проект (роль `mcs_co_owner`); инструкция по предоставлению доступа приведена в документе «Руководство администратора {var(sys2)}» (см. раздел «Предоставление доступа к проекту»).

## {heading(Keycloak)[id=keycloak_checking]}

Для входа в Keycloak используйте адрес, указанный в Техпаспорте, закладка «1. Требования к инфраструктуре», п.2.5b Список DNS записей, п.3 Портал управления доступом (Keycloak). Также этот URL можно найти в переменной `keycloak_public_endpoint_domain` файла `inventory/group_vars/vkcloud/vars.yml`.

Логин / пароль для входа можно найти в файле `inventory/group_vars/vkcloud/vault.yml`:

```console
admin/${vault_keycloak_password}
```

Если ранее был выполнен импорт пользователей и групп из внешних систем (например, Active Directory), убедитесь в наличии импортированных пользователей и групп в области безопасности (realm) `MCS`.

## {heading(Портал самообслуживания)[id=install_checking_portal_self_service]}

Для входа в Портал самообслуживания используйте адрес, указанный в Техпаспорте, закладка «1. Требования к инфраструктуре», п.2.5b Список DNS записей, п.1 Веб-портал: личный кабинет. Также это URL можно найти в переменной `openstack_public_endpoint_ip` файла `inventory/group_vars/vkcloud/vars.yml`.

Используйте логин / пароль пользователей, которым был предоставлен доступ к проекту через Портал администратора (см. раздел {linkto(#superadmin_checking)[text=%text]}). Если при подготовке файла конфигурации `minimal.yml`, в разделах `KBG` и `keycloak_test_users` были указаны тестовые пользователи, то можно воспользоваться ими для входа в Портал самообслуживания.

<!--- //== Проверка базовой функциональности {var(sys2)} -->

<!--- // не заполнено -->

<!--- // сделать ссылку на проверки ПМИ / документ целиком? -->

<!--- // == Запуск автотестов -->

<!--- // не заполнено -->