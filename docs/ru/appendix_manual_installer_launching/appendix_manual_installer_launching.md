# {appendix-heading(Ручной запуск инсталлятора)[id=appendix_manual_installer_launching; position=prefix]}

Установите компоненты {var(sys2)} в следующем порядке:

1. {linkto(#sys_install_manual_base)[text=%text]}
1. {linkto(#sys_install_manual_cepth)[text=%text]}
1. {linkto(#sys_install_manual_main)[text=%text]}
1. {linkto(#sys_install_manual_iam)[text=%text]}
1. {linkto(#sys_install_manual_core)[text=%text]}
1. {linkto(#sys_install_manual_iaas)[text=%text]}
1. {linkto(#sys_install_manual_paas)[text=%text]}

## {appendix-heading(Base)[id=sys_install_manual_base; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_base_installation; position=prefix]}

Чтобы установить Base, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s base
```

### {appendix-heading(Проверка)[id=sys_install_manual_base_checking; position=prefix]}

Чтобы проверить результат установки Base:

1. Подключитесь к любому серверу кроме Deploy, например, к контроллеру:

   ```console
   ssh cpn003
   ```

1. Проверьте синхронизацию времени:

   ```console
   chronyc sources
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   210 Number of sources = 1
     MS Name/IP address         Stratum Poll Reach LastRx Last sample
     ===============================================================================
     ^* 10.31.0.22                    3   8   377   130   -241us[ -264us] +/-   23ms
   ```
   {/caption}

1. Проверьте установку сервиса Consul:

   ```console
   consul catalog services
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   dashboard-metrics-scraper-kubernetes-dashboard
     elk
     haproxy
     kube-dns-kube-system
     kube-dns-upstream-kube-system
     kube-state-metrics-kube-system
     kubernetes-dashboard-headless-kubernetes-dashboard
     kubernetes-dashboard-kubernetes-dashboard
     kubernetes-default
     trove-rabbit-persistent
   ```
   {/caption}

1. Подключитесь к любому Controlplane-серверу:

   ```console
   ssh cpn003
   ```

1. Проверьте статус Public HAProxy:

   ```console
   systemctl status public_haproxy.service
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   public_haproxy.service - HAProxy Load Balancer
      ...
      Active: active (running) since Mon 2022-10-24 11:17:29 MSK; 1 day 7h ago
      ...
   ```
   {/caption}

1. Проверьте статус Private HAProxy:

   ```console
   systemctl status private_haproxy.service
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   private_haproxy.service - HAProxy Load Balancer
       ...
       Active: active (running)
       ...
   ```
   {/caption}

1. Подключитесь к RS-серверу:

   <warn>

   Если же в конфигурации отсутствуют RS-сервера, то перейдите к шагу 10.

   </warn>

   ```console
   ssh rs1
   ```

1. Проверьте статус сервиса bird:

   ```console
   systemctl status bird
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   bird.service - BIRD Internet Routing Daemon
       Loaded: loaded (/usr/lib/systemd/system/bird.service; enabled; vendor preset: disabled)
       Active: active (running)
       ...
   ```
   {/caption}

1. Проверьте работу сервиса маршрутизации Bird:

   ```console
   sudo birdcl show route
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   BIRD 1.6.4 ready.
     10.16.8.192/26     via 10.30.3.11 on eth0 [calico_c1 2022-10-24] * (100) [AS65433i]
     ...
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
 
1. Проверьте конфигурационный файл Kubernetes:

   ```console
   kubectl config view
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   apiVersion: v1
     clusters: null
     contexts: null
     current-context: ""
     kind: Config
     preferences: {}
     users: null
   ```
   {/caption}

1. Выведите все поды Kubernetes:

   ```console
   kubectl get pods
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME                                   READY   STATUS    RESTARTS   AGE
     consul-sync-catalog-7f48466df6-rk44n   1/1     Running   0          32h
   ```
   {/caption}

1. Подключитесь к Logging или Monitoring серверу:

   ```console
   ssh lm001
   ```
 
1. Проверьте контейнеры OpenSearch

   ```console
   sudo docker ps --format {{.Names}}
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   opensearch_dashboards
   opensearch
   ```
   {/caption}

1. Проверьте статус сервиса Kafka на подключенном сервере:

   ```console
   systemctl status kafka-<ИМЯ_СЕРВЕРА>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   kafka-lm001.service - Apache Kafka server kafka-lm001
      ...
      Active: active (running)
      ...
   ```
   {/caption}

1. Выведете список групп читателей в Kafka:

   ```console
   /srv/kafka/kafka-<ИМЯ_СЕРВЕРА>/kafka_2.13-2.6.0/bin/kafka-consumer-groups.sh --bootstrap-server <АДРЕС_MANAGEMENT_СЕТИ>:9092 --list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
     logstash_kube_main
     logstash_haproxy
     logstash_linux_system
     logstash_libvirtd
     logstash_iam
     logstash_dmesg
     logstash_openstack_main
   ```
   {/caption}

1. Проверьте статус сервиса logstash:

   ```console
   systemctl status logstash-<ИМЯ_СЕРВЕРА>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   logstash-lm001.service - Logstash node logstash-lm001
       ...
       Active: active (running)
       ...
   ```
   {/caption}

1. Проверьте статус сервиса logstash:

   ```console
   curl -XGET 'localhost:9600/?pretty'
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
    {
       "host" : "lm001",
       "version" : "7.8.0",
       "http_address" : "127.0.0.1:9600",
       "id" : "6f7f9146-f22e-41b5-bb91-b2697d5fb4a1",
       "name" : "lm001",
       "ephemeral_id" : "134f3b62-0da9-4aba-8307-8dfe1b60158c",
       "status" : "green",
       "snapshot" : false,
       "pipeline" : {
         "workers" : 2,
         "batch_size" : 125,
         "batch_delay" : 50
       },
       "build_date" : "2020-06-14T21:31:02+00:00",
       "build_sha" : "eb0e63abb332df668328ba540cea0f4dc7b5c892",
       "build_snapshot" : false
     }
   ```
   {/caption}

1. Подключитесь к любому Controlplane-серверу:

   ```console
   ssh cpn003
   ```

1. Проверьте сервис ZooKeeper:

   ```console
   echo ruok | nc localhost 2181
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
     imok
   ```
   {/caption}

## {appendix-heading(Ceph)[id=sys_install_manual_cepth; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_cepth_installation; position=prefix]}

Чтобы установить Ceph, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy -b ${ANSIBLE_DIR} -i ${INVENTORY_DIR}/vkcloud.yml -s ceph --ceph-cfg-path ${CEPH_CFG_PATH}    --ceph-path ${CEPH_ANSIBLE_PATH}
```

### {appendix-heading(Проверка)[id=sys_install_manual_cepth_checking; position=prefix]}

Чтобы проверить результат установки Ceph:

1. Зайдите на storage-ноду:

   ```console
   ssh cph1
   ```

1. Проверьте поднятые контейнеры:

   ```console
   sudo docker ps
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   CONTAINER ID        IMAGE                                                    COMMAND                  CREATED             STATUS              PORTS               NAMES
   769822d0870b        deploy001.local:5553/ceph/daemon:latest-octopus-zabbix   "/usr/bin/ceph-crash"    45 minutes ago      Up 45 minutes                           ceph-crash-csn001
   b8b0687444b1        deploy001.local:5553/ceph/daemon:latest-octopus-zabbix   "/opt/ceph-container…"   46 minutes ago      Up 46 minutes                           ceph-mds-csn001
   3e264bbc1bcf        deploy001.local:5553/ceph/daemon:latest-octopus-zabbix   "/opt/ceph-container…"   47 minutes ago      Up 47 minutes                           ceph-osd-0
   a677c29f69ee        deploy001.local:5553/ceph/daemon:latest-octopus-zabbix   "/opt/ceph-container…"   47 minutes ago      Up 47 minutes                           ceph-mgr-csn001
   28ecf2ad802f        deploy001.local:5553/ceph/daemon:latest-octopus-zabbix   "/opt/ceph-container…"   48 minutes ago      Up 48 minutes                           ceph-mon-csn001
   ```
   {/caption}

1. Проверьте состояние Ceph:

   ```console
   sudo docker exec -it ceph-mon-csn001 ceph -s
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   cluster:
   id:     5456e034-c7a6-4a7d-af66-1e95be8e50b1
   health: HEALTH_OK
   (muted: POOL_NO_REDUNDANCY)

     services:
       mon: 1 daemons, quorum csn001 (age 50m)
       mgr: csn001(active, since 47m)
       mds: cephfs:1 {0=csn001=up:active}
       osd: 1 osds: 1 up (since 48m), 1 in (since 48m)

     data:
       pools:   7 pools, 193 pgs
       objects: 22 objects, 2.8 KiB
       usage:   1.0 GiB used, 299 GiB / 300 GiB avail
       pgs:     193 active+clean
   ```
   {/caption}

<info>

Вывод команд проверки содержит примеры результатов. Значения в вашей системе могут отличаться.

</info>

## {appendix-heading(Main)[id=sys_install_manual_main; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_main_installation; position=prefix]}

Чтобы установить Main, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s main
```

### {appendix-heading(Проверка)[id=sys_install_manual_main_checking; position=prefix]}

Чтобы проверить результат установки Main:

1. Зайдите на Controlplane-сервер, являющийся куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Проверьте сервис Memcached.

   1. Получите список подов сервиса memcached:

      ```console
      kubectl -n memcached-vkcloud get pods -o wide
      ```
     
   1. Из полученного списка выберите IP-адрес любого пода и получите по нему статистику сервиса memcached:

      ```console
      echo stats | nc <ВЫБРАННЫЙ_IP_АДРЕС> 11211
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      CSTAT pid 1
        STAT uptime 46852
        STAT time 1666767662
        STAT version 1.4.39
        STAT libevent 2.0.21-stable
        STAT pointer_size 64
      ```
      {/caption}

1. Проверьте БД.

   1. Получите список всех БД:

      ```console
      systemctl | grep mariadb
      ```
     
   1. Подключитесь к БД:

      ```console
      sudo mysql -S /srv/mysql/nova/socket/nova.sock -u root
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      Welcome to the MariaDB monitor.  Commands end with ; or \g.
        Your MariaDB connection id is 12896
        Server version: 10.2.43-MariaDB-log MariaDB Server

        Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

        Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

        MariaDB [(none)]>
      ```
      {/caption}
   
   1. Проверьте статус прокси-сервера БД:

      ```console
      systemctl status proxysql
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      proxysql.service - High Performance Advanced Proxy for MySQL
          Loaded: loaded (/etc/systemd/system/proxysql.service; enabled; vendor preset: disabled)
          Active: active (running) since Tue 2022-10-25 21:38:37 MSK; 12h ago
      ```
      {/caption}

1. Проверьте сервис очередей RabbitMQ.

   1. Проверьте количество готовых подов (столбец READY):

      ```console
      kubectl -n rabbitmq get statefulset
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      NAME                  READY   AGE
        rabbitmq-ceilometer   3/3     12h
        rabbitmq-celery       3/3     12h
        rabbitmq-cinder       3/3     12h
        rabbitmq-gb           3/3     12h
        rabbitmq-heat         3/3     12h
        rabbitmq-katana       3/3     12h
        rabbitmq-magnum       3/3     12h
        rabbitmq-manila       3/3     12h
        rabbitmq-neutron      3/3     12h
        rabbitmq-nova         3/3     12h
      ```
      {/caption}
   
   1. Получите полный список подов RabbitMQ:

      ```console
      kubectl -n rabbitmq get pods
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
       NAME                    READY   STATUS    RESTARTS   AGE
        rabbitmq-ceilometer-0   1/1     Running   0          12h
        rabbitmq-ceilometer-1   1/1     Running   0          12h
        rabbitmq-ceilometer-2   1/1     Running   0          12h
        rabbitmq-celery-0       1/1     Running   0          12h
        rabbitmq-celery-1       1/1     Running   0          12h
        rabbitmq-celery-2       1/1     Running   0          12h
        rabbitmq-cinder-0       1/1     Running   0          12h
        rabbitmq-cinder-1       1/1     Running   0          12h
        ...
      ```
      {/caption}
   
   1. Из полученного списка выберите один из подов и получите по нему статистику:

      ```console
      kubectl -n rabbitmq exec -it <НАЗВАНИЕ_ПОДА> rabbitmqctl cluster_status
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      RABBITMQ_ERLANG_COOKIE env variable support is deprecated and will be REMOVED in a future version. Use the $HOME/.erlang.cookie file or the --erlang-cookie switch instead.
        Cluster status of node rabbit@rabbitmq-neutron-0.rabbitmq-neutron.rabbitmq.svc.kube ...
        Basics

        Cluster name: rabbit@rabbitmq-neutron-0.rabbitmq-neutron.rabbitmq.svc.kube

        Disk Nodes

        rabbit@rabbitmq-neutron-0.rabbitmq-neutron.rabbitmq.svc.kube
        rabbit@rabbitmq-neutron-1.rabbitmq-neutron.rabbitmq.svc.kube
        rabbit@rabbitmq-neutron-2.rabbitmq-neutron.rabbitmq.svc.kube

        Running Nodes

        rabbit@rabbitmq-neutron-0.rabbitmq-neutron.rabbitmq.svc.kube
        rabbit@rabbitmq-neutron-1.rabbitmq-neutron.rabbitmq.svc.kube
        rabbit@rabbitmq-neutron-2.rabbitmq-neutron.rabbitmq.svc.kube
        ...
      ```
      {/caption}

1. Проверьте сервис RABBIT_PERSISTENT:

   ```console
   sudo docker exec rabbit_persistent rabbitmqctl cluster_status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   Cluster status of node rabbit@cpn003 ...
     Basics

     Cluster name: trove_rabbit_persistent

     Disk Nodes

     rabbit@cpn001
     rabbit@cpn002
     rabbit@cpn003

     Running Nodes

     rabbit@cpn001
     rabbit@cpn002
     rabbit@cpn003
   ```
   {/caption}

1. Проверьте статус хранилища ETCD:

   ```console
   etcdctl --endpoints=localhost:22379 --write-out=table endpoint status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   |    ENDPOINT     |        ID        | VERSION | DB SIZE | IS LEADER | IS LEARNER | RAFT TERM | RAFT INDEX | RAFT APPLIED INDEX | ERRORS |
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   | localhost:22379 | 4c4ac234a21a8a2b |   3.4.7 |   20 kB |     false |      false |        54 |      27905 |              27905 |        |
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   ```
   {/caption}

1. Проверьте сервис мониторинга Zabbix.

   1. Подключитесь к узлу мониторинга:

      ```console
      ssh lm001
      ```
    
   1. Проверьте состояние сервера Zabbix:

      ```console
      systemctl status zabbix-server
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      zabbix-server.service - Zabbix Server
          Loaded: loaded (/usr/lib/systemd/system/zabbix-server.service; enabled; vendor preset: disabled)
          Active: active (running)
      ```
      {/caption}

## {appendix-heading(IAM)[id=sys_install_manual_iam; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_iam_installation; position=prefix]}

Чтобы установить IAM, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s iam
```

#### {appendix-heading(Проверка)[id=sys_install_manual_iam_checking; position=prefix]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/50 -->

Чтобы проверить результат установки IAM:

1. Получите пароль из переменной `vault_keycloak_password`, которая задана в файле `${INVENTORY_DIR}/vkcloud/group_vars/vkcloud/vault.yml`.
1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Подключитесь к поду KeyCloak:

   ```console
   kubectl -n keycloak-vkcloud exec vk-keycloak-0 bash -it

   /opt/jboss/keycloak/bin/kcadm.sh config credentials --server http://localhost:8080/auth --realm master --user admin
   ```

1. Введите пароль из переменной `vault_keycloak_password`.
1. Получите данные о состоянии сервера:

   ```console
   /opt/jboss/keycloak/bin/kcadm.sh get serverinfo
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   ...
       SEND_VERIFY_EMAIL", "SEND_VERIFY_EMAIL_ERROR", "TOKEN_EXCHANGE", "TOKEN_EXCHANGE_ERROR", "UNREGISTER_NODE", "UNREGISTER_NODE_ERROR", "UPDATE_CONSENT", "UPDATE_CONSENT_ERROR", "UPDATE_EMAIL", "UPDATE_EMAIL_ERROR", "UPDATE_PASSWORD", "UPDATE_PASSWORD_ERROR", "UPDATE_PROFILE", "UPDATE_PROFILE_ERROR", "UPDATE_TOTP", "UPDATE_TOTP_ERROR", "USER_INFO_REQUEST", "USER_INFO_REQUEST_ERROR", "VALIDATE_ACCESS_TOKEN", "VALIDATE_ACCESS_TOKEN_ERROR", "VERIFY_EMAIL", "VERIFY_EMAIL_ERROR" ],
           "resourceType" : [ "AUTHENTICATOR_CONFIG", "AUTHORIZATION_POLICY", "AUTHORIZATION_RESOURCE", "AUTHORIZATION_RESOURCE_SERVER", "AUTHORIZATION_SCOPE", "AUTH_EXECUTION", "AUTH_EXECUTION_FLOW", "AUTH_FLOW", "CLIENT", "CLIENT_INITIAL_ACCESS_MODEL", "CLIENT_ROLE", "CLIENT_ROLE_MAPPING", "CLIENT_SCOPE", "CLIENT_SCOPE_MAPPING", "CLUSTER_NODE", "COMPONENT", "CUSTOM", "GROUP", "GROUP_MEMBERSHIP", "IDENTITY_PROVIDER", "IDENTITY_PROVIDER_MAPPER", "PROTOCOL_MAPPER", "REALM", "REALM_ROLE", "REALM_ROLE_MAPPING", "REALM_SCOPE_MAPPING", "REQUIRED_ACTION", "USER", "USER_FEDERATION_MAPPER", "USER_FEDERATION_PROVIDER", "USER_LOGIN_FAILURE", "USER_SESSION" ]
         }
       }
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Проверьте статусы сервисов IAM:

   1. Breeze:

      ```console
      echo 'box.info.status' | sudo tarantoolctl eval breeze_03
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      connected to unix/:/var/run/tarantool/breeze_03.control
        ---
        - running
        ...
      ```
      {/caption}
   
   1. Apex_Breeze:

      ```console
      echo 'box.info.status' | sudo tarantoolctl eval apex_breeze_03
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      connected to unix/:/var/run/tarantool/apex_breeze_03.control
        ---
        - running
        ...
      ```
      {/caption}
   
   1. Dusk:

      ```console
      echo 'box.info.status' | sudo tarantoolctl eval dusk_03
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      connected to unix/:/var/run/tarantool/dusk_03.control
        ---
        - running
        ...
      ```
      {/caption}

1. Просмотрите пользователей:

   ```console
   echo 'box.space.users:select()' | sudo tarantoolctl eval breeze_03
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   connected to unix/:/var/run/tarantool/breeze_03.control
     ---
     - - ['52e5f673a24f4462994cb73df84d0a57', 2746600586, 'superadmin', 'users', 1666779781.7184,
         1666779781.7184, true, '', 0, {'phone': true, 'email': true}, {'keycloack_sync': true},
         true]
       - ['a35e510fcbc340ceaf5e8811566e8066', 2300553501, 'odmin@vk.team', 'users', 1666779781.7129,
         1666779781.7129, true, '', 0, {'phone': true, 'email': true}, {'keycloack_sync': true},
         true]
       - ['ea1efb5835fa427288b5df1a0e2a9427', 2829308088, 'proj2@vk.team', 'users', 1666779781.716,
         1666779781.716, true, '', 0, {'phone': true, 'email': true}, {'keycloack_sync': true},
         true]
       - ['ef158c5586b447f492e05263dce30ff7', 2177923669, 'proj1@vk.team', 'users', 1666779781.7149,
         1666779781.7149, true, '', 0, {'phone': true, 'email': true}, {'keycloack_sync': true},
         true]
       - ['f77518ef345c4cd7b3690af4ca6a4edb', 1432812437, 'iam', 'users', 1666779857.4096,
         1666779857.4096, true, '', 0, {'phone': true, 'email': true}, {}, null]
     ...
   ```
   {/caption}

## {appendix-heading(Core)[id=sys_install_manual_core; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_core_installation; position=prefix]}

Чтобы установить Core, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s core
```

#### {appendix-heading(Проверка)[id=sys_install_manual_core_checking; position=prefix]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/51 -->

Чтобы проверить результат установки Core:

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
   
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i

   . openrc.sh
   ```
   
1. Проверьте наличие пользователей:

   ```console
   openstack user list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----------------------------------+-----------+
   | ID                               | Name      |
   +----------------------------------+-----------+
   | 25d691a195684e6c875edeb940e4f329 | neutron   |
   | 30ec3d69d40747018054e68f64ce9ee6 | nova      |
   | 4da084ae9e7844e5891e98438fb22797 | cinder    |
   | 4ff1cfa3ef7442ce91991df67c7c14ff | barbican  |
   | 70638cc02a7a4269835f1abf00c4bd50 | glance    |
   | ba8b626432a54530b80436d661d7db86 | katana    |
   | cfbbe7cce2ff4e839c1b7b4374de21ca | admin     |
   | f151ca96325c47bebfbc5f36048bd858 | placement |
   +----------------------------------+-----------+
   ```
   {/caption}

1. Проверьте создание токена для пользователя `admin`:

   ```console
   openstack token issue
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +------------+-------------------------------------------+
   | Field      | Value                                     |
   +------------+-------------------------------------------+
   | expires    | 2022-10-28T15:54:18+0000                  |
   | id         | gAAAAA.....r-                             |
   |            | w5s......zOne3Jdjto                       |
   | project_id | e01b26b84caa463f9c1691720fba5d53          |
   | user_id    | cfbbe7cce2ff4e839c1b7b4374de21ca          |
   +------------+-------------------------------------------+
   ```
   {/caption}

1. Создайте тестовый секрет:

   ```console
   openstack secret store
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +---------------+-------------------------------------------------------------------------------------------------+
   | Field         | Value                                                                                           |
   +---------------+-------------------------------------------------------------------------------------------------+
   | Secret href   | https://overcloud.private.infra.devmail.ru:9311/v1/secrets/f6082920-abfd-4773-a311-fb8338859cec |
   | Name          | None                                                                                            |
   | Created       | 2022-10-28 14:58:16+00:00                                                                       |
   | Status        | ACTIVE                                                                                          |
   | Content types | None                                                                                            |
   | Algorithm     | aes                                                                                             |
   | Bit length    | 256                                                                                             |
   | Secret type   | opaque                                                                                          |
   | Mode          | cbc                                                                                             |
   | Expiration    | None                                                                                            |
   +---------------+-------------------------------------------------------------------------------------------------+
   ```
   {/caption}

1. Проверьте, что список CA-сертификатов не пустой:

   ```console
   openstack ca list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +---------------------+-----------+--------------------+----------------+----------------+--------+---------------------+--------------+----------------+
   | CA href             | Name      | Description        | Created        | Updated        | Status | Plugin Name         | Plugin CA ID | Expiration     |
   +---------------------+-----------+--------------------+----------------+----------------+--------+---------------------+--------------+----------------+
   | https://overcloud.p | Simple CA | Certificate        | 2022-10-27     | 2022-10-28     | ACTIVE | barbican.plugin.sim | Simple CA    | 2022-10-29     |
   | rivate.infra.devmai |           | Authority - Simple | 06:35:08+00:00 | 16:14:16+00:00 |        | ple_certificate_man |              | 16:14:16+00:00 |
   | l.ru:9311/v1/cas    |           | CA                 |                |                |        | ager.SimpleCertific |              |                |
   | /424acbaa-6b8e-46af |           |                    |                |                |        | atePlugin           |              |                |
   | -b633-7235d88d0c31  |           |                    |                |                |        |                     |              |                |
   +---------------------+-----------+--------------------+----------------+----------------+--------+---------------------+--------------+----------------+
   ```
   {/caption}

1. Проверьте, что список типов диска не пустой:

   ```console
   openstack volume type list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+------+-----------+
   | ID                                   | Name | Is Public |
   +--------------------------------------+------+-----------+
   | e8ef1421-f258-4dad-b9b2-5f921140974f | ceph | True      |
   +--------------------------------------+------+-----------+
   ```
   {/caption}

1. Проверьте что список правил QoS для сети не пустой:

   ```console
   openstack volume qos list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+------+----------+--------------+---------------------------------------------------------------------+
   | ID                                   | Name | Consumer | Associations | Properties                                                          |
   +--------------------------------------+------+----------+--------------+---------------------------------------------------------------------+
   | d6573c1b-1238-479c-9e9d-45e4917ce5c3 | ceph | both     | ceph         | cache_mode='none', read_iops_sec_per_gb='30',                       |
   |                                      |      |          |              | read_iops_sec_per_gb_max='16000', read_iops_sec_per_gb_min='1000',  |
   |                                      |      |          |              | write_iops_sec_per_gb='15', write_iops_sec_per_gb_max='8000',       |
   |                                      |      |          |              | write_iops_sec_per_gb_min='500'                                     |
   +--------------------------------------+------+----------+--------------+---------------------------------------------------------------------+
   ```
   {/caption}

1. Подключитесь к Deploy-ноде:

   ```console
   ssh deploy
   ```
  
1. Получите пароль для Katana:

   ```console
   grep katana inventory/vkcloud/group_vars/vkcloud/vault.yml
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   ...
       password: <PASSWORD> # It's password used for access to katana (web) - "katana/{{ vault_katana.openstack.password }}"
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
  
1. Получите IP-адрес Katana

   ```console
   kubectl -n sre-vkcloud get endpoints | grep nginx
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   katana-nginx-headless               10.220.1.20:80,10.220.1.84:80   33h
   ```
   {/caption}

1. Запросите у сервиса Katana статус:

   ```console
   curl -u katana:dd02c15e52ab74d79a40 10.220.1.20/status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
    {"status": true}
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
   
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i

   . openrc.sh
   ```
   
1. Проверьте наличие гипервизоров:

   ```console
   openstack hypervisor list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----+---------------------+-----------------+------------+-------+
   | ID | Hypervisor Hostname | Hypervisor Type | Host IP    | State |
   +----+---------------------+-----------------+------------+-------+
   |  2 | kcn002              | QEMU            | 10.30.3.15 | down  |
   |  5 | kcn001              | QEMU            | 10.30.3.14 | down  |
   +----+---------------------+-----------------+------------+-------+
   ```
   {/caption}

1. Проверьте, что список агрегаторов сети не пустой:

   ```console
   openstack aggregate list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----+------+-------------------+
   | ID | Name | Availability Zone |
   +----+------+-------------------+
   |  2 | AZ1  | AZ1               |
   +----+------+-------------------+
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
  
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i

   . openrc.sh
   ```
  
1. Выведете список всех сетей. Команда должна вывести пустой список:

   ```console
   openstack network list
   ```
 
1. Создайте сеть:

   ```console
   openstack network create net-test
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +---------------------------+--------------------------------------+
   | Field                     | Value                                |
   +---------------------------+--------------------------------------+
   | admin_state_up            | UP                                   |
   | availability_zone_hints   |                                      |
   | availability_zones        |                                      |
   | created_at                | 2022-10-28T18:17:46Z                 |
   | description               |                                      |
   | dns_domain                | None                                 |
   | id                        | fe9dc7f1-08ec-4a46-98c0-04047f6c4f21 |
   | ipv4_address_scope        | None                                 |
   | ipv6_address_scope        | None                                 |
   | is_default                | None                                 |
   | mtu                       | 1400                                 |
   | name                      | net-test                             |
   | port_security_enabled     | True                                 |
   | project_id                | e01b26b84caa463f9c1691720fba5d53     |
   | provider:network_type     | vxlan                                |
   | provider:physical_network | None                                 |
   | provider:segmentation_id  | 9                                    |
   | qos_policy_id             | None                                 |
   | revision_number           | 4                                    |
   | router:external           | Internal                             |
   | segments                  | None                                 |
   | shared                    | False                                |
   | status                    | ACTIVE                               |
   | subnets                   |                                      |
   | updated_at                | 2022-10-28T18:17:46Z                 |
   +---------------------------+--------------------------------------+
   ```
   {/caption}

1. Выведете список всех сетей. Команда должна вывести список, где будет присутствовать ранее созданная сеть:

   ```console
   openstack network list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+----------+---------+
   | ID                                   | Name     | Subnets |
   +--------------------------------------+----------+---------+
   | fe9dc7f1-08ec-4a46-98c0-04047f6c4f21 | net-test |         |
   +--------------------------------------+----------+---------+
   ```
   {/caption}

1. Удалите ранее созданную сеть. Команда должна отработать без ошибок:

   ```console
   openstack network delete net-test
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+----------+---------+
   | ID                                   | Name     | Subnets |
   +--------------------------------------+----------+---------+
   | fe9dc7f1-08ec-4a46-98c0-04047f6c4f21 | net-test |         |
   +--------------------------------------+----------+---------+
   ```
   {/caption}

1. Выведете список всех сетей. Команда должна вывести список, где не будет присутствовать ранее созданная сеть:

   ```console
   openstack network list
   ```
  
1. Выведете список всех образов:

   ```console
   openstack image list
   ```
   
1. Создайте тестовый образ:

   ```console
   openstack image create image-test
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +------------------+------------------------------------------------------+
   | Field            | Value                                                |
   +------------------+------------------------------------------------------+
   | checksum         | None                                                 |
   | container_format | bare                                                 |
   | created_at       | 2022-10-28T18:21:11Z                                 |
   | disk_format      | raw                                                  |
   | file             | /v2/images/4d3afeba-e7e2-4a08-9190-e3dac8ac5352/file |
   | id               | 4d3afeba-e7e2-4a08-9190-e3dac8ac5352                 |
   | min_disk         | 0                                                    |
   | min_ram          | 0                                                    |
   | name             | image-test                                           |
   | owner            | e01b26b84caa463f9c1691720fba5d53                     |
   | properties       | locations='[]'                                       |
   | protected        | False                                                |
   | schema           | /v2/schemas/image                                    |
   | size             | None                                                 |
   | status           | queued                                               |
   | tags             |                                                      |
   | updated_at       | 2022-10-28T18:21:11Z                                 |
   | virtual_size     | None                                                 |
   | visibility       | shared                                               |
   +------------------+------------------------------------------------------+
   ```
   {/caption}

1. Выведете список всех образов. В списке должен присутствовать ранее созданный образ:

   ```console
   openstack image list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+------------+--------+
   | ID                                   | Name       | Status |
   +--------------------------------------+------------+--------+
   | 4d3afeba-e7e2-4a08-9190-e3dac8ac5352 | image-test | queued |
   +--------------------------------------+------------+--------+
   ```
   {/caption}

1. Удалите ранее созданный образ. Команда должна отработать без ошибок:

   ```console
   openstack image delete image-test
   ```
   
1. Выведите список всех образов. В списке не должно быть ранее созданного образа:

   ```console
   openstack image list
   ```

## {appendix-heading(IaaS)[id=sys_install_manual_iaas; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_iaas_installation; position=prefix]}

Чтобы установить IaaS, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s iaas
```

### {appendix-heading(Проверка)[id=sys_install_manual_iaas_checking; position=prefix]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/52 -->

Чтобы проверить результат установки IaaS:

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
   
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i
   . openrc.sh
   ```
   
1. Проверьте список сервисов Manila:

   ```console
   manila service-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----+------------------+-------------+------+---------+-------+----------------------------+
   | Id | Binary           | Host        | Zone | Status  | State | Updated_at                 |
   +----+------------------+-------------+------+---------+-------+----------------------------+
   | 3  | manila-scheduler | cpn001      | AZ1  | enabled | up    | 2022-10-29T10:31:03.000000 |
   | 6  | manila-scheduler | cpn003      | AZ1  | enabled | up    | 2022-10-29T10:31:12.000000 |
   | 9  | manila-scheduler | cpn002      | AZ1  | enabled | up    | 2022-10-29T10:31:03.000000 |
   | 12 | manila-share     | cpn001@ceph | AZ1  | enabled | up    | 2022-10-29T10:31:08.000000 |
   | 15 | manila-share     | cpn003@ceph | AZ1  | enabled | up    | 2022-10-29T10:31:06.000000 |
   | 18 | manila-share     | cpn002@ceph | AZ1  | enabled | up    | 2022-10-29T10:31:04.000000 |
   +----+------------------+-------------+------+---------+-------+----------------------------+
   ```
   {/caption}

1. Проверьте доступные пулы для выделения ресурсов на создание хранилища:

   ```console
   manila pool-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +------------------+--------+---------+------+
   | Name             | Host   | Backend | Pool |
   +------------------+--------+---------+------+
   | cpn001@ceph#ceph | cpn001 | ceph    | ceph |
   | cpn002@ceph#ceph | cpn002 | ceph    | ceph |
   | cpn003@ceph#ceph | cpn003 | ceph    | ceph |
   +------------------+--------+---------+------+
   ```
   {/caption}

1. Проверьте все дополнительные конфигурации:

   ```console
   manila extra-specs-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+--------------------+-------------------------------------------+
   | ID                                   | Name               | all_extra_specs                           |
   +--------------------------------------+--------------------+-------------------------------------------+
   | b1aa5e73-ff63-4d07-8c02-1d4d0d3ad74f | default_share_type | create_share_from_snapshot_support : True |
   |                                      |                    | snapshot_support : True                   |
   |                                      |                    | driver_handles_share_servers : True       |
   +--------------------------------------+--------------------+-------------------------------------------+
   ```
   {/caption}

1. Проверьте все доступные зоны:

   ```console
   openstack loadbalancer availabilityzone list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +------+--------------------------------------+---------+
   | name | availability_zone_profile_id         | enabled |
   +------+--------------------------------------+---------+
   | AZ1  | 7fe03e65-ccec-4211-b387-339cd0d018d6 | True    |
   +------+--------------------------------------+---------+
   ```
   {/caption}

1. Проверьте список балансировщиков нагрузки:

   ```console
   openstack loadbalancer provider list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +---------+-------------------------------------------------+
   | name    | description                                     |
   +---------+-------------------------------------------------+
   | amphora | The Octavia Amphora driver.                     |
   | octavia | Deprecated alias of the Octavia Amphora driver. |
   +---------+-------------------------------------------------+
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Получите адрес Front:

   ```console
   frontIP=$(kubectl get -n mcs-front-vkcloud pods -l=app.kubernetes.io/instance=mcs -o=custom-columns='IP:.status.podIP' --no-headers | head -n 1)

   echo $frontIP
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   10.220.1.26
   ```
   {/caption}

1. Выполните запрос на Front, чтобы убедиться, что он отвечает на запросы:

   ```console
   curl $frontIP/app
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   <!doctype html><html lang="ru"><head><title>Личный кабинет VK Cloud</title><meta charset="utf-8"/><meta http-equiv="X-UA-Compatible" content="IE=edge"/><meta name="robots" c
     ontent="noindex,nofollow"/><meta name="viewport" content="width=1280"/><meta name="format-detection" content="email=no"/><meta name="theme-color" content="#ffffff"/><meta na
     me="msapplication-TileColor" content="#060540"/><meta name="description" content="Полный доступ ко всем облачным сервисам: Виртуальные серверы, S3 - совместимое хранилище, б
     азы данных, кластеры Kubernetes, большие данные, ML."/><meta name="keywords" content="s3,hotbox,icebox,backup,архив,infra,openstack,cloud,storge,облако,b2b"/><link rel="shor
     tcut icon" type="image/x-icon" href="/private/static/6ce1562b/favicon.ico" data-react-helmet="true"/><link rel="icon" type="image/png" sizes="32x32" href="/private/static/6c
     e1562b/favicon-32x32.png" data-react-helmet="true"/><link rel="icon" type="image/png" sizes="16x16" href="/private/static/6ce1562b/favicon-16x16.png" data-react-helmet="true
     ...
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Получите адрес price-api и выведите его:

   ```console
   PRICE_API=$(sudo netstat -tln | grep -m1 3112 | awk '{print $4}')

   echo $PRICE_API
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   10.30.4.5:3112
   ```
   {/caption}

1. Получите ответ с доступными api-эндпоинтами, чтобы убедиться, что биллинг отвечает на запросы:

   ```console
   curl $PRICE_API/v1/
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   ["resource_types", "units", "calculators", "rules", "plans"]
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, на котором установлена служба scrooge-billing:

   ```console
   ssh cpn001
   ```
  
1. Зафиксируйте время последнего запуска биллинга:

   ```console
   systemctl status scrooge-billing
   ```
 
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   scrooge-billing.service - Scrooge Billing script
       ...
       Active: inactive (dead) since Mon 2022-10-31 09:04:33 MSK; 1min 26s ago
   ```
   {/caption}

1. Запустите пересчет биллинга:

   ```console
   systemctl start scrooge-billing
   ```

   Запуск должен отработать без ошибок.

1. Проверьте измененное время запуска биллинга:

   ```console
   systemctl status scrooge-billing
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   scrooge-billing.service - Scrooge Billing script
       ...
       Active: inactive (dead) since Mon 2022-10-31 09:06:10 MSK; 1s ago
   ```
   {/caption}

## {appendix-heading(PaaS)[id=sys_install_manual_paas; position=prefix]}

### {appendix-heading(Установка)[id=sys_install_manual_paas_installation; position=prefix]}

Чтобы установить PaaS, выполните команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy    -b    ${ANSIBLE_DIR}    -i ${INVENTORY_DIR}/vkcloud.yml    -s paas
```

### {appendix-heading(Проверка)[id=sys_install_manual_paas_checking; position=prefix]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/53 -->

Чтобы проверить результат установки PaaS:

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
   
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i

   . openrc.sh
   ```
   
1. Получите список эндпоинтов Trove:

   ```console
   openstack endpoint list --service trove --interface internal
   ```
   
1. Убедитесь, что полученный эндпоинт отвечает на запросы:

   ```console
   curl <ЭНДПОИНТ_TROVE>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   {"versions": [{"id": "v1.0", "status": "CURRENT", "updated": "2012-08-01T00:00:00Z", "links": [{"rel": "self", "href": "http://internal.private.infra.devmail.ru:8779/v1.0/"}]}]}
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, который является куб-мастером:

   ```console
   ssh cpn003
   ```
   
1. Выполните команду для проверки сервиса Karboii:

   ```console
   kubectl -n paas-vkcloud get pods -o wide | grep karboii
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   karboii-karti-api-dbd7c8b9f-4r27f                            1/1     Running   0          11h     10.220.1.233   cpn003   <none>           <none>
     karboii-karti-api-dbd7c8b9f-jff74                            1/1     Running   0          11h     10.220.1.38    cpn002   <none>           <none>
     ...
   ```
   {/caption}

1. Подключитесь к Controlplane-серверу, на котором находится bash-скрипт `openrc.sh`:

   ```console
   ssh cpn001
   ```
  
1. Переключитесь на пользователя `root` и выполните bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```console
   sudo -i

   . openrc.sh
   ```
   
1. Убедитесь что список кластеров Magnum не пустой:

   ```console
   magnum cluster-template-list
   ```
   
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+-------------------------------------------+
   | uuid                                 | name                                      |
   +--------------------------------------+-------------------------------------------+
   | 5405db84-5e79-4058-8951-afd734ea97b7 | Kubernetes-almalinux-v1.22.6-mcs.external |
   +--------------------------------------+-------------------------------------------+
   ```
   {/caption}

1. Убедитесь, что список сервисов Magnum не пустой:

   ```console
   magnum service-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----+--------------+-----------------+-------+----------+-----------------+---------------------------+---------------------------+
   | id | host         | binary          | state | disabled | disabled_reason | created_at                | updated_at                |
   +----+--------------+-----------------+-------+----------+-----------------+---------------------------+---------------------------+
   | 2  | 10.220.1.45  | magnum-periodic | up    |          | -               | 2022-10-30T21:06:07+00:00 | 2022-10-31T20:50:10+00:00 |
   | 5  | 10.220.1.236 | magnum-periodic | up    |          | -               | 2022-10-30T21:06:34+00:00 | 2022-10-31T20:50:23+00:00 |
   +----+--------------+-----------------+-------+----------+-----------------+---------------------------+---------------------------+
   ```
   {/caption}

1. Проверьте статистику Magnum:

   ```console
   magnum stats-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +----------+-------+
   | Property | Value |
   +----------+-------+
   | clusters | 0     |
   | nodes    | 0     |
   +----------+-------+
   ```
   {/caption}

1. Проверьте списки образов, так как одной из функций роли postdeploy является загрузка образов:

   ```console
   openstack image list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   +--------------------------------------+---------------------------------------------------+--------+
   | ID                                   | Name                                              | Status |
   +--------------------------------------+---------------------------------------------------+--------+
   | a2922ba5-e78d-4f0b-9503-cd28ee8ee40e | Almalinux-8-v1.22.6-mcs.8-private-magnum-03082022 | active |
   | 95ab409e-e1b0-4791-97ba-ea5ff2cc5a43 | CentOS-7.9-22082022                               | active |
   | d23b6c48-0e19-4465-b7a2-9d5b93df9cdb | CentOS-7.9-Marketplace-Basic                      | active |
   | adc1d014-450b-4d62-8c1e-47d71382ae10 | Clickhouse-20--1.12.19--2022-02-22_01-14-44       | active |
   | 09c9fe67-4a6d-41b0-b2d9-d28f15c02ef4 | MongoDB-v4dot0--1.12.21--2022-03-18_10-15-48      | active |
   | 9d020809-db21-4e66-9739-b78b2e716886 | MySQL-v5dot7--1.12.14--2021-11-25_06-42-20        | active |
   | 380235f7-5504-40a1-8f0a-09afd9c240aa | PostgreSQL-12--1.12.23--2022-04-20_10-57-50       | active |
   | f485c6f5-3687-46b2-ab31-c1e77ed2e603 | Redis-5--1.12.12--2021-11-10_05-47-15             | active |
   | 14251f6a-7b1f-46de-bc0f-fcc033e7b52f | Ubuntu-22.04-202208                               | active |
   | b0a08bae-8da5-4940-9c34-28965aa7537e | amphora-x64-haproxy-202110110805.gitf2ca0ca2      | active |
   | cf9dd0ab-1067-4085-bcb2-57d043ab478c | cirros-0.5.1-x86_64                               | active |
   | 0aaaaacd-9cd1-4540-bf77-0ef8d9cef855 | manila-service-image-20220426                     | active |
   +--------------------------------------+---------------------------------------------------+--------+
   ```
   {/caption}
