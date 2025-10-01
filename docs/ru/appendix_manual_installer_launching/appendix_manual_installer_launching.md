# {heading(Ручной запуск инсталлятора)[id=appendix_manual_installer_launching]}

Установите компоненты {var(sys2)} в следующем порядке:

1. {linkto(#sys_install_manual_base)[text=%text]}
1. {linkto(#sys_install_manual_cepth)[text=%text]}
1. {linkto(#sys_install_manual_main)[text=%text]}
1. {linkto(#sys_install_manual_iam)[text=%text]}
1. {linkto(#sys_install_manual_core)[text=%text]}
1. {linkto(#sys_install_manual_iaas)[text=%text]}
1. {linkto(#sys_install_manual_postdeploy)[text=%text]}

{ifdef(box)}
1. {linkto(#sys_install_manual_paas)[text=%text]}
{/ifdef}

## {heading(Base)[id=sys_install_manual_base]}

### {heading(Установка)[id=appendix_manual_install]}

Чтобы установить Base, выполните команду:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s base \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

### {heading(Проверка)[id=appendix_manual_check]}

Чтобы проверить результат установки Base:

1. Подключитесь к любому узлу, кроме деплой-ноды, например, к управляющему: `ssh cpn003`.
1. Проверьте синхронизацию времени: `chronyc sources`.

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   MS Name/IP address         Stratum Poll Reach LastRx Last sample
   ===============================================================================
   ^* 10.235.100.1                  3  10   377   962    +95us[ +132us] +/-   25ms
   ```
   {/caption}
1. Проверьте установку сервиса Consul:

   ```bash
   $ consul catalog services
   ```
   {ifndef(box)}
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   consul
   dashboard-metrics-scraper-kubernetes-dashboard
   elk
   haproxy
   kafka-elk
   kube-dns-kube-system
   kube-dns-upstream-kube-system
   kube-state-metrics-kube-system
   kubelet-cadvisor-metrics
   kubernetes-dashboard-headless-kubernetes-dashboard
   kubernetes-dashboard-kubernetes-dashboard
   kubernetes-default
   ```
   {/caption}
   {/ifndef}

   {ifdef(box)}
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   barbican
   consul
   dashboard-metrics-scraper-kubernetes-dashboard
   elk
   haproxy
   kafka-elk
   kube-dns-kube-system
   kube-dns-upstream-kube-system
   kube-state-metrics-kube-system
   kubelet-cadvisor-metrics
   kubernetes-dashboard-headless-kubernetes-dashboard
   kubernetes-dashboard-kubernetes-dashboard
   kubernetes-default
   trove-rabbit-persistent
   ```
   {/caption}
   {/ifdef}

1. Подключитесь к любому управляющему узлу: `ssh cpn003`.
1. Проверьте статус Public HAProxy:

   ```bash
   $ systemctl status public_haproxy.service
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   public_haproxy.service - HAProxy Load Balancer
        Loaded: loaded (/etc/systemd/system/public_haproxy.service; enabled; vendor preset: disa>
       Drop-In: /etc/systemd/system/public_haproxy.service.d
                └─limits.conf
        Active: active (running) since Fri 2023-10-27 18:24:20 MSK; 5h 3min ago
       ...
   ```
   {/caption}
1. Проверьте статус Private HAProxy:

   ```bash
   $ systemctl status private_haproxy.service
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   private_haproxy.service - HAProxy Load Balancer
        Loaded: loaded (/etc/systemd/system/private_haproxy.service; enabled; vendor preset: dis>
       Drop-In: /etc/systemd/system/private_haproxy.service.d
                └─limits.conf
        Active: active (running) since Fri 2023-10-27 18:34:48 MSK; 4h 53min ago
       ...
   ```
   {/caption}
1. Подключитесь к RS-серверу: `ssh rs1`.

   <warn>

   Если в конфигурации отсутствуют RS-сервера, перейдите к шагу 10.

   </warn>
1. Проверьте статус сервиса gobgpd:

   ```bash
   $ systemctl status gobgpd
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   gobgpd.service - GoBGP Routing Daemon
        Loaded: loaded (/usr/lib/systemd/system/gobgpd.service; enabled; vendor preset: disabled)
        Active: active (running) since Fri 2023-10-27 18:35:27 MSK; 4h 52min ago
       ...
   ```
   {/caption}
1. Проверьте работу сервиса gobgp:

   ```bash
   $ gobgp neighbor
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   Peer           AS  Up/Down State       |#Received  Accepted
   10.30.3.12  65433 04:45:00 Establ      |        3         3
   10.30.3.11  65433 04:44:37 Establ      |        3         3
   10.30.3.13  65433 04:42:05 Establ      |        3         3
   10.30.3.112 65433 04:53:49 Establ      |        6         6
   10.30.3.111 65433 04:53:41 Establ      |        6         6
   10.30.3.113 65433 04:53:28 Establ      |        6         6
   10.30.3.22  65431 04:54:13 Establ      |       19        19
   ```
   {/caption}
1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Проверьте конфигурационный файл Kubernetes:

   ```bash
   $ sudo kubectl config view
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   apiVersion: v1
   clusters:
   - cluster:
       certificate-authority: /etc/kubernetes/pki/ca.crt
       server: https://internal.private.infra.devmail.ru:6443
     name: kube
   contexts:
   - context:
       cluster: kube
       user: admin
     name: default
   current-context: default
   kind: Config
   preferences: {}
   users:
   - name: admin
     user:
       client-certificate: /etc/kubernetes/pki/admin.crt
       client-key: /etc/kubernetes/pki/admin.key
   ```
   {/caption}
1. Выведите все поды Kubernetes:

   ```bash
   $ sudo kubectl get pods -A
   ```
   {caption(Пример ожидаемого результата (все сервисы в статусе Running и в Ready "1/1"))[align=left;position=above]}
   ```bash
   NAMESPACE     NAME                                    READY  STATUS   RESTARTS  AGE
   default       consul-sync-catalog-7c996b7f65-kkz2l    1/1    Running  0         4h46m
   kube-system   calico-kube-controllers-dbdc4b86-drczd  1/1    Running  0         4h47m
   kube-system   calico-node-2xpqt                       1/1    Running  0         4h47m
   kube-system   calico-node-ffzn4                       1/1    Running  0         4h47m
   ...
   ```
   {/caption}
1. Подключитесь к Logging или Monitoring-серверу: `ssh lm001`.
1. Проверьте контейнеры OpenSearch:

   ```bash
   $ sudo docker ps --format {{.Names}}
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   opensearch_dashboards
   opensearch
   ```
   {/caption}
1. Проверьте статус сервиса Apache Kafka на подключенном сервере:

   ```bash
   $ systemctl status kafka-<ИМЯ_СЕРВЕРА>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   kafka-lm001.service - Apache Kafka server kafka-lm001
        Loaded: loaded (/usr/lib/systemd/system/kafka-lm001.service; enabled; vendor preset: disabled)
        Active: active (running) since Fri 2023-10-27 18:54:43 MSK; 4h 39min ago
      ...
   ```
   {/caption}
1. Выведете список групп читателей в Apache Kafka:

   ```bash
   $ /srv/kafka/kafka-<ИМЯ_СЕРВЕРА>/kafka_2.13-2.6.0/bin/kafka-consumer-groups.sh --bootstrap-server <АДРЕС_СЕРВЕРА_В_MANAGEMENT_СЕТИ>:9092 --list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   logstash_kube_main
   logstash_proxysql
   logstash_haproxy
   logstash_postgres
   logstash_linux_system
   logstash_libvirtd
   logstash_audit
   logstash_dmesg
   logstash_iam
   logstash_clickhouse
   logstash_openstack_main
   ```
   {/caption}
1. Проверьте статус сервиса Logstash:

   ```bash
   $ systemctl status logstash-<ИМЯ_СЕРВЕРА>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   logstash-lm001.service - Logstash node logstash-lm001
        Loaded: loaded (/usr/lib/systemd/system/logstash-lm001.service; enabled; vendor preset: disabled)
        Active: active (running) since Fri 2023-10-27 19:02:50 MSK; 4h 38min ago
       ...
   ```
   {/caption}

1. Проверьте статус сервиса Logstash:

   ```bash
   $ curl localhost:9600/?pretty
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   {
     "host" : "lm001",
     "version" : "7.10.2",
     "http_address" : "127.0.0.1:9600",
     "id" : "236b31eb-23d2-4c12-892e-fa7f2a1d1548",
     "name" : "lm001",
     "ephemeral_id" : "4f9a6bc6-e20c-4ff2-88da-6763ae0aa985",
     "status" : "green",
     "snapshot" : false,
     "pipeline" : {
       "workers" : 8,
       "batch_size" : 125,
       "batch_delay" : 50
     },
     "build_date" : "2021-01-13T02:43:06Z",
     "build_sha" : "7cebafee7a073fa9d58c97de074064a540d6c317",
     "build_snapshot" : false
   }
   ```
   {/caption}
1. Подключитесь к любому управляющему узлу: `ssh cpn003`.
1. Проверьте сервис Apache ZooKeeper:

   ```bash
   $ sudo yum install netcat -y
   $ echo ruok | nc localhost 2181
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   imok
   ```
   {/caption}

## {heading(Ceph)[id=sys_install_manual_cepth]}

### {heading(Установка)[id=appendix_manual_ceph_install]}

Чтобы установить Ceph, выполните команду:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s ceph \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

### {heading(Проверка)[id=appendix_manual_ceph_check]}

Чтобы проверить результат установки Ceph:

1. Подключитесь к узлу хранилищ: `ssh csn001`
1. Проверьте статусы сервисов Ceph:

   
   ```bash
   $ systemctl list-dependencies ceph.target
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   ceph.target
   ● ├─ceph-crash.service
   ● ├─ceph-mds.target
   ● │ ├─ceph-mds@csn001.service
   ● │ ├─ceph-mon.target
   ● │ │ ├─ceph-mon@csn001.service
     │ │   └─...
     │   └─...
   ● ├─ceph-mgr.target
   ● │ ├─ceph-mgr@csn001.service
   ● │ ├─ceph-mon.target
   ● │ │ ├─ceph-mon@csn001.service
     │ │   └─...
     │   └─...
   ● ├─ceph-mon.target
   ● │ ├─ceph-mon@csn001.service
     │   └─...
   ● └─ceph-osd.target
   ●   ├─ceph-osd@0.service
   ●   ├─ceph-osd@1.service
   ●   ├─ceph-mon.target
   ●   │ ├─ceph-mon@csn001.service
       │   └─...
         └─...
   ```
   {/caption}
1. Проверьте состояние Ceph:

   
   ```bash
   $ ceph -s
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
     cluster:
       id:     d1ba1176-f6e1-4af7-8101-b4f51b8af55e
       health: HEALTH_WARN
               mon is allowing insecure global_id reclaim
               6 pool(s) have no replicas configured

     services:
       mon: 1 daemons, quorum csn001 (age 3m)
       mgr: csn001(active, since 67s)
       mds: cephfs:1 {0=csn001=up:active}
       osd: 2 osds: 2 up (since 2m), 2 in (since 2m)

     data:
       pools:   6 pools, 320 pgs
       objects: 22 objects, 4.1 KiB
       usage:   2.0 GiB used, 698 GiB / 700 GiB avail
       pgs:     320 active+clean

     progress:
       PG autoscaler decreasing pool 2 PGs from 128 to 32 (0s)
         [............................]
   ```
   {/caption}

<info>

Вывод команд проверки содержит примеры результатов. Значения в вашей системе могут отличаться.

</info>

## {heading(Main)[id=sys_install_manual_main]}

### {heading(Установка)[id=appendix_manual_main_install]}

Чтобы установить Main, выполните команду:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s main \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

### {heading(Проверка)[id=appendix_manual_main_check]}

Чтобы проверить результат установки Main:

1. Зайдите на управляющий узел: `ssh cpn003`.
1. Проверьте сервис `Memcached`.

   1. Получите список подов сервиса Memcached:

      ```bash
      $ sudo kubectl -n memcached-vkcloud get pods -o wide
      ```
   1. Из полученного списка выберите IP-адрес любого пода и получите по нему статистику сервиса Memcached:

      ```bash
      $ echo stats | nc <ВЫБРАННЫЙ_IP_АДРЕС> 11211
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      STAT pid 1
      STAT uptime 11786
      STAT time 1698451709
      STAT version 1.5.17
      STAT libevent 2.1.8-stable
      STAT pointer_size 64
      STAT rusage_user 0.880521
      STAT rusage_system 0.339415
      ...
      ```
      {/caption}

1. Проверьте БД.

   1. Получите список всех БД:

      
      ```bash
      $ systemctl | grep mariadb
      ```

   1. Подключитесь к любой БД из списка, используя его как путь к сокету:

      
      ```bash
      $ sudo mysql -S /srv/mysql/nova/socket/nova.sock -u root
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      Welcome to the MariaDB monitor.  Commands end with ; or \g.
        Your MariaDB connection id is 12896
        Server version: 10.2.43-MariaDB-log MariaDB Server

        Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

        Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

        MariaDB [(none)]>
      ```
      {/caption}
   1. Выведите состав кластера MariaDB:

      
      ```bash
      MariaDB [(none)]> show databases;
      ```

      В ответ должен вернуться список БД.

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      +--------------------+
      | Database           |
      +--------------------+
      | information_schema |
      | license_billing    |
      | mysql              |
      | nova               |
      | nova_api           |
      | nova_billing       |
      | nova_cell0         |
      | performance_schema |
      | placement          |
      | sys                |
      | test               |
      +--------------------+
      11 rows in set (0.002 sec)
      ```
      {/caption}

      Вернитесь в Bash с помощью комбинации `Ctrl+D`.
   1. Проверьте статус прокси-сервера БД:

      
      ```bash
      $ systemctl status proxysql
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      proxysql.service - High Performance Advanced Proxy for MySQL
           Loaded: loaded (/etc/systemd/system/proxysql.service; enabled; vendor preset: disabled)
           Active: active (running) since Sat 2023-10-28 00:58:16 MSK; 2h 15min ago
      ```
      {/caption}

1. Проверьте сервис очередей RabbitMQ.

   1. Проверьте количество готовых подов (столбец READY):

      ```bash
      $ sudo kubectl -n rabbitmq get statefulset
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      NAME                               READY   AGE
      rabbitmq-barbican                  3/3     132m
      rabbitmq-billing-account-service   3/3     132m
      rabbitmq-ceilometer                3/3     132m
      rabbitmq-celery                    3/3     132m
      rabbitmq-cinder                    3/3     132m
      rabbitmq-gb                        3/3     132m
      rabbitmq-katana                    3/3     132m
      rabbitmq-magnum                    3/3     132m
      rabbitmq-magnum-rapid              3/3     132m
      rabbitmq-neutron                   3/3     132m
      rabbitmq-nova                      3/3     132m
      ```
      {/caption}
   1. Получите полный список подов RabbitMQ:

      ```bash
      $ sudo kubectl -n rabbitmq get pods
      ```

      {ifdef(box)}
 
      {caption(Пример ожидаемого результата)[align=left;position=above]}
 
       ```bash
       NAME                                 READY   STATUS    RESTARTS   AGE
       rabbitmq-barbican-0                  1/1     Running   0          132m
       rabbitmq-barbican-1                  1/1     Running   0          132m
       rabbitmq-barbican-2                  1/1     Running   0          131m
       rabbitmq-billing-account-service-0   1/1     Running   0          132m
       rabbitmq-billing-account-service-1   1/1     Running   0          132m
       rabbitmq-billing-account-service-2   1/1     Running   0          131m
       rabbitmq-ceilometer-0                1/1     Running   0          132m
       rabbitmq-ceilometer-1                1/1     Running   0          132m
       rabbitmq-ceilometer-2                1/1     Running   0          131m
         ...
       ```
       {/caption}
 
       {/ifdef}
       
       {ifndef(box)}
 
       ```bash
       NAME                                 READY   STATUS    RESTARTS   AGE
       rabbitmq-billing-account-service-0   1/1     Running   0          132m
       rabbitmq-billing-account-service-1   1/1     Running   0          132m
       rabbitmq-billing-account-service-2   1/1     Running   0          131m
       rabbitmq-ceilometer-0                1/1     Running   0          132m
       rabbitmq-ceilometer-1                1/1     Running   0          132m
       rabbitmq-ceilometer-2                1/1     Running   0          131m
         ...
       ```
       {/ifndef}

1. Из полученного списка выберите один из подов и получите по нему статистику:

   ```bash
   $ sudo kubectl -n rabbitmq exec <ИМЯ ПОДА> -it -- rabbitmqctl cluster_status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   warning: the VM is running with native name encoding of latin1 which may cause Elixir to malfunction as it expects utf8. Please ensure your locale is set to UTF-8 (which can be verified by running "locale" in your shell)
   RABBITMQ_ERLANG_COOKIE env variable support is deprecated and will be REMOVED in a future version. Use the $HOME/.erlang.cookie file or the --erlang-cookie switch instead.
   Cluster status of node rabbit@rabbitmq-barbican-2.rabbitmq-barbican.rabbitmq.svc.kube ...
   Basics

   Cluster name: rabbit@rabbitmq-barbican-2.rabbitmq-barbican.rabbitmq.svc.kube

   Disk Nodes

   rabbit@rabbitmq-barbican-0.rabbitmq-barbican.rabbitmq.svc.kube
   rabbit@rabbitmq-barbican-1.rabbitmq-barbican.rabbitmq.svc.kube
   rabbit@rabbitmq-barbican-2.rabbitmq-barbican.rabbitmq.svc.kube

   Running Nodes

   rabbit@rabbitmq-barbican-0.rabbitmq-barbican.rabbitmq.svc.kube
   rabbit@rabbitmq-barbican-1.rabbitmq-barbican.rabbitmq.svc.kube
   rabbit@rabbitmq-barbican-2.rabbitmq-barbican.rabbitmq.svc.kube

   Versions

   rabbit@rabbitmq-barbican-0.rabbitmq-barbican.rabbitmq.svc.kube: RabbitMQ 3.10.6 on Erlang 23.3.4.8
   rabbit@rabbitmq-barbican-1.rabbitmq-barbican.rabbitmq.svc.kube: RabbitMQ 3.10.6 on Erlang 23.3.4.8
   rabbit@rabbitmq-barbican-2.rabbitmq-barbican.rabbitmq.svc.kube: RabbitMQ 3.10.6 on Erlang 23.3.4.8
   ...
   ```
   {/caption}

{ifdef(box)}
1. Проверьте сервис RABBIT_PERSISTENT (в случае установки компонента Trove):

   ```bash
   $ sudo docker exec rabbit_persistent rabbitmqctl cluster_status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}

   ```bash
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
{/ifdef}

1. Проверьте статус хранилища ETCD:

   ```bash
   $ etcdctl --endpoints=localhost:22379 --write-out=table endpoint status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   |    ENDPOINT     |        ID        | VERSION | DB SIZE | IS LEADER | IS LEARNER | RAFT TERM | RAFT INDEX | RAFT APPLIED INDEX | ERRORS |
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   | localhost:22379 | 4c4ac234a21a8a2b |   3.5.0 |   20 kB |     false |      false |         2 |       4973 |               4973 |        |
   +-----------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
   ```
   {/caption}

{ifndef(cert)}
1. Проверьте сервис мониторинга Zabbix.

   1. Подключитесь к узлу мониторинга: `ssh lm001`.
   1. Проверьте состояние сервера Zabbix:

      ```bash
      $ systemctl status zabbix-server
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      
      ```bash
      zabbix-server.service - Zabbix Server
           Loaded: loaded (/usr/lib/systemd/system/zabbix-server.service; enabled; vendor preset: disabled)
           Active: active (running) since Sat 2023-10-28 01:09:37 MSK; 2h 12min ago
      ```
      {/caption}
{/ifndef}

## {heading(IAM)[id=sys_install_manual_iam]}

### {heading(Установка)[id=appendix_manual_iam_install]}

Чтобы установить IAM, выполните команду:


```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s iam \
   -b ../ansible-openstack \
   -i vkcloud.yml
```


### {heading(Проверка)[id=ppendix_manual_iam_check]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/50 -->

Чтобы проверить результат установки IAM:

1. Получите пароль из переменной `vault_keycloak_password`, которая задана в файле `~inventory/vkcloud/group_vars/vkcloud/vault.yml`.

   
   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\n{{ vault_keycloak_password }}\n\n\"" all[0] | sed 's/\\n/\n/g'
   ```

1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Подключитесь к поду Keycloak:

   
   ```bash
   $ sudo kubectl -n keycloak-vkcloud exec vk-keycloak-0 -it -- bash
   $ /opt/keycloak/bin/kcadm.sh config credentials --server http://localhost:8080/auth --realm master --user admin
   ```

1. Введите пароль из переменной `vault_keycloak_password`.
1. Получите данные о состоянии сервера:

   
   ```bash
   $ /opt/keycloak/bin/kcadm.sh get serverinfo
   ```


   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   {
     "systemInfo" : {
       "version" : "20.0.3-SNAPSHOT",
       "serverTime" : "Sat Oct 28 14:56:36 MSK 2023",
       "uptime" : "0 days, 11 hours, 20 minutes, 49 seconds",
       "uptimeMillis" : 40849151,
       "javaVersion" : "11.0.17",
       "javaVendor" : "RED SOFT",
       "javaVm" : "OpenJDK 64-Bit Server VM",
       "javaVmVersion" : "11.0.17+8-LTS",
       "javaRuntime" : "OpenJDK Runtime Environment",
       "javaHome" : "/usr/lib/jvm/java-11-openjdk-11.0.17.0.8-2.el7.x86_64",
       "osName" : "Linux",
       "osArchitecture" : "amd64",
       "osVersion" : "6.1.38-2.el7.3.x86_64",
       "fileEncoding" : "UTF-8",
       "userName" : "keycloak",
       "userDir" : "/opt/keycloak",
       "userTimezone" : "Europe/Moscow",
       "userLocale" : "us_EN"
     },
     "memoryInfo" : {
       "total" : 402653184,
       "totalFormated" : "384 MB",
       "used" : 106012432,
       "usedFormated" : "101 MB",
       "free" : 296640752,
       "freePercentage" : 73,
       "freeFormated" : "282 MB"
     },
   ...
       "resourceType" : [ "AUTHENTICATOR_CONFIG", "AUTHORIZATION_POLICY", "AUTHORIZATION_RESOURCE", "AUTHORIZATION_RESOURCE_SERVER", "AUTHORIZATION_SCOPE", "AUTH_EXECUTION", "AUTH_EXECUTION_FLOW", "AUTH_FLOW", "CLIENT", "CLIENT_INITIAL_ACCESS_MODEL", "CLIENT_ROLE", "CLIENT_ROLE_MAPPING", "CLIENT_SCOPE", "CLIENT_SCOPE_CLIENT_MAPPING", "CLIENT_SCOPE_MAPPING", "CLUSTER_NODE", "COMPONENT", "CUSTOM", "GROUP", "GROUP_MEMBERSHIP", "IDENTITY_PROVIDER", "IDENTITY_PROVIDER_MAPPER", "PROTOCOL_MAPPER", "REALM", "REALM_ROLE", "REALM_ROLE_MAPPING", "REALM_SCOPE_MAPPING", "REQUIRED_ACTION", "USER", "USER_FEDERATION_MAPPER", "USER_FEDERATION_PROVIDER", "USER_LOGIN_FAILURE", "USER_SESSION" ]
     }
   }
   ```
   {/caption}
1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Проверьте статусы сервисов IAM:

   1. Breeze:
      
      ```bash
      $ echo 'box.info.status' | sudo tarantoolctl eval breeze_03
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      connected to unix/:/var/run/tarantool/breeze_03.control
      ---
      - running
      ...
      ```
      {/caption}

   1. Apex_Breeze:

      ```bash
      $ echo 'box.info.status' | sudo tarantoolctl eval apex_breeze_03
      ```
      
      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      connected to unix/:/var/run/tarantool/apex_breeze_03.control
        ---
        - running
        ...
      ```
      {/caption}
   1. Dusk:

      ```bash
      echo 'box.info.status' | sudo tarantoolctl eval dusk_03
      ```

      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```bash
      connected to unix/:/var/run/tarantool/dusk_03.control
        ---
        - running
        ...
      ```
      {/caption}

1. Просмотрите пользователей:

   
   ```bash
   $ echo 'box.space.users:select()' | sudo tarantoolctl eval breeze_03
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   connected to unix/:/var/run/tarantool/breeze_03.control
   ---
   - - ['0bc99438b20746f9b562240aae96cc11', 2367983472, 'user01@vk.team', 'users', 1698455064.1979,
       1698455064.2732, true, '', 0, {'phone': true, 'email': true}, {'broker': 'vk',
         'keycloack_sync': true, 'region': 'RegionOne', 'mfa': {'email': {'time_enabled': 1698455064.2732,
             'id': 'd5ed7509-1988-412e-90d3-628df7588636'}}}, true]
     - ['3ec52ab514884ec7bb4337364b8c8581', 2529402120, 'iam', 'users', 1698453851.4324,
       1698453851.4324, true, '', 0, {'phone': true, 'email': true}, {'broker': 'vk',
         'region': 'RegionOne', 'mfa': {}}, null]
     - ['56c1f6ae5ce842d28e05678d8b2ac5d4', 3906841504, 'keycloak@vk.team', 'users',
       1698455063.9826, 1698455064.0444, true, '', 0, {'phone': true, 'email': true},
       {'broker': 'vk', 'keycloack_sync': true, 'region': 'RegionOne', 'mfa': {'email': {
             'time_enabled': 1698455064.0444, 'id': '56b6f10d-501c-40e7-8f9e-56b4b0e060e1'}}},
       true]
     ...
   ```
   {/caption}

## {heading(Core)[id=sys_install_manual_core]}

### {heading(Установка)[id=appendix_manual_core_install]}

Чтобы установить Core, выполните команду:


```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s core \
   -b ../ansible-openstack \
   -i vkcloud.yml
```


### {heading(Проверка)[id=ppendix_manual_core_check]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/51 -->

Чтобы проверить результат установки Core:

1. Подключитесь к управляющему узлу, на котором находится Bash-скрипт `openrc.sh` (на одном из Controlplane-серверов по пути `/root/openrc.sh`): `ssh cpn002`.
1. Переключитесь на пользователя `root` и выполните Bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   
   ```bash
   $ sudo -i
   # yum install python3-openstackclient -y
   # . ~/openrc.sh
   ```

1. Проверьте наличие пользователей:
   
   ```bash
   # openstack user list
   ```
   {ifdef(box)}
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bush
   +----------------------------------+-----------+
   | ID                               | Name      |
   +----------------------------------+-----------+
   | 3dca662a822549e3afd18f7292476e7b | nova      |
   | 49c49d96070841c6880b0cd687dbdbfe | neutron   |
   | 68ebfe516cdf4302a05d5b2a6105a308 | glance    |
   | 6d103a712e7e4fd1a7b173c286473e58 | barbican  |
   | 7894971e94e64c32b1c5640de0fae9bd | cinder    |
   | cd691f146044472f8e5bb9b4535668e0 | admin     |
   | f2ec21c66f3242d29fca8086d41b9843 | placement |
   | f60e5775e18f4b0596db2817a6b85ae8 | katana    |
   +----------------------------------+-----------+
   ```
   {/caption}
   {/ifdef}

   {ifndef(box)}
   
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   
   ```bash
       +----------------------------------+-----------+
       | ID                               | Name      |
       +----------------------------------+-----------+
       | 25d691a195684e6c875edeb940e4f329 | neutron   |
       | 30ec3d69d40747018054e68f64ce9ee6 | nova      |
       | 4da084ae9e7844e5891e98438fb22797 | cinder    |
       | 70638cc02a7a4269835f1abf00c4bd50 | glance    |
       | ba8b626432a54530b80436d661d7db86 | katana    |
       | cfbbe7cce2ff4e839c1b7b4374de21ca | admin     |
       | f151ca96325c47bebfbc5f36048bd858 | placement |
       +----------------------------------+-----------+
   ```
   {/caption}
   
   {/ifndef}

1. Проверьте создание токена для пользователя `admin`:

   ```bash
   # openstack token issue
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +------------+-----------------------------------+
   | Field      | Value                             |
   +------------+-----------------------------------+
   | expires    | 2023-10-28T16:00:26+0000          |
   | id         | gAAAAABl...79Vl-e84RoI6-L4o       |
   | project_id | 2a38820cebc1438c8544787374ec3f7d  |
   | user_id    | cd691f146044472f8e5bb9b4535668e0  |
   +------------+-----------------------------------+
   ```
   {/caption}

   {ifdef(box)}

1. Создайте тестовый секрет:

   ```bash
   # openstack secret store
   ```
   
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   
   ```bash
   +---------------+------------------------------------------------------------------------------------------+
   | Field         | Value                                                                                    |
   +---------------+------------------------------------------------------------------------------------------+
   | Secret href   | https://lk.private.infra.devmail.ru:9311/v1/secrets/56c24d7d-353e-4bc1-9c03-88bc6eb5c5c5 |
   | Name          | None                                                                                     |
   | Created       | 2023-10-28T15:02:08+00:00                                                                |
   | Status        | ACTIVE                                                                                   |
   | Content types | None                                                                                     |
   | Algorithm     | aes                                                                                      |
   | Bit length    | 256                                                                                      |
   | Secret type   | opaque                                                                                   |
   | Mode          | cbc                                                                                      |
   | Expiration    | None                                                                                     |
   +---------------+------------------------------------------------------------------------------------------+
   ```
   {/caption}

   {/ifdef}

1. Проверьте, что список типов диска не пустой:

   
   ```bash
   # openstack volume type list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}

   ```bash
   +--------------------------------------+-----------+-----------+
   | ID                                   | Name      | Is Public |
   +--------------------------------------+-----------+-----------+
   | 5a4cb7e4-09d1-4719-a61c-99a32db75a51 | high-iops | True      |
   | 945dd2a4-de2e-407b-a2bc-4d0a415df7d4 | ceph      | True      |
   +--------------------------------------+-----------+-----------+
   ```
   {/caption}

   <err>

   Если не установлен Compute High IOps, в списке выше будет отображён только Ceph.

   </err>
1. Проверьте, что список правил QoS для сети не пустой:

   ```bash
   # openstack volume qos list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+-----------+----------+--------------+--------------------------------------------------------------------------------------+
   | ID                                   | Name      | Consumer | Associations | Properties                                                                           |
   +--------------------------------------+-----------+----------+--------------+--------------------------------------------------------------------------------------+
   | 4c746341-ab5a-4509-a3e6-20d33c5fbd09 | high-iops | both     | high-iops    | cache_mode='none', read_iops_sec_per_gb='100', ..., write_iops_sec_per_gb_min='1000' |
   | 10df5d11-9536-45e0-a6eb-7a86d44691fb | ceph      | both     | ceph         | cache_mode='none', read_iops_sec_per_gb='30', ..., write_iops_sec_per_gb_min='500'   |
   +--------------------------------------+-----------+----------+--------------+--------------------------------------------------------------------------------------+
   ```
   {/caption}
1. Подключитесь к деплой-ноде: `ssh deploy`.
1. Получите пароль для Katana:

   ```bash
   $ cd ~/inventory/vkcloud/
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\n{{ vault_katana.openstack.password }}\n\n\"" all[0] | sed 's/\\n/\n/g'
   ```
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   cpn001 | SUCCESS => {
       "msg": "

   30f9yL70mVeG79u0UJ12

   "
   }
   ```
   {/caption}
1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Получите IP-адрес Katana:

   ```bash
   $ sudo kubectl -n sre-vkcloud get endpoints | grep nginx
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   katana-nginx-headless 10.220.0.113:80,10.220.0.47:80 161m
   ```
   {/caption}
1. Запросите у сервиса Katana статус, подставив первый IP и пароль из вывода выше:

   ```bash
   $ curl -u katana:30f9yL70mVeG79u0UJ12 10.220.0.113/status
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   {"status": true}
   ```
   {/caption}
1. Подключитесь к управляющему узлу, на котором находится Bash-скрипт `openrc.sh`: `ssh cpn002`.
1. Переключитесь на пользователя `root` и выполните Bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```bash
   $ sudo -i
   # . ~/openrc.sh
   ```

1. Проверьте наличие гипервизоров:

   ```bash
   # openstack hypervisor list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +----+---------------------+-----------------+------------+-------+
   | ID | Hypervisor Hostname | Hypervisor Type | Host IP    | State |
   +----+---------------------+-----------------+------------+-------+
   |  3 | kcn002              | QEMU            | 10.30.3.15 | down  |
   |  6 | kcn001              | QEMU            | 10.30.3.14 | down  |
   +----+---------------------+-----------------+------------+-------+
   ```
   {/caption}
1. Проверьте, что список агрегаторов сети не пустой:

   
   ```bash
   # openstack aggregate list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +----+------+-------------------+
   | ID | Name | Availability Zone |
   +----+------+-------------------+
   |  3 | AZ1  | AZ1               |
   +----+------+-------------------+
   ```
   {/caption}
1. Подключитесь к управляющему узлу, на котором находится Bash-скрипт `openrc.sh`: `ssh cpn002`.
1. Переключитесь на пользователя `root` и выполните Bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   
   ```bash
   $ sudo -i
   # . ~/openrc.sh
   ```

1. Выведете список всех сетей:

   
   ```bash
   # openstack network list
   ```

   Вывод должен быть пустым.
1. Создайте сеть:

   
   ```bash
   # openstack network create net-test
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +---------------------------+--------------------------------------+
   | Field                     | Value                                |
   +---------------------------+--------------------------------------+
   | admin_state_up            | UP                                   |
   | availability_zone_hints   |                                      |
   | availability_zones        |                                      |
   | created_at                | 2023-10-28T15:11:20Z                 |
   | description               |                                      |
   | dns_domain                | None                                 |
   | id                        | 102e5536-3dc6-410f-b510-8bd053fe34cb |
   | ipv4_address_scope        | None                                 |
   | ipv6_address_scope        | None                                 |
   | is_default                | None                                 |
   | is_vlan_transparent       | None                                 |
   | mtu                       | 1400                                 |
   | name                      | net-test                             |
   | port_security_enabled     | True                                 |
   | project_id                | 2a38820cebc1438c8544787374ec3f7d     |
   | provider:network_type     | vxlan                                |
   | provider:physical_network | None                                 |
   | provider:segmentation_id  | 68                                   |
   | qos_policy_id             | None                                 |
   | revision_number           | 4                                    |
   | router:external           | Internal                             |
   | segments                  | None                                 |
   | shared                    | False                                |
   | status                    | ACTIVE                               |
   | subnets                   |                                      |
   | tags                      |                                      |
   | updated_at                | 2023-10-28T15:11:20Z                 |
   +---------------------------+--------------------------------------+
   ```
   {/caption}
1. Выведете список всех сетей. Команда должна вывести список, где будет присутствовать ранее созданная сеть:

   ```bash
   # openstack network list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+----------+---------+
   | ID                                   | Name     | Subnets |
   +--------------------------------------+----------+---------+
   | 102e5536-3dc6-410f-b510-8bd053fe34cb | net-test |         |
   +--------------------------------------+----------+---------+
   ```
   {/caption}
1. Удалите ранее созданную сеть. Команда должна отработать без ошибок:

   ```bash
   # openstack network delete net-test
   ```

1. Снова выведете список всех сетей:

   ```bash
   # openstack network list
   ```

   Вывод должен быть пустым.
1. Выведете список всех образов:

   ```bash
   # openstack image list
   ```

   Вывод должен быть пустым.
1. Создайте тестовый образ:

   
   ```bash
   # openstack image create image-test
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +------------------+---------------------------------------------------------------------------------------------------------------------------------------------+
   | Field            | Value                                                                                                                                       |
   +------------------+---------------------------------------------------------------------------------------------------------------------------------------------+
   | container_format | bare                                                                                                                                        |
   | created_at       | 2023-10-28T15:13:02Z                                                                                                                        |
   | disk_format      | raw                                                                                                                                         |
   | file             | /v2/images/780c0f09-59aa-4415-82bd-764449a02bbf/file                                                                                        |
   | id               | 780c0f09-59aa-4415-82bd-764449a02bbf                                                                                                        |
   | min_disk         | 0                                                                                                                                           |
   | min_ram          | 0                                                                                                                                           |
   | name             | image-test                                                                                                                                  |
   | owner            | 2a38820cebc1438c8544787374ec3f7d                                                                                                            |
   | properties       | locations='[]', owner_specified.openstack.md5='', owner_specified.openstack.object='images/image-test', owner_specified.openstack.sha256='' |
   | protected        | False                                                                                                                                       |
   | schema           | /v2/schemas/image                                                                                                                           |
   | status           | queued                                                                                                                                      |
   | tags             |                                                                                                                                             |
   | updated_at       | 2023-10-28T15:13:02Z                                                                                                                        |
   | visibility       | shared                                                                                                                                      |
   +------------------+---------------------------------------------------------------------------------------------------------------------------------------------+
   ```
   {/caption}
1. Выведете список всех образов. В списке должен присутствовать ранее созданный образ:

   
   ```bash
   # openstack image list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+-------------+--------+
   | ID                                   | Name        | Status |
   +--------------------------------------+-------------+--------+
   | 780c0f09-59aa-4415-82bd-764449a02bbf | image-test  | queued |
   +--------------------------------------+-------------+--------+
   ```
   {/caption}
1. Удалите ранее созданный образ. Команда должна отработать без ошибок:

   ```bash
   # openstack image delete image-test
   ```

1. Выведите список всех образов. В списке не должно быть ранее созданного образа (список должен быть пустым):

   
   ```bash
   # openstack image list
   ```


## {heading(IaaS)[id=sys_install_manual_iaas]}

### {heading(Установка)[id=appendix_manual_install_iaas]}

Чтобы установить IaaS, выполните команду:


```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s iaas \
   -b ../ansible-openstack \
   -i vkcloud.yml
```


### {heading(Проверка)[id=ppendix_manual_iaas_check]}

<!--- //todo Проверку разбить на логические блоки как здесь https://gitlab.corp.mail.ru/infra/private/documents/private-cloud-docs/install-guide/-/issues/52 -->

Чтобы проверить результат установки IaaS:

1. Подключитесь к управляющему узлу, на котором находится Bash-скрипт `openrc.sh`: `ssh cpn002`.
1. Переключитесь на пользователя `root` и выполните Bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:
   
   ```bash
   $ sudo -i
   # . ~/openrc.sh
   ```

{ifdef(box)}
1. Проверьте список сервисов Manila:

   
   ```bash
   # manila service-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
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

   
   ```bash
   # manila pool-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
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

   ```bash
   # manila extra-specs-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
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

   
   ```bash
   # openstack loadbalancer availabilityzone list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +------+--------------------------------------+---------+
     | name | availability_zone_profile_id         | enabled |
     +------+--------------------------------------+---------+
     | AZ1  | 7fe03e65-ccec-4211-b387-339cd0d018d6 | True    |
     +------+--------------------------------------+---------+
   ```
   {/caption}
1. Проверьте список балансировщиков нагрузки:

   
   ```bash
   # openstack loadbalancer provider list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +---------+-------------------------------------------------+
     | name    | description                                     |
     +---------+-------------------------------------------------+
     | amphora | The Octavia Amphora driver.                     |
     | octavia | Deprecated alias of the Octavia Amphora driver. |
     +---------+-------------------------------------------------+
   ```
   {/caption}

{/ifdef}
1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Получите адрес Front:

   ```bash
   $ frontIP=$(sudo kubectl get -n mcs-front-vkcloud pods -l=app.kubernetes.io/instance=mcs -o=custom-columns='IP:.status.podIP' --no-headers | head -n 1)
   $ echo $frontIP
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   10.220.0.134
   ```
   {/caption}
1. Выполните запрос на Front, чтобы убедиться, что он отвечает на запросы:

   ```bash
   $ curl $frontIP/app
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   <!doctype html><html lang="ru"><head><title>Личный кабинет VK Cloud</title><meta charset="utf-8"/><meta http-equiv="X-UA-Compatible" content="IE=edge"/><meta name="robots" content="noindex,nofollow"/><meta name="viewport" content="width=1280,initial-scale=1"/><meta name="format-detection" content="email=no"/><meta name="theme-color" content="#ffffff"/><meta name="msapplication-TileColor" content="#060540"/><meta name="description" content="Полный доступ ко всем облачным сервисам: Виртуальные серверы, S3 - совместимое хранилище, базы данных, кластеры Kubernetes, большие данные, ML."/><meta name="keywords" content="s3,hotbox,icebox,backup,архив,infra,openstack,cloud,storge,облако,b2b"/><link rel="shortcut icon" type="image/x-icon" href="/private/static/50f958eb/favicon.ico" data-react-helmet="true"/><link rel="icon" type="image/png" sizes="32x32" href="/private/static/50f958eb/favicon-32x32.png" data-react-helmet="true"/><link rel="icon" type="image/png" sizes="16x16" href="/private/static/50f958eb/favicon-16x16.png" data-react-helmet="true"/><link rel="dns-prefetch" href="marketplace-prod.mcs.st"/>
   ...
   ```
   {/caption}

1. Получите через деплой-ноду пароль от администратора Keystone:

   ```bash
   $ cd ~/inventory/vkcloud
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\n{{ vault_keystone_bootstrap_password }}\n\n\"" all[0] | sed 's/\\n/\n/g'
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   cpn001 | SUCCESS => {
       "msg": "

   9v05j1f6qJq6VlB94a77

   "
   }
   ```
   {/caption}
 
1. Подключитесь к управляющему узлу: `ssh cpn003`.
1. Получите токен, используя ранее полученный пароль в параметре `password`:
   
   ```bash
   $ curl -s -i -H "Content-Type: application/json" -d '{ "auth": {"identity": {"methods": ["password"], "password": {"user": {"name": "admin", "domain": { "id": "default" }, "password": "9v05j1f6qJq6VlB94a77"}}}, "scope": {"project": {"name": "admin",  "domain": { "id": "default" }}}}}' "http://internal.private.infra.devmail.ru:35357/v3/auth/tokens" | grep x-subject-token:
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   x-subject-token: gAAAAABlP6sorAxPfFHeexmC0kI63KF4e8CexM-hFae3oT11IxUoHLOALeUj11P82HZpfDPlWKywRlXTZN66Opu3wkkDhnTCmP9kQWx_QuZuYx22Mdjj7BftVpPOeW6KkXVDejWf4FUFdj-sRKrYceWIIbiZnWpIg_OHywIieK8P5IUrkxBYzMY
   ```
   {/caption}

1. Получите адрес price-api и выведите его:

   ```bash
   $ PRICE_API=$(sudo netstat -tln | grep -m1 3112 | awk '{print $4}')
   $ echo $PRICE_API
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   10.30.4.4:3112
   ```
   {/caption}

1. Получите ответ с доступными api-эндпоинтами, чтобы убедиться, что биллинг отвечает на запросы. Ранее полученный токен подставьте в заголовок `X-Auth-Token`:

   
   ```bash
   $ curl -g -i -X GET http://${PRICE_API}/v1/ -H "User-Agent: python-cinderclient" -H "Accept: application/json" -H "X-Auth-Token: gAAAAABlP6sorAxPfFHeexmC0kI63KF4e8CexM-hFae3oT11IxUoHLOALeUj11P82HZpfDPlWKywRlXTZN66Opu3wkkDhnTCmP9kQWx_QuZuYx22Mdjj7BftVpPOeW6KkXVDejWf4FUFdj-sRKrYceWIIbiZnWpIg_OHywIieK8P5IUrkxBYzMY" -H "Content-Type: application/json"
   ```

   {caption(Пример ожидаемого результата — ошибка аутентификации)[align=left;position=above]}
   ```bash
   HTTP/1.1 200 OK
   content-type: application/json
   content-length: 51

   ["resource_types", "units", "calculators", "plans"]
   ```
   {/caption}
1. Выполните команду для проверки сервиса Karboii на Kube-мастере:
   
   ```bash
   $ sudo kubectl -n paas-vkcloud get pods -o wide | grep karboii
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   karboii-karti-api-779bc46456-2ctpb                           1/1     Running   0          3h8m   10.220.0.139   cpn003   <none>           <none>
   karboii-karti-api-779bc46456-87zfc                           1/1     Running   0          3h8m   10.220.1.238   cpn001   <none>           <none>
   karboii-karti-checkpoints-trigger-job-7c85fc97c7-j2frn       1/1     Running   0          3h8m   10.220.0.136   cpn003   <none>           <none>
   karboii-karti-healer-job-9966b64bd-6pnwc                     1/1     Running   0          3h8m   10.220.0.51    cpn002   <none>           <none>
   karboii-karti-metrics-job-5547c8cc74-bvr64                   1/1     Running   0          3h8m   10.220.0.31    cpn002   <none>           <none>
   karboii-karti-nova-backup-job-55f6c6ff68-8npz9               1/1     Running   0          3h8m   10.220.0.137   cpn003   <none>           <none>
   karboii-karti-nova-backups-deleter-v2-job-6d575776f5-v59fn   1/1     Running   0          3h8m   10.220.1.239   cpn001   <none>           <none>
   karboii-karti-nova-check-restore-job-54b5c88695-4pr2r        1/1     Running   0          3h8m   10.220.1.254   cpn001   <none>           <none>
   karboii-karti-nova-check-status-job-b557978c9-drxff          1/1     Running   0          3h8m   10.220.0.140   cpn003   <none>           <none>
   karboii-karti-nova-create-restore-job-5ff446bbd9-hvbrx       1/1     Running   0          3h8m   10.220.0.141   cpn003   <none>           <none>
   karboii-karti-nova-janitor-job-794b865d65-xj94z              1/1     Running   0          3h8m   10.220.1.248   cpn001   <none>           <none>
   karboii-karti-task-scheduler-job-b8c57b4cb-zfl5v             1/1     Running   0          3h8m   10.220.0.138   cpn003   <none>           <none>
   ...
   ```
   {/caption}

## {heading(Postdeploy)[id=sys_install_manual_postdeploy]}

### {heading(Установка)[id=appendix_manual_postdeploy_install]}

Чтобы подготовить кластер к работе, выполните команду:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s postdeploy \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

### {heading(Проверка)[id=appendix_manual_postdeploy_check]}

Чтобы проверить результат работы Potsdeploy:

1. Подключитесь к управляющему узлу, на котором находится Bash-скрипт `openrc.sh` (на текущий момент он будет скопирован на все Controlplane-ноды): `ssh cpn003`
1. Переключитесь на пользователя `root` и выполните Bash-скрипт для загрузки в переменные окружения параметров подключения к кластеру:

   ```bash
   $ sudo -i
   # . ~/openrc.sh
   ```
1. Получите список образов виртуальных машин:

   ```bash
   # openstack image list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+----------------------------------------------+--------+
   | ID                                   | Name                                         | Status |
   +--------------------------------------+----------------------------------------------+--------+
   | bc051721-4666-4b02-8463-8220fec10fb6 | Almalinux-9.2                                | active |
   | 2f059b3d-efef-4d05-a519-fec8576a8bcf | Astra_Linux_SE_1.7.2_Orel_GUI                | active |
   | c365aa77-9f78-4ff6-8eb8-b0ba8849060c | CentOS-7.9-22082022                          | active |
   | 5da2979b-5a56-4811-86de-69ea56c8077b | RO732_MIN-STD                                | active |
   | 2c4f7d9a-38ee-4257-80a1-1b96b8551b02 | Ubuntu-22.04-202208                          | active |
   | b12e8012-f31d-4abd-9692-05ec27513775 | almalinux-9-v1.26.5.202310172030.git3ca8b01a | active |
   | 914d7fdd-9a22-4e5e-94ce-bc275d6299dd | alt-server-10-rev20230208-x86_64             | active |
   | 9515a531-e5ce-4a03-bd8a-400ac9075b3a | amphora-x64-haproxy-202110110805.gitf2ca0ca2 | active |
   | 88e3e8cb-12cf-433a-8c74-e20650c9b40f | cirros-0.5.1-x86_64                          | active |
   +--------------------------------------+----------------------------------------------+--------+
   ```
   {/caption}

   В ответ передаётся список образов ВМ. Статусы образов должны быть `active`.
1. Получите список образов виртуальных сетей:

   ```bash
   # openstack network list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+-----------------+--------------------------------------+
   | ID                                   | Name            | Subnets                              |
   +--------------------------------------+-----------------+--------------------------------------+
   | 057312c6-8c95-428a-8e4b-f857447fd250 | external        | 8536c67a-c3f9-4eed-9bfd-a6b7b468b0b3 |
   | 08456b98-a10d-435a-8886-746b7b3e44ac | local-net       | 6f695d13-e30f-40ea-bc12-d8c68ffa9379 |
   | 623db9fe-0618-4cd3-8ca3-290825455301 | local-net       | d64209d7-9e7b-462d-92a9-872012d6e0e8 |
   | 819b2c3c-6e1a-4ede-8f3f-823a76f0ff3f | local-net       | 843810ea-d058-4e44-b770-041feebdfb43 |
   | 95eb2a35-1d97-47f0-a1c5-41e72f9d5b2b | local-net       | 575a7004-4d6a-4c5c-b37c-8f3c42dbf9e0 |
   | f90a1094-44f2-4206-9c79-e50e80432fa2 | lb-mgmt-net-AZ1 | a35c8cd8-e358-42ff-b247-c54d39a8c539 |
   +--------------------------------------+-----------------+--------------------------------------+
   ```
   {/caption}

   В ответ передаётся список сетей, в том числе сеть `external`.

{ifdef(box)}

## {heading(PaaS)[id=sys_install_manual_paas]}

### {heading(Установка)[id=appendix_manual_paas_install]}

Чтобы установить PaaS, выполните команду:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -s paas \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

### {heading(Проверка)[id=appendix_manual_paas_check]}

Чтобы проверить результат установки PaaS:

1. Проверьте сервис nexus-proxy:

   ```bash
   $ sudo kubectl -n nexus-vkcloud get pods
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   NAME                                       READY   STATUS    RESTARTS    AGE
   nexus-proxy-nexus-proxy-846b67bd5f-hqczw   1/1     Running   0           55m
   ```
   {/caption}

После запуска Trove выполните проверку:

1. Получите список эндпоинтов Trove:

   ```bash
   # openstack endpoint list --service trove --interface internal
   ```

1. Убедитесь, что полученный эндпоинт отвечает на запросы:

   ```bash
   # curl <ЭНДПОИНТ_TROVE>
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   {"versions": [{"id": "v1.0", "status": "CURRENT", "updated": "2012-08-01T00:00:00Z", "links": [{"rel": "self", "href": "http://internal.private.infra.devmail.ru:8779/v1.0/"}]}]}
   ```
   {/caption}

1. Убедитесь что список кластеров Magnum не пустой:

   ```bash
   # yum install python3-magnumclient -y
   # magnum cluster-template-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +--------------------------------------+-------------------------------------------+
   | uuid                                 | name                                      |
   +--------------------------------------+-------------------------------------------+
   | 0e4c2f5b-3caa-4e21-a188-b1d1df1f783d | Kubernetes-almalinux-v1.26.5-mcs.external |
   +--------------------------------------+-------------------------------------------+
   ```
   {/caption}
1. Проверьте статистику Magnum:

   ```bash
   # magnum stats-list
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   +----------+-------+
   | Property | Value |
   +----------+-------+
   | clusters | 0     |
   | nodes    | 0     |
   +----------+-------+
   ```
   {/caption}

   {/ifdef}
