# {heading(Описание скрипта установки)[id=appendix_installer_script]}

Скрипт установки последовательно запускает команды для каждой деплой-группы.

{ifndef(box)}

Скрипт установки расположен в архиве с дистрибутивом в директории `~/scripts`.

Скрипт установки передаётся вместе с дистрибутивом.

<warn>

При отсутствии скрипта установки обратитесь к производителю {var(system)}.
{/ifndef}

</warn>

<!--- //Функциональность автоматического скрипта установки облака: -->

## {heading(Порядок установки деплой-групп)[id=appendix_installer_deploy_group]}

<info>

В скобках указаны опциональные плейбуки.

</info>

{ifdef(box)}
1. `base`: pred-deploy, common, security, public_haproxy, private_haproxy, (rs-deploy), kube, (freeipa), opensearch, zookeeper, kafka, logstash, beats_private, (postfix).
1. `ceph`: ceph-osd-deploy.
1. `main`: helm-memcached, galera, proxysql, consul, rabbitmq, etcd-cluster, zabbix, common, zabbix_configure_resources, monfront, stolon-cluster, (redis), (rabbit-persistent).
1. `iam`: (freeipa), helm-keycloak, breeze-deploy, dusk-deploy, helm-auth-service, helm-policy-service, helm-services-manager, helm-services-manager-proxy, helm-iam-service, helm-users-service, helm-projects-service-proxy, helm-superadmin-users, helm-session-manager, helm-sync-service, helm-blocker-service, helm-api-gateway.
1. `core`: helm-keystone, (barbican-deploy), cinder-volume-deploy, cinder-backup-deploy, helm-katana-victoriametrics, helm-katana-mongodb, helm-katana, nova-controller-deploy, helm-sdn-proxy, neutron-controller-deploy, neutron-network-deploy, neutron-dhcp-deploy, glance-deploy, (sprut-controller-deploy), (sprut-network-deploy), (helm-sprut), (ghosts-privatedns), (helm-ghosts-private-dns), compute-deploy, (cinder-volume-scst-deploy).
1. `iaas`: (manila-controller-deploy), (manila-share-deploy), (helm-manila-billing), (octavia-deploy), (helm-octavia-billing), helm-mcs-admin-ui, helm-billingcore, helm-billingcore-billing-notifications, helm-gb-api-gateway, helm-billing-account-service, helm-scrooge, helm-quota-manager, helm-nova-billing, helm-license-billing, helm-cinder-billing, helm-sdn-billing, helm-frontapp-theme, helm-frontapp-configuration, helm-frontapp, helm-karboii-karti, helm-celery-zabbix.
1. `paas`: (clickhouse), (helm-cloud-audit-logs), (post-deploy), (imageloader), (helm-nexus-proxy), (helm-trove), (helm-magnum-keystone-auth),(helm-magnum-gateway), (helm-magnum), (helm-magnum-addons), (helm-magnum-rapid), (helm-xaas), victoriametrics-deploy, helm-alerting-victoria-metrics, clickhouse, helm-metrics-server, helm-erebor, helm-ics, helm-templater, helm-tetsuo, helm-cloud-alerting, helm-laas-admin, helm-laas-writer-api, helm-laas-reader-api.
1. `postdeploy`: post-deploy, (nbgp-deploy), imageloader.
{/ifdef}

{ifndef(box)}
. `base`: pred-deploy, common, public_haproxy, private_haproxy, (rs-deploy), kube, opensearch, zookeeper, kafka, logstash, beats_private, (postfix).
. `ceph`: ceph-osd-deploy.
. `main`: helm-memcached, galera, proxysql, consul, rabbitmq, etcd-cluster, zabbix, common, zabbix_configure_resources, monfront, stolon-cluster.
. `iam`: (freeipa), helm-keycloak, breeze-deploy, dusk-deploy, helm-auth-service, helm-policy-service, helm-services-manager, helm-services-manager-proxy, helm-iam-service, helm-users-service, helm-projects-service-proxy, helm-superadmin-users, helm-session-manager, helm-sync-service, helm-blocker-service, helm-api-gateway.
. `core`: helm-keystone, cinder-volume-deploy, cinder-backup-deploy, helm-katana-victoriametrics, helm-katana-mongodb, helm-katana, nova-controller-deploy, helm-sdn-proxy, neutron-controller-deploy, neutron-network-deploy, neutron-dhcp-deploy, glance-deploy, helm-mcs-admin-ui, helm-billingcore, helm-billingcore-billing-notifications, helm-gb-api-gateway, helm-billing-account-service, helm-scrooge, helm-quota-manager, helm-nova-billing, helm-license-billing, helm-cinder-billing, helm-sdn-billing, helm-frontapp-theme, helm-frontapp-configuration, helm-frontapp, helm-karboii-karti, nbgp-deploy.
. `postdeploy`: post-deploy, imageloader.
{/ifndef}

<err>

По умолчанию скрипт `box.sh` запускает все группы в нужной последовательности, но если необходимо запустить какую-либо группу, выполните команды, указанные далее.

</err>

## {heading(Команды на запуск групп и их последовательность)[id=appendix_installer_starting_group]}

1. `base`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s base
   ```

1. `ceph`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s ceph
   ```

1. `main`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s main
   ```

1. `iam`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s iam
   ```

1. `core`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s core
   ```

1. `iaas`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s iaas
   ```

   {ifdef(box)}
1. `paas`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s paas
   ```
   {/ifdef}

1. `postdeploy`:

   ```console
   $ cd ~/inventory/vkcloud
   $ ../ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -s postdeploy
   ```
Чтобы запустить группы в определённой последовательности, перечислите их через запятую. При этом при первичной установке важно соблюдать указанную последовательность групп. Иначе в ходе установки возникнут проблемы зависимостей компонентов друг от друга.

Чтобы запустить определённый плейбук, используйте ключ `--playbook` или `-p`. В этом случае будет выполнен только он.

{caption(Пример выполнения отдельного плейбука)[align=left;position=above]}
```console
$ cd ~/inventory/vkcloud
$ ~/inventory/ansible-openstack/tools/box.sh deploy -b ../ansible-openstack -i vkcloud.yml -p helm-keystone.yml
```
{/caption}

Список названий плейбуков в каждой группе приведён в разделе **Состав деплой-групп и порядок установки** README-файла. Например, в группу `base` входят следующие плейбуки:

```txt
**base**    pred-deploy, common, security, public_haproxy, private_haproxy, (rs-deploy), kube, (freeipa), opensearch, zookeeper, kafka, logstash, beats_private, (postfix).
```
