# {heading(Управление подами)[id=k8s_manage_pods]}

Под (pod) — группа из одного или нескольких контейнеров приложений, включающая общие используемые хранилище (тома), IP-адрес и информацию по их запуску.

Подробная информация о подах приведена в [официальной документации](https://kubernetes.io/docs/concepts/workloads/pods/) Kubernetes.

Каждый под представляет собой одиночный инстанс (экземпляр) запущенного приложения. Запускайте несколько подов на каждый инстанс приложения, если выполняете горизонтальное масштабирование (подробнее — в разделе {linkto(../k8s_manage_scaling_horizontal#k8s_manage_scaling_horizontal)[text=%text]}).

Доступны операции с подами:

* {linkto(#k8s_manage_pods_create)[text=%text]}.
* {linkto(#k8s_manage_pods_connect)[text=%text]}.
* {linkto(#k8s_manage_pods_checking)[text=%text]}.

## {heading(Создание пода)[id=k8s_manage_pods_create]}

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Создайте файл `pod.yaml` и откройте его в режиме редактирования:
   
   ```console
   $ vi pod.yaml
   ```

1. Наполните файл манифестом пода и сохраните изменения.

   {caption(Пример манифеста для пода с веб-сервером NGINX)[align=left;position=above]}
   ```yaml
   apiVersion: v1
   kind: Pod
   metadata:
     name: nginx-pod
   spec:
     containers:
     - image: nginx:1.12
       name: nginx
       ports:
       - containerPort: 80
   ```
   {/caption}

1. Внесите изменения в конфигурацию кластера из файла `pod.yaml`:
   
   ```console
   $ kubectl apply -f pod.yaml
   ```

   {caption(Вывод после успешного создания пода)[align=left;position=above]}
   ```console
   $ pod/nginx-pod created
   ```
   {/caption}

1. Выведите информацию о поде для дальнейшего использования:
   
   ```console
   $ kubectl get pod -o wide
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME        READY   STATUS    RESTARTS   AGE   IP             NODE                                      NOMINATED NODE   READINESS GATES
   nginx-pod   1/1     Running   0          29s   100.127.71.0   kubernetes-cluster-7779-default-group-0   <none>           <none>
   ```
   {/caption}

## {heading(Подключение к поду)[id=k8s_manage_pods_connect]}

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Получите значения из столбцов `NAMESPACE` и `NAME` для целевого пода, выполнив команду:
   
   ```console
   $ kubectl get po -A
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAMESPACE   NAME        READY   STATUS    RESTARTS  AGE
   default     nginx-pod   1/1     Running   0         5m4s
   ```
   {/caption}

1. Подключитесь к поду с помощью команды:
   
   ```console
   $ kubectl -n <NAMESPACE> exec -it <NAME> -- /bin/bash
   ```

### {heading(Проверка работоспособности пода)[id=k8s_manage_pods_checking]}

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Создайте под конфигурации, пример которого приведен в разделе {linkto(#k8s_manage_pods_create)[text=%text]}. Если под уже создан, пропустите этот шаг.
1. Получите значения из столбца `IP` для созданного пода:
   
   ```console
   $ kubectl get pod nginx-pod
   ```

1. Создайте под следующей конфигурации (подробнее — в разделе {linkto(#k8s_manage_pods_create)[text=%text]}):
   
   ```yaml
   apiVersion: v1
   kind: Pod
   metadata:
     name: centos-pod
   spec:
     containers:
     - image: nginx:1.12
       name: nginx
       ports:
       - containerPort: 80
   ```

1. Подключитесь к поду (подробнее — в разделе {linkto(#k8s_manage_pods_connect)[text=%text]}).
1. Установите приложение curl:
   
   ```console
   $ apt update
   $ apt install curl
   ```

1. Выполните cURL-запрос по IP-адресу пода `nginx-pod` (создан на шаге 2):
   
   ```console
   $ curl 100.127.71.0
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```html
   <!DOCTYPE html>
   <html>
   <head>
   <title>Welcome to nginx!</title>
   <style>
       body {
           width: 35em;
           margin: 0 auto;
           font-family: Tahoma, Verdana, Arial, sans-serif;
       }
   </style>
   </head>
   <body>
   <h1>Welcome to nginx!</h1>
   <p>If you see this page, the nginx web server is successfully installed and
   working. Further configuration is required.</p>

   <p>For online documentation and support please refer to
   <a href="http://nginx.org/">nginx.org</a>.<br/>
   Commercial support is available at
   <a href="http://nginx.com/">nginx.com</a>.</p>

   <p><em>Thank you for using nginx.</em></p>
   </body>
   </html>
   ```
   {/caption}

## {heading(Удаление пода)[id=k8s_manage_pods_delete]}

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Получите значения из столбца `NAME` для целевого пода:
   
   ```console
   $ kubectl get po -A
   ```

1. Удалите под:
   
   ```console
   $ kubectl delete pod <POD_NAME>
   ```

