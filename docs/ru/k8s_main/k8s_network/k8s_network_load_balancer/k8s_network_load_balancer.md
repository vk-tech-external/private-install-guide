# {heading(Балансировщики нагрузки)[id=k8s_network_load_balancer]}

В настройке балансировки для Kubernetes помогает сервис Cloud Provider {var(sys2)}. Создайте манифест и укажите в нем тип манифеста Service и тип сервиса LoadBalancer.

## {heading(Создание балансировщика нагрузки с внутренним IP-адресом)[id=k8s_load_balancer_create_external_ip]}

Чтобы создать сервис, доступный с помощью LoadBalancer, с внутренним IP-адресом:

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Создайте манифест `service-lb-internal-ip.yaml` с параметром `service.beta.kubernetes.io/openstack-internal-load-balancer: "true"`:
   
   ```console
   $ vi service-lb-internal-ip.yaml
   ```
   
   {caption(Пример содержимого манифеста)[align=left;position=above]}
   ```yaml
   apiVersion: v1
   kind: Service
   metadata:
     name: service-lb-internal-ip
     labels:
       k8s-app: nginx-backend-internal-ip
     annotations:
       service.beta.kubernetes.io/openstack-internal-load-balancer: "true"
   spec:
     type: LoadBalancer
     externalTrafficPolicy: Cluster
     selector:
       k8s-app: nginx-backend-internal-ip
     ports:
     - port: 80
       name: http
       targetPort: 80
   ---
   apiVersion: apps/v1
   kind: Deployment
   metadata:
     name: nginx-backend-internal-ip
   spec:
     replicas: 2
     selector:
       matchLabels:
         app: nginx-webservice-internal-ip
     minReadySeconds: 5
     strategy:
       type: RollingUpdate
       rollingUpdate:
         maxUnavailable: 1
         maxSurge: 1
     template:
       metadata:
         labels:
           app: nginx-webservice-internal-ip
       spec:
         containers:
         - name: nginx
           image: library/nginx:1.15-alpine
           ports:
           - containerPort: 80
   ```
   {/caption}

1. Создайте ресурсы на основе манифеста:
   
   ```console
   $ kubectl create -f service-lb-internal-ip.yaml
   ```
   
1. Чтобы получить внутренний IP-адрес, выведите в консоль информацию о сервисах кластера:
   
   ```console
   $ kubectl get service
   ```
   
   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME    TYPE           CLUSTER-IP       EXTERNAL-IP      POR(S)        AGE
   nginx-lb-internal-ip   LoadBalancer     10.254.210.149   10.0.1.5	     80:30780/TCP   8m16s
   ```
   {/caption}
   
## {heading(Создание балансировщика нагрузки со статичным IP-адресом)[id=k8s_load_balancer_create_static_ip]}

Чтобы создать сервис, доступный с помощью LoadBalancer, с зарезервированным публичным IP-адресом:

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Создайте манифест `service-lb-static-ip.yaml` с параметром `loadBalancerIP: <IP_ADDRESS>`:
   
   ```console
   $ vi service-lb-static-ip.yaml
   ```
   
   {caption(Пример содержимого манифеста)[align=left;position=above]}
   ```yaml
   apiVersion: v1
   kind: Service
   metadata:
     name: nginx-lb-static-ip
     labels:
       k8s-app: nginx-backend-static-ip
   spec:
     type: LoadBalancer
     externalTrafficPolicy: Cluster
     loadBalancerIP: 95.163.250.115
     selector:
       k8s-app: nginx-backend-static-ip
     ports:
     - port: 80
       name: http
       targetPort: 80
   ---
   apiVersion: apps/v1
   kind: Deployment
   metadata:
     name: nginx-backend-static-ip
   spec:
     replicas: 2
     selector:
       matchLabels:
         app: nginx-webservice-static-ip
     minReadySeconds: 5
     strategy:
       type: RollingUpdate
       rollingUpdate:
         maxUnavailable: 1
         maxSurge: 1
     template:
       metadata:
         labels:
           app: nginx-webservice-static-ip
       spec:
         containers:
         - name: nginx
           image: library/nginx:1.15-alpine
           ports:
           - containerPort: 80
   ```
   {/caption}
   
1. Создайте ресурсы на основе манифеста:
   
   ```console
   $ kubectl create -f service-lb-static-ip.yaml
   ```
   
1. Чтобы проверить конфигурацию балансировщика нагрузки, выведите в консоль информацию о сервисах кластера:
   
   ```console
   $ kubectl get service
   ```
   
   {caption(Пример ожидаемого результата получения сервисов)[align=left;position=above]}
   ```console
   NAME                 TYPE           CLUSTER-IP       EXTERNAL-IP    PORT(S)        AGE
   nginx-lb-static-ip   LoadBalancer   10.254.75.101    95.163.250.115 80:32300/TCP   20h
   ```
   {/caption}
   
## {heading(Балансировщик с использованием сессий)[id=k8s_load_balancer_sessions]}

Чтобы создать сервис, доступный с помощью LoadBalancer, который перенаправляет трафик на целевые поды с учетом предыдущих запросов одного и того же клиента:

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Создайте манифест `service-sticky-lb.yaml` с параметром `sessionAffinity: ClientIP`:
   
   ```console
   $ vi service-sticky-lb.yaml
   ```
   
   {caption(Пример содержимого манифеста)[align=left;position=above]}
   ```yaml
   apiVersion: v1
   kind: Service
   metadata:
     name: nginx-sticky-lb
     labels:
       k8s-app: nginx-backend-sticky-lb
     annotations:
       service.beta.kubernetes.io/openstack-internal-load-balancer: "false"
   spec:
     type: LoadBalancer
     sessionAffinity: ClientIP
     externalTrafficPolicy: Cluster
     selector:
       k8s-app: nginx-backend-sticky-lb
     ports:
     - port: 80
       name: http
       targetPort: 80
   ---
   apiVersion: apps/v1
   kind: Deployment
   metadata:
     name: nginx-backend-sticky-lb
   spec:
     replicas: 2
     selector:
       matchLabels:
         app: nginx-webservice-sticky-lb
     minReadySeconds: 5
     strategy:
       type: RollingUpdate
       rollingUpdate:
         maxUnavailable: 1
         maxSurge: 1
     template:
       metadata:
         labels:
           app: nginx-webservice-sticky-lb
       spec:
         containers:
         - name: nginx
           image: library/nginx:1.15-alpine
           ports:
           - containerPort: 80
   ```
   {/caption}

1. Создайте ресурсы на основе манифеста:
   
   ```console
   $ kubectl create -f service-sticky-lb.yaml
   ```
   
1. Чтобы получить внутренний IP-адрес, выведите в консоль информацию о сервисах кластера:
   
   ```console
   $ kubectl get service
   ```

   {caption(Пример ожидаемого результата получения сервисов)[align=left;position=above]}
   ```console
   NAME                 TYPE           CLUSTER-IP       EXTERNAL-IP    PORT(S)        AGE
   nginx-sticky-lb      LoadBalancer   10.254.174.147   185.86.145.2   80:30041/TCP   20h
   ```
   {/caption} 

## {heading(Ограничение доступа к балансировщику нагрузки по IP-адресу)[id=k8s_load_balancer_limiting_access]}

Чтобы ограничить IP-адреса клиентов, которые могут получить доступ к балансировщику нагрузки, добавьте в манифест параметр:

```yaml
spec:
  loadBalancerSourceRanges: "<IP_ADDRESS_IN_CIDR_NOTATION>"
```