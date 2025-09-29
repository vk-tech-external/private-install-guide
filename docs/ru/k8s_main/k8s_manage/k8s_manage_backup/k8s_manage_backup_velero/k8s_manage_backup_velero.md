# {heading(Установка Velero)[id=k8s_manage_backup_velero]}

Velero — это клиент-серверная утилита для резервного копирования и восстановления ресурсов кластера Kubernetes.

Перед установкой Velero, проверьте что:

* Тип кластера не ниже Standard-6-6 (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_cluster_type#k8s_cluster_types)[text=%text]}). Если кластера нет, создайте его (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_create#k8s_create)[text=%text]}).
* Группы worker-узлов кластера содержат минимум 2 свободных vCPU (Standard-2-2).
* Подготовлено хранилище S3 для Velero.

## {heading(Установка)[id=k8s_velero_install]}

Чтобы установить Velero в кластер:

1. Выберите кластер с нужными характеристиками.
1. Скачайте файл `kubeconfig.yaml` кластера, если он не был скачен ранее (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_connect_cluster#k8s_connect_cluster_download_konfig)[text=Загрузка конфигурационного файла кластера]}).
   
1. Обновите токен доступа по API в файле `kubeconfig`, если это не было сделано ранее (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_connect_cluster#k8s_connect_cluster_download_konfig)[text=Подготовка файла kubeconfig]}).

1. Убедитесь, что к кластеру можно подключиться через `kubectl` (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
   
1. Проверьте доступность кластера и при необходимости проксируйте трафик из внутреннего контура:

   ```console
   $ ssh -o "StrictHostKeyChecking=no" -i <SSH_КЛЮЧ_СЕРВЕРА> -L <ЛОКАЛЬНЫЙ_ПОРТ>: <IP_АДРЕС_MASTER_УЗЛА_КЛАСТЕРА>:<ПОРТ_МАСТЕР_УЗЛА_КЛАСТЕРА> -J <IP_АДРЕС_СЕРВЕРА> <...>
   ```

1. Определите версию Velero. 

   <warn>

   Версия Velero должна быть совместима с версией кластера Kubernetes (подробнее — в [официальной документации](https://github.com/vmware-tanzu/velero#velero-compatibility-matrix)).

   </warn>

1. Загрузите Velero:

   {caption(Пример для Velero 1.14)[align=left;position=above]}
   ```console
   $ curl -L https://github.com/vmware-tanzu/velero/releases/download/v1.14.0/velero-v1.14.0-darwin-amd64.tar.gz -o velero-v1.14.0-darwin-amd64.tar.gz
   ```
   {/caption}

1. Распакуйте архив:

   ```console
   $ tar -xvf velero-v1.14.0-darwin-amd64.tar.gz
   ```
   Здесь `velero-v1.14.0-darwin-amd64.tar.gz` — скаченный архив Velero 1.14.

1. Переместите бинарный файл Velero в каталог, включенный в переменную среды окружения `Path` (для Windows) или `PATH` для (Linux/macOS), чтобы использовать его из любого места в командной строке. Например:

   ```console
   $ sudo mv velero /usr/local/bin/
   ```
1. Определите версию плагина AWS, соответствующую используемой версии Velero (подробнее — в [официальной документации](https://github.com/vmware-tanzu/velero-plugin-for-aws#compatibility)).
1. Установите серверную часть Velero в кластер Kubernetes. В команде укажите имя бакета, созданного для Velero, и путь к файлу с учетными данными аккаунта хранилища S3:

   {caption(Linux/macOS)[align=left;position=above]}
   ```console
   $ velero install \
   --image=<REGISTRY_URL>/velero/velero:v<ВЕРСИЯ_VELERO> \
   --plugins \
     <REGISTRY_URL>/velero/velero-plugin-for-aws:v<ВЕРСИЯ_AWS>, <REGISTRY_URL>/velero-plugin-mcs:v1.2.2 \
   --provider aws \
   --bucket <ИМЯ_БАКЕТА> \
   --secret-file <ПУТЬ_ДО_ФАЙЛА> \
   --use-volume-snapshots=false \
   --backup-location-config \
     region=ru-msk,s3ForcePathStyle="true",s3Url=<ДОМЕН>
   ```
   {/caption}

   {caption(Windows)[align=left;position=above]}
   ```console
   $ velero install `
   --image=<REGISTRY_URL>/velero/velero:v<ВЕРСИЯ_VELERO> `
   --plugins `
     <REGISTRY_URL>/velero/velero-plugin-for-aws:v<ВЕРСИЯ_AWS>, <REGISTRY_URL>/velero-plugin-mcs:v1.2.2`
   --provider aws `
   --bucket <ИМЯ_БАКЕТА> `
   --secret-file <ПУТЬ_ДО_ФАЙЛА> `
   --use-volume-snapshots=false `
   --backup-location-config `
     region=ru-msk,s3ForcePathStyle="true",s3Url=<ДОМЕН>
   ```
   {/caption}

   Здесь:

    * `<REGISTRY_URL>` — URL-адрес, где лежат плагины.
    * `<ВЕРСИЯ_AWS>` — версия плагина AWS, скаченный на шаге 8.
    * `<ВЕРСИЯ_VELERO>` — версия Velero, скаченный на шаге 6.
    * `<ИМЯ_БАКЕТА>` — имя бакета для Velero.
    * `<ПУТЬ_ДО_ФАЙЛА>` — путь к файлу с учетными данными аккаунта хранилища S3.
    * `<ДОМЕН>` — домен хранилища S3.

   После завершения установки будет выведено сообщение:

   ```console
   Velero is installed! ⛵ Use 'kubectl logs deployment/velero -n velero' to view the status.
   ```

1. Создайте секрет Kubernetes для авторизации серверной части Velero:

   {caption(Linux/macOS)[align=left;position=above]}
   ```console
   $ kubectl -n velero create secret generic openstack-cloud-credentials \
   --from-literal OS_PROJECT_ID=$OS_PROJECT_ID \
   --from-literal OS_REGION_NAME=$OS_REGION_NAME \
   --from-literal OS_IDENTITY_API_VERSION=$OS_IDENTITY_API_VERSION \
   --from-literal OS_AUTH_URL=$OS_AUTH_URL \
   --from-literal OS_AUTH_TYPE=$OS_AUTH_TYPE \
   --from-literal OS_TOKEN=$OS_TOKEN \
   --from-literal OS_INTERFACE=$OS_INTERFACE \
   --from-literal OS_FILE_OPERATION_TIMEOUT=$OS_FILE_OPERATION_TIMEOUT \
   --from-literal OS_DOMAIN_NAME=$OS_USER_DOMAIN_NAME \
   -o yaml
   ```
   {/caption}

   {caption(Windows)[align=left;position=above]}
   ```console
   $ kubectl -n velero create secret generic openstack-cloud-credentials `
   --from-literal OS_PROJECT_ID=$env:OS_PROJECT_ID `
   --from-literal OS_REGION_NAME=$env:OS_REGION_NAME `
   --from-literal OS_IDENTITY_API_VERSION=$env:OS_IDENTITY_API_VERSION `
   --from-literal OS_AUTH_URL=$env:OS_AUTH_URL `
   --from-literal OS_AUTH_TYPE=$env:OS_AUTH_TYPE `
   --from-literal OS_TOKEN=$env:OS_TOKEN `
   --from-literal OS_INTERFACE=$env:OS_INTERFACE `
   --from-literal OS_FILE_OPERATION_TIMEOUT=$env:OS_FILE_OPERATION_TIMEOUT `
   --from-literal OS_DOMAIN_NAME=$env:OS_USER_DOMAIN_NAME `
   -o yaml
   ```
   {/caption}

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   apiVersion: v1
   data:
   OS_AUTH_URL: ...
   OS_DOMAIN_NAME: ...
   ...
   kind: Secret
   metadata:
   creationTimestamp: ...
   name: openstack-cloud-credentials
   namespace: velero
   resourceVersion: ...
   selfLink: ...
   uid: ...
   type: Opaque
   ```
   {/caption}

1. Обновите развертывание (deployment) Velero в кластере с помощью патча, чтобы:

    * Ограничить потребление ресурсов плагинами Velero для AWS и {var(sys2)}.
    * Указать секрет с переменными для авторизации в {var(sys3)}.

    1. Создайте файл с патчем `velero-patch.yaml`:

       {caption(velero-patch.yaml)[align=left;position=above]}
       ```yaml
       spec:
         template:
           spec:
             containers:
               - name: velero
                 envFrom:
                   - secretRef:
                       name: openstack-cloud-credentials
             initContainers:
               - name: velero-velero-plugin-for-aws
                 resources:
                   limits:
                     cpu: "1"
                     memory: 512Mi
                 requests:
                     cpu: 500m
                     memory: 256Mi
               - name: velero-velero-plugin-mcs
                 resources:
                   limits:
                     cpu: "1"
                     memory: 512Mi
                 requests:
                     cpu: 500m
                     memory: 256Mi
       ```
       {/caption}

    1. Примените патч к развертыванию Velero:

       ```console
       $ kubectl patch deployment velero -n velero --patch-file velero-patch.yaml
       ```

   Развертывание Velero будет обновлено и перезапущено.

1. Задайте для снапшотов расположение по умолчанию:

   ```console
   $ velero snapshot-location create default --provider openstack --config region=ru-msk
   ```

## {heading(Проверка работоспособности)[id=k8s_velero_checking_functionality]}

1. Проверьте, что установлены плагины `velero.io/aws` и `velero.io/openstack`:

   ```console
   $ velero plugin get
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME                      KIND
   ...                       ...
   velero.io/aws             VolumeSnapshotter
   velero.io/openstack       VolumeSnapshotter
   ```
   {/caption}

1. Проверьте расположение резервных копий:

   ```console
   $ velero backup-location get
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME      PROVIDER   BUCKET/PREFIX   PHASE       LAST VALIDATED   ACCESS MODE   DEFAULT
   default   aws        ...             Available   ...              ReadWrite     true
   ```
   {/caption}

1. Проверьте расположение снимков резервных копий:

   ```console
   $ velero snapshot-location get
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}

   ```console
   NAME      PROVIDER
   default   openstack
   ```
   {/caption}

## {heading(Удаление)[id=k8s_velero_deleting]}

Удалите Velero:

   ```console
   $ velero uninstall
   ```


