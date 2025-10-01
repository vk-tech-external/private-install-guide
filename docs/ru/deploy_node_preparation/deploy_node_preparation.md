# {heading(Подготовка инсталлятора)[id=deploy_node_preparation]}

Дистрибутив распространяется по приватной ссылке или на физическом носителе.

Дистрибутив состоит из следующих частей:

* Архивы:

   * Архив файлов, необходимых для запуска изолированного Nexus-сервиса.
   * Архив Ansible playbooks и ролей, необходимыми для инсталлятора.
   * Архив генератора инвентори под различные ОС.

* Документация на {var(sys4)}.

## {heading(Распаковка архивов)[id=deploy_node_unpacking]}

Подготовьте необходимые архивы:

1. Скачайте архивы, необходимые для установки {var(sys2)}, в домашнюю директорию пользователя с настроенным беспарольным SSH-доступом (например, `ansible` — `/home/ansible/`).
1. Перейдите на деплой-ноду, переименуйте или удалите репозитории по умолчанию:

   ```bash
   $ ls -1 /etc/yum.repos.d/ | sudo xargs -i mv /etc/yum.repos.d/{} /etc/yum.repos.d/{}.bak
   $ sudo yum clean all
   ```

   ```bash
   $ cd ~
   $ ls
   docs_box-<RELEASE_NAME>.tar.gz
   docs_box-<RELEASE_NAME>.tar.gz.sha1sum
   invgen_box-<RELEASE_NAME>.tar.gz
   invgen_box-<RELEASE_NAME>.tar.gz.sha1sum
   nexus-box-<RELEASE_NAME>.tar
   nexus-box-<RELEASE_NAME>.tar.list
   nexus-box-<RELEASE_NAME>.tar.sha1sum
   repos_mcs_distr_box-<RELEASE_NAME>.tar.gz
   repos_mcs_distr_box-<RELEASE_NAME>.tar.gz.sha1sum
   ```

   где `<RELEASE_NAME>` — название релиза.
1. Распакуйте архивы.

   Состав архива дистрибутива:

   * `nexus-box-${RELEASE_NAME}.tar` — основной архив.
   * `nexus-box-${RELEASE_NAME}.tar.list` — список архивов и файлов основного архива `nexus-box-${RELEASE_NAME}`.
   * `nexus-box-${RELEASE_NAME}.tar.sha1sum` — чек-сумма основного архива.
   * `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz` — плейбуки для установки и конфигурации облака, а так же ряд вспомогательных инструментов.
   * `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с плейбуками.
   * `invgen_${RELEASE_NAME}.tar.gz` — генератор inventory для первичной настройки `inventory`.
   * `invgen_${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с генератором inventory.
   * `docs_box-${RELEASE_NAME}.tar.gz` — архив с документацией.
   * `docs_box-${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с документацией.

1. Проверьте чек-суммы:

   ```bash
   $ sha1sum docs_box-*.tar.gz;cat docs_box-*.tar.gz.sha1sum; sha1sum invgen_box-*.tar.gz; cat invgen_box-*.tar.gz.sha1sum; sha1sum nexus-box-*.tar; cat nexus-box-*.tar.sha1sum; sha1sum repos_mcs_distr_box-*.tar.gz; cat repos_mcs_distr_box-*.tar.gz.sha1sum
   32a6e33f9e2dbcb1895e9afd2df4ea022f6b7867  docs_box-<RELEASE_NAME>.tar.gz
   32a6e33f9e2dbcb1895e9afd2df4ea022f6b7867  docs_box-<RELEASE_NAME>.tar.gz
   2880b4c1ad685291925d9e994009633e1b60882f  invgen_box-<RELEASE_NAME>.tar.gz
   2880b4c1ad685291925d9e994009633e1b60882f  invgen_box-<RELEASE_NAME>.tar.gz
   47e0b706bc3d7ea1bdcb34d7cc6e8349e75f986a  nexus-box-<RELEASE_NAME>.tar
   47e0b706bc3d7ea1bdcb34d7cc6e8349e75f986a  nexus-box-<RELEASE_NAME>.tar
   9541f635daf347deedfa9dd8e25f500f2a4d6e1f  repos_mcs_distr_box-<RELEASE_NAME>.tar.gz
   9541f635daf347deedfa9dd8e25f500f2a4d6e1f  repos_mcs_distr_box-<RELEASE_NAME>.tar.gz
   ```

   <warn>

   Пары чек-сумм должны совпадать. Иначе использовать данный дистрибутив нельзя. Необходимо перезагрузить битый архив.

   </warn>

## {heading(Распаковка архива Nexus)[id=NEED_ID_HEADING]}

<warn>

Убедитесь в наличии необходимого объема памяти в директории `/home/<USERNAME>/` (нужно около 300 ГБ) и в директории `/var/lib` (нужно около 200 ГБ). Во время распаковок требуется большой объем памяти.

</warn>

Распакуйте архив `nexus-box-${RELEASE_NAME}.tar`:

{ifdef(box)}
```bash
$ RELEASE_NAME='4.0'
$ tar -xf nexus-box-${RELEASE_NAME}.tar
$ cd nexus-box-${RELEASE_NAME}
```
{/ifdef}

{ifndef(box)}
```bash
$ RELEASE_NAME='4.0-gov'
$ tar -xf nexus-box-${RELEASE_NAME}.tar
$ cd nexus-box-${RELEASE_NAME}
```
{/ifndef}


Чтобы удалить исходный архив, выполните команду:


```bash
$ rm -rf ~/nexus-box-${RELEASE_NAME}.tar
```

Состав архива:

* `docker-rpms.tar.gz` — архив в rpm-пакетами сервиса Docker для оффлайн-установки.
* `nexus3_3.40.1.tar.gz` — Docker-образ Nexus, сохранённый в архиве.
* `volume-nexus.tar.gz` — архив с данными для Nexus.
* `run_nexus.sh` — скрипт запуска Nexus.

## {heading(Запуск сервиса Nexus)[id=deploy_node_unpacking_nexus]}

1. Установите на деплой-ноду Docker-сервис:

   ```bash
   $ tar xvf docker-rpms.tar.gz
   $ sudo yum install -y ./docker-ce/*.rpm
   ```
1. Запустите сервис Docker и проверьте его запуск. Статус должен быть `active (runnung)`:

   ```bash
   $ sudo systemctl restart docker
   $ systemctl status docker
     docker.service - Docker Application Container Engine
        Loaded: loaded (/usr/lib/systemd/system/docker.service; enabled; vendor preset: disabled)
        Active: active (running) since Wed 2023-10-18 16:52:23 MSK; 6 days ago
   TriggeredBy: ● docker.socket
          Docs: https://docs.docker.com
      Main PID: 33219 (dockerd)
         Tasks: 9
        Memory: 37.1M
           CPU: 1min 41.510s
        CGroup: /system.slice/docker.service
                └─33219 /usr/bin/dockerd -H fd:// --containerd=/run/containerd/containerd.sock
   ```

   Чтобы удалить исходный архив Docker и его распаковку, выполните команду:

   ```bash
   $ rm -rf docker-ce docker-rpms.tar.gz
   ```

1. Запустите скрипт `run_nexus.sh` под sudo с указанием версии и сохранением вывода в файле `~/run_nexus.out`:

   ```bash
   $ sudo ./run_nexus.sh ${RELEASE_NAME} | tee ~/run_nexus.out
   ```

   <info>

   После успешного выполнения скрипта пароль администратора для доступа к серверу Nexus будет выведен в строке `NEXUS ADMIN PASSWORD IS: <PASSWORD>`. Сохраните его. Он также будет выведен в файл `~/run_nexus.out` на деплой-ноде. Удалите этот файл после сохранения пароля.

   </info>

   <info>

   В рамках работы скрипта `run_nexus.sh` на Nexus будут прописаны часть rpm-репозиториев и установлен Аnsible со всеми необходимыми плагинами.

   </info>

## {heading(Проверка Docker, Nexus, Ansible)[id=deploy_node_unpacking_check]}

### {heading(Проверка Docker)[id=deploy_node_unpacking_check_docker]}

Чтобы проверить работоспособность Docker, выполните команду:

```bash
$ sudo docker ps
```

{caption(Пример ожидаемого результата)[align=left;position=above]}
```bash
CONTAINER ID   IMAGE                    COMMAND                   CREATED       STATUS       PORTS     NAMES
bf38a127b456   sonatype/nexus3:3.40.1   "sh -c ${SONATYPE_DI…}"   5 hours ago   Up 5 hours             nexus3-box-4.0
```
{/caption}

### {heading(Проверка Nexus)[id=deploy_node_unpacking_check_nexus]}

Чтобы проверить репозитории Nexus:

1. Проверьте работоспособность портов `8081`, `5553` и `6663`:

   ```bash
   $ ss -ltn | grep -E "8081|5553|6663"
   ```

1. Проверьте, отвечает ли Nexus на запросы.

   Для этого проверьте список репозиториев по порту 8081:

   ```bash
   $ curl -s 127.0.0.1:8081/service/rest/v1/repositories
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   [ {
     "name" : "public-mcs-helm",
     "format" : "helm",
     "type" : "hosted",
     "url" : "http://127.0.0.1:8081/repository/public-mcs-helm",
     "attributes" : { }
   }, {
     "name" : "magnum-helm",
     "format" : "helm",
     "type" : "hosted",
     "url" : "http://127.0.0.1:8081/repository/magnum-helm",
     "attributes" : { }
   }, {
     "name" : "raw-repo",
     "format" : "raw",
     "type" : "hosted",
     "url" : "http://127.0.0.1:8081/repository/raw-repo",
     "attributes" : { }
   }, {
     "name" : "magnum-registry",
   ...
   ```
   {/caption}
1. Запросите список Docker-образов Nexus по порту 5553:

   ```bash
   $ curl 127.0.0.1:5553/v2/_catalog
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```bash
   {"repositories":["beats/filebeat","beats/metricbeat","corpcloud/cni","corpcloud/consul-k8s","corpcloud/coredns","corpcloud/envsubst","corpcloud/k8s-dns-node-cache","corpcloud/kube-controllers","corpcloud/node","corpcloud/pause","corpcloud/pod2daemon-flexvol","iaas/ghosts","iaas/keystone-govcloud","iaas/sdn-proxy-redos","infra/back/api-gateway/admin-govcloud",
   ...
   ```
   {/caption}

### {heading(Проверка Ansible)[id=deploy_node_unpacking_check_ansile]}

Чтобы проверить работоспособность Ansible, выполните команду: `ansible --version`.

{caption(Пример ожидаемого результата)[align=left;position=above]}
```bash
ansible 2.9.27
  config file = None
  configured module search path = [u'/home/redos/.ansible/plugins/modules', u'/usr/share/ansible/plugins/modules']
  ansible python module location = /usr/lib/python2.7/site-packages/ansible
  executable location = /bin/ansible
  python version = 2.7.5 (default, Nov 16 2020, 22:23:17) [GCC 4.8.5 20150623 (Red Hat 4.8.5-44)]
```
{/caption}

После успешного запуска сервисов Docker, Nexus и Ansible подготовьте параметры для инсталляции (подробнее — в разделе {linkto(../parameters_preparation#parameters_preparation)[text=Подготовка параметров для инсталляции]}).