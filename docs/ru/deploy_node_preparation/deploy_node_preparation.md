# {heading(Подготовка инсталлятора)[id=deploy_node_preparation]}

Дистрибутив распространяется по приватной ссылке или на физическом носителе.

{ifndef(box)}
NOTE: Дистрибутив для автоматизированной установки {var(sys2)} в виде хранилища артефактов Nexus запрашивается у производителя {var(system)}.
{/ifndef}

Дистрибутив состоит из следующих частей:

* Архивы с:

   * Файлами, необходимыми для запуска изолированного Nexus-сервиса.
   * Ansible playbooks и ролями, необходимыми для инсталлятора.
   * Inventory-генератором под различные ОС.

* Документация на {var(sys4)}.

## {heading(Распаковка архивов)[id=deploy_node_unpacking]}

Подготовьте необходимые архивы:

1. Скачайте архивы, необходимые для установки {var(sys2)}, в домашнюю директорию пользователя с настроенным беспарольным SSH-доступом (например, `ansible` — `/home/ansible/`).
1. Перейдите на деплой-ноду, переименуйте или удалите репозитории по умолчанию:

   ```console
   $ ls -1 /etc/yum.repos.d/ | sudo xargs -i mv /etc/yum.repos.d/{} /etc/yum.repos.d/{}.bak
   $ sudo yum clean all
   ```

   ```console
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

   Здесь `<RELEASE_NAME>` — название релиза.
1. Распакуйте архивы.

   Состав архива дистрибутива:

   * `nexus-box-${RELEASE_NAME}.tar` — основной архив.
   * `nexus-box-${RELEASE_NAME}.tar.list` — список архивов и файлов основного архива `nexus-box-${RELEASE_NAME}`.
   * `nexus-box-${RELEASE_NAME}.tar.sha1sum` — чек-сумма основного архива.
   * `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz` — плейбуки для установки и конфигурации облака, а так же ряд вспомогательных инструментов.
   * `repos_mcs_distr_box-${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с плейбуками.
   * `invgen_${RELEASE_NAME}.tar.gz` — Inventory-генератор для первичной настройки `inventory`.
   * `invgen_${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с Inventory-генератором.
   * `docs_box-${RELEASE_NAME}.tar.gz` — архив с документацией.
   * `docs_box-${RELEASE_NAME}.tar.gz.sha1sum` — чек-сумма архива с документацией.

1. Проверьте чек-суммы:

   ```console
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

## {heading(Распаковка архива Nexus)[id=deploy_node_nexus]}

<warn>

Убедитесь в наличии необходимого объёма памяти в директории `/home/<USERNAME>/` (нужно около 300 ГБ) и в директории `/var/lib` (нужно около 200 ГБ). Во время распаковок требуется большой объем памяти.

</warn>

Распакуйте архив `nexus-box-$RELEASE_NAME.tar`:

{ifdef(box)}
```console
$ RELEASE_NAME='4.0'
$ tar -xf nexus-box-${RELEASE_NAME}.tar
$ cd nexus-box-${RELEASE_NAME}
```
{/ifdef}

{ifndef(box)}
```console
$ RELEASE_NAME='4.0-gov'
$ tar -xf nexus-box-${RELEASE_NAME}.tar
$ cd nexus-box-${RELEASE_NAME}
```
{/ifndef}

Чтобы удалить исходный архив, выполните команду:

```console
$ rm -rf ~/nexus-box-${RELEASE_NAME}.tar
```

Состав архива:

* `docker-rpms.tar.gz` — архив в rpm-пакетами сервиса Docker для оффлайн-установки.
* `nexus3_3.40.1.tar.gz` — Docker-образ Nexus, сохранённый в архиве.
* `volume-nexus.tar.gz` — архив с данными для Nexus.
* `run_nexus.sh` — скрипт запуска Nexus.

## {heading(Запуск сервиса Nexus)[id=deploy_node_unpacking_nexus]}

1. Установите на деплой-ноду Docker-сервис:

   ```console
   $ tar xvf docker-rpms.tar.gz
   $ sudo yum install -y ./docker-ce/*.rpm
   ```

1. Запустите сервис Docker и проверьте его запуск. Статус должен быть `active (runnung)`:

   ```console
   $ sudo systemctl enable docker
   $ sudo systemctl restart docker
   $ sudo systemctl status docker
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

   ```console
   $ rm -rf docker-ce docker-rpms.tar.gz
   ```

1. Запустите скрипт `run_nexus.sh` под sudo с указанием версии и сохранением вывода в файле `~/run_nexus.out`:

   ```console
   $ sudo ./run_nexus.sh ${RELEASE_NAME} | tee ~/run_nexus.out
   ```

   <warn>

   После успешного выполнения скрипта пароль администратора для доступа к серверу Nexus будет выведен в строке `NEXUS ADMIN PASSWORD IS: <PASSWORD>`. Сохраните его. Он также будет выведен в файл `~/run_nexus.out` на деплой-ноде. Удалите этот файл после сохранения пароля.

   </warn>

   <info>

   В рамках работы скрипта `run_nexus.sh` на Nexus будут прописаны часть rpm-репозиториев и установлен Аnsible со всеми необходимыми плагинами.

   </info>

{ifdef(cer)}
## {heading(Наполнение Nexus хранилища дистрибутивами {var(sys2)})[id=deploy_node_distr_nexus]}

1. Распакуйте архив `distr_vk.zip` в директорию `deploy/distr_vk`:

   ```console
   $ unzip distr_vk.zip -d deploy/distr_vk
   ```
1. Удалите исходный архив:

   ```console
   $ rm -rf ~/distr_vk.zip
   ```
1. Переместите файл срипта `upload_artifacts.sh` в директорию `deploy/distr_vk`:

   ```console
   $ mv ~/upload_artifacts.sh deploy/distr_vk
   $ cd deploy/distr_vk
   ```

1. В файле скрипта `upload_artifacts.sh` в строке `NEXUS_PASSWORD` введите пароль администратора для доступа к серверу Nexus.
1. Запустите скрипт `upload_artifacts.sh` из директории `deploy/distr_vk`:

   ```console
   $ sudo ./upload_artifacts.sh
   ```

<info>

Файл скрипта `upload_artifacts.sh` поставляется с архивом `distr_vk.zip`.
{/ifdef}

</info>

## {heading(Проверка Docker, Nexus, Ansible)[id=deploy_node_unpacking_check]}

### {heading(Проверка Docker)[id=deploy_node_unpacking_check_docker]}

Чтобы проверить работоспособность Docker, выполните команду:

```console
$ sudo docker ps
```

{caption(Пример ожидаемого результата)[align=left;position=above]}
```console
CONTAINER ID   IMAGE                    COMMAND                   CREATED       STATUS       PORTS     NAMES
bf38a127b456   sonatype/nexus3:3.62.0   "sh -c ${SONATYPE_DI…}"   5 hours ago   Up 5 hours             nexus3-box-4.1.0
```
{/caption}

### {heading(Проверка Nexus)[id=deploy_node_unpacking_check_nexus]}

Чтобы проверить репозитории Nexus:

1. Проверьте работоспособность портов `8081`, `5553` и `6663`:

   ```console
   $ ss -ltn | grep -E "8081|5553|6663"
   ```
1. Проверьте, отвечает ли Nexus на запросы:

   1. Проверьте список репозиториев по порту 8081:

      ```console
      $ curl -s 127.0.0.1:8081/service/rest/v1/repositories
      ```
      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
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

      ```console
      $ curl 127.0.0.1:5553/v2/_catalog
      ```
      {caption(Пример ожидаемого результата)[align=left;position=above]}
      ```console
      {"repositories":["beats/filebeat","beats/metricbeat","corpcloud/cni","corpcloud/consul-k8s","corpcloud/coredns","corpcloud/envsubst","corpcloud/k8s-dns-node-cache","corpcloud/kube-controllers","corpcloud/node","corpcloud/pause","corpcloud/pod2daemon-flexvol","iaas/ghosts","iaas/keystone-govcloud","iaas/sdn-proxy-redos","infra/back/api-gateway/admin-govcloud",
      ...
      ```
      {/caption}

### {heading(Проверка Ansible)[id=deploy_node_unpacking_check_ansile]}

Чтобы проверить работоспособность Ansible, выполните команду:

```console
$ ansible --version
```

{caption(Пример ожидаемого результата)[align=left;position=above]}
```console
ansible 2.9.27
  config file = None
  configured module search path = ['/home/redos/.ansible/plugins/modules', '/usr/share/ansible/plugins/modules']
  ansible python module location = /usr/lib/python3.8/site-packages/ansible
  executable location = /usr/bin/ansible
  python version = 3.8.2 (default, Apr 14 2023, 00:00:00) [GCC 8.3.1 20191121 (Red Hat 8.3.1-6)]
```
{/caption}

После успешного запуска сервисов Docker, Nexus и Ansible подготовьте параметры для инсталляции (подробнее — в разделе {linkto(../parameters_preparation#parameters_preparation)[text=Подготовка параметров для инсталляции]}).