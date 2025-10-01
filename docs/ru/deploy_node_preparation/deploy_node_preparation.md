# {heading(Подготовка инсталлятора)[id=deploy_node_preparation]}

Дистрибутив распространяется либо по приватной ссылке, либо на физическом носителе.

Дистрибутив состоит из следующих частей:

* Архивы файлов:
   * Архив с файлами, необходимыми для запуска изолированного Nexus-сервиса.
   * Архив с Ansible playbooks и ролями, необходимыми для инсталлятора.
* Документация на {var(sys4)}.

## {heading(Распаковка архивов)[id=unpacking_archives]}

Чтобы распаковать архивы на деплой-ноде:

1. Скачайте архивы, необходимые для установки {var(sys2)} в домашнюю директорию пользователя `centos` — `/home/centos/`.
1. Перейдите на деплой-ноду, переименуйте (или удалите) репозитории по умолчанию:

   ```console
   ls -1 /etc/yum.repos.d/ | xargs -i mv /etc/yum.repos.d/{} /etc/yum.repos.d/{}.bak
   ```
   
1. Распакуйте архив `nexus-box-${RELEASE_NAME}.tar`:

   ```console
   RELEASE_NAME='3.0.7'
   tar -xf nexus-box-${RELEASE_NAME}.tar \
   && cd nexus-box-${RELEASE_NAME}
   ```

<info>

Состав дистрибутива:

* `nexus-box-${RELEASE_NAME}.tar` — основной архив
* `nexus-box-${RELEASE_NAME}.tar.list` — список архивов и файлов основного архива `nexus-box-${RELEASE_NAME}`.
* `nexus-box-${RELEASE_NAME}.tar.sha1sum` — чек-сумма основного архива.
* `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz` — inventory и плейбуки для облака, CEPH, а также файлы и шаблоны для Магазина приложений.
* `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с плейбуками.

{caption(Пример команды проверки чек-суммы)[align=left;position=above]}
```console
sha1sum nexus-box-${RELEASE_NAME}.tar
sha1sum repos_mcs_distr_box-${RELEASE_NAME}.tar.gz
```
{/caption}

, где `${RELEASE_NAME}` — название релиза.

</info>

После распаковки архивов возможна подготовка инсталлятора, см. разделы далее.

## {heading(Запуск сервиса Docker)[id=starting_the_docker_service]}

Чтобы запустить сервис Docker:

1. Установите Docker (входит в состав дистрибутива):

   ```console
   tar xvf docker-rpms.tar.gz
   sudo yum install -y ./docker-ce/*.rpm
   ```
  
1. Запустите скрипт `run_nexus.sh`:

   ```console
   sudo ./run_nexus.sh ${RELEASE_NAME}
   ```

   <info>

   После успешного выполнения скрипта будет запущен сервис Docker, а также выведен пароль администратора для доступа к серверу Nexus.

   </info>

   <info>

   В рамках работы скрипта Nexus будут установлены также дополнительные пакеты, в том числе `python2-jinja2.noarch` и `zabbix_api`.

   </info>

## {heading(Проверка Docker, Nexus, Ansible)[id=deploy_node_docker_nexus_ansible_check]}

### {heading(Проверка Docker)[id=deploy_node_docker_setup]}

Чтобы проверить работоспособность Docker, необходимо выполнить следующую команду:

```console
sudo docker ps
```

{caption(Пример ожидаемого вывода выполненной команды)[align=left;position=above]}
```console
CONTAINER ID        IMAGE                    COMMAND                  CREATED             STATUS              PORTS               NAMES
b1cc4fc8d9ae        sonatype/nexus3:3.40.1   "sh -c ${SONATYPE_DI…"   2 days ago          Up 2 days                               nexus3-box-3.0.7
```
{/caption}

### {heading(Проверка Nexus)[id=deploy_node_nexus_setup]}

Чтобы проверить репозитории Nexus:

1. Проверьте работоспособность портов `8081`, `5553` и `6663`:

   ```console
   ss -ltn | grep -E "8081|5553|6663"
   ```

   {caption(Пример вывода команды)[align=left;position=above]}
   ```console
   LISTEN  0   50  *:6663  *:*
   LISTEN  0   50  *:5553  *:*
   LISTEN  0   50  *:8081  *:*
   ```
   {/caption}

1. Проверьте поднялся и отвечает ли Nexus на запросы. Для этого запросите список его репозиториев:

   ```console
   curl 127.0.0.1:5553/v2/_catalog
   ```

   {caption(Ожидаемый вывод выполненной команды)[align=left;position=above]}
   ```console
   {"repositories":["backend/auth-service-admin","backend/auth-service-s2s","backend/services-manager-admin","backend/services-manager-public","backend/services-manager-s2s","beats/filebeat","beats/metricbeat","ceph/daemon","corpcloud/cni","corpcloud/consul-k8s","corpcloud/coredns","corpcloud/envsubst","corpcloud/k8s-dns-node-cache","corpcloud/kube-
   ...
   ```
   {/caption}

### {heading(Проверка Ansible)[id=deploy_node_ansible_setup]}

Чтобы проверить работоспособность Ansible, выполните следующую команду:

```console
ansible --version
```

{caption(Пример вывода выполненной команды)[align=left;position=above]}
```console
ansible 2.9.13
  config file = None
  configured module search path = [u'/home/centos/.ansible/plugins/modules', u'/usr/share/ansible/plugins/modules']
  ansible python module location = /usr/lib/python2.7/site-packages/ansible
  executable location = /bin/ansible
  python version = 2.7.5 (default, Nov 16 2020, 22:23:17) [GCC 4.8.5 20150623 (Red Hat 4.8.5-44)]
```
{/caption}

После успешного запуска сервисов Docker, Nexus и Ansible подготовьте параметры для инсталляции (см. раздел {linkto(../parameters_preparation#parameters_preparation)[text=%text]}).