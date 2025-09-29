# {heading(Резервное копирование с помощью Velero)[id=k8s_manage_backup_create]}

С помощью Velero можно создавать резервные копии данных кластера.

## {heading(Подготовительные шаги)[id=k8s_manage_backup_velero_preparatory_steps]}

1. Выполните подготовительные операции для работы с Порталом самообслуживания и OpenStack CLI (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites)[text=%text]}).
1. Убедитесь, что тип кластера Kubernetes не ниже Standard-6-6 (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_cluster_type#k8s_cluster_types)[text=%text]}).
1. Убедитесь, что к кластеру можно подключиться с помощью `kubectl` (подробнее — в разделе {linkto(../../../../k8s_main/k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Убедитесь, что Velero установлен и настроен (подробнее — в разделе {linkto(../../../../k8s_main/k8s_manage/k8s_manage_backup/k8s_manage_backup_velero#k8s_manage_backup_velero)[text=%text]}).

## {heading(Шаг 1. Создайте приложение)[id=k8s_manage_backup_velero_create_1]}

Для создания резервной копии кластера, разверните приложение в кластере. В примере — приложение coffee с подключенным постоянным томом (persistent volume):

1. Создайте манифест:

   {caption(coffee.yaml)[align=left;position=above]}
   ```yaml
   apiVersion: v1
   kind: Namespace
   metadata:
      name: example-app
   
   ---
   apiVersion: v1
   kind: PersistentVolumeClaim
   metadata:
      name: coffee-pvc
      namespace: example-app
   spec:
      accessModes:
         - ReadWriteOnce
      resources:
         requests:
            storage: 1Gi
      storageClassName: "csi-ceph-hdd-gz1"
   
   ---
   apiVersion: apps/v1
   kind: Deployment
   metadata:
      name: coffee
      namespace: example-app
   spec:
      replicas: 1
      selector:
         matchLabels:
            app: coffee
      template:
         metadata:
            labels:
               app: coffee
         spec:
            volumes:
               - name: coffee-volume
                 persistentVolumeClaim:
                    claimName: coffee-pvc
            initContainers:
               - name: write-html-for-nginx
                 image: busybox
                 volumeMounts:
                    - name: coffee-volume
                      mountPath: /usr/share/nginx/html
                 command: ["/bin/sh", "-c"]
                 args:
                         [
                            'echo "The coffee pod says Hello World to everyone! This file is located on the dynamically claimed Cinder ReadWriteOnce persistent volume." > /usr/share/nginx/html/index.html',
                         ]
            containers:
               - name: coffee
                 image: nginxdemos/nginx-hello
                 volumeMounts:
                    - name: coffee-volume
                      mountPath: /usr/share/nginx/html
                 ports:
                    - containerPort: 8080
   
   ---
   apiVersion: v1
   kind: Service
   metadata:
      name: coffee-svc
      namespace: example-app
   spec:
      type: LoadBalancer
      ports:
         - port: 80
           targetPort: 8080
           protocol: TCP
           name: http
      selector:
         app: coffee
   ```
   {/caption}

1. Запустите приложение. Будут развернуты все указанные в файле `coffee.yaml` ресурсы Kubernetes:

   ```console
   $ kubectl apply -f coffee.yaml
   ```
   Все необходимые для работы приложения ресурсы Kubernetes будут помещены в отдельное пространство имен (namespace) `example-app`.

1. Убедитесь, что создан диск для постоянного тома:

    1. Найдите созданный для приложения постоянный том:

       ```console
       $ kubectl get pv -n example-app
       ```
       В выводе команды найдите идентификатор постоянного тома, для которого в столбце `CLAIM` указано значение `example-app/coffee-pvc`:

       {caption(Пример вывода команды)[align=left;position=above]}
       ```console
       NAME                                ...   STATUS   CLAIM                    ...
       ...                                 ...   ...      ...                      ...
       <ИДЕНТИФИКАТОР_ПОСТОЯННОГО_ТОМА>    ...   Bound    example-app/coffee-pvc   ...
       ```
       {/caption}

    1. Получите идентификатор диска для созданного постоянного тома:

       ```console
       $ kubectl describe pv <ИДЕНТИФИКАТОР_ПОСТОЯННОГО_ТОМА> -n example-app
       ```
       В выводе команды будет содержаться идентификатор диска в параметре `VolumeHandle`:

       ```console
       ...
       Source:
          Type:              CSI (a Container Storage Interface (CSI) volume source)
          Driver:            cinder.csi.openstack.org
          FSType:            ...
          VolumeHandle:      <ИДЕНТИФИКАТОР_ДИСКА>
       ...
       ```
    1. Получите подробную информацию о диске с таким идентификатором, используя OpenStack CLI:

       ```console
       $ openstack volume show <ИДЕНТИФИКАТОР_ДИСКА> --fit-width
       ```
1. Дождитесь назначения публичного IP-адреса балансировщику нагрузки.

   Периодически проверяйте статус балансировщика:

   ```console
   $ kubectl get svc -n example-app
   ```
1. Скопируйте IP-адрес балансировщика, указанный в столбце `EXTERNAL-IP` вывода команды.

1. Убедитесь, что NGINX отвечает на запросы:

   ```console
   $ curl <IP_АДРЕС>
   ```
   Здесь `IP_АДРЕС` — публичный IP-адрес балансировщика, скопированный ранее.

   {caption(Пример вывода команды)[align=left;position=above]}
   ```console
   The coffee pod says Hello World to everyone! This file is located on the dynamically claimed Cinder ReadWriteOnce persistent volume.
   ```
   {/caption}

## {heading(Шаг 2. Создайте резервную копию приложения)[id=k8s_manage_backup_velero_create_2]}

1. Создайте ручную резервную копию всего пространства имен `example-app`, в котором находятся ресурсы приложения:

   ```console
   $ velero backup create coffee-backup --include-namespaces example-app
   ```
1. Загрузите детальную информацию о резервной копии:

   ```console
   $ velero backup describe coffee-backup
   ```
   <warn>

   Время жизни резервной копии по умолчанию — 720 часов. По истечении этого времени резервная копия будет удалена.

   </warn>

1. Посмотрите логи операции резервного копирования (при необходимости):

   ```console
   $ velero backup logs coffee-backup
   ```
   
<info>

При необходимости настройте автоматическое создание резервных копий по расписанию. Подробнее — в справке Velero:

```console
$ velero help
```

</info>

## {heading(Шаг 3. Восстановите приложение из резервной копии)[id=k8s_manage_backup_velero_create_3]}

1. Имитируйте отказ приложения, удалив пространство имен `example-app`, в котором находятся ресурсы:

   ```console
   $ kubectl delete ns example-app
   ```

1. Восстановите данные кластера из резервной копии, созданной ранее:

   ```console
   $ velero restore create --from-backup coffee-backup
   ```

   Данные восстановятся в том же кластер, для которого было выполнено резервное копирование. Если нужно восстановить данные в новый кластер:

    1. Создайте кластер.
    1. Установите Velero в кластер.
    1. Выполните приведенную выше команду.

1. Дождитесь назначения публичного IP-адреса балансировщику нагрузки.

   Периодически проверяйте статус балансировщика:

   ```console
   $ kubectl get svc -n example-app
   ```

1. Скопируйте IP-адрес балансировщика, указанный в столбце `EXTERNAL-IP` вывода команды.

1. Убедитесь, что NGINX отвечает на запросы:

   ```console
   $ curl <IP_АДРЕС>
   ```
   Здесь `IP_АДРЕС` — публичный IP-адрес балансировщика, скопированный ранее.

   {caption(Пример вывода команды)[align=left;position=above]}
   ```console
   The coffee pod says Hello World to everyone! This file is located on the dynamically claimed Cinder ReadWriteOnce persistent volume.
   ```
   {/caption}

## {heading(Удалите неиспользуемые ресурсы)[id=k8s_manage_backup_velero_delete]}

1. Удалить неиспользуемые ресурсы:

   {caption(Linux/macOS)[align=left;position=above]}
   ```console
   $ kubectl delete ns example-app
   $ velero backup delete coffee-backup
   ```
   {/caption}

   {caption(Windows)[align=left;position=above]}
   ```console
   $ kubectl delete ns example-app; `
   $ velero backup delete coffee-backup
   ```
   {/caption}

1. Удалите Velero:

   ```console
   $ velero uninstall
   ```
1. Удалите неиспользуемые резервные копии из бакета, который использовал Velero.

   При необходимости также удалите сам бакет.

1. Удалите неиспользуемый кластер, чтобы сократить потребление вычислительных ресурсов:

    * Остановите кластер (подробнее — в разделе {linkto(../../../../k8s_main/k8s_manage/k8s_manage_state#k8s_manage_state)[text=%text]}).
    * Удалите кластер (подробнее — в разделе {linkto(../../../../k8s_main/k8s_manage/k8s_manage_delete#k8s_manage_delete_one)[text=%text]}).

