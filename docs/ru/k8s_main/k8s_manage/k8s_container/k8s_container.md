# {heading(Типовые операции с контейнерами)[id=typical_container_operations]}

## {heading(Работа с конфигурациями)[id=work_with_configurations]}

Конфигурация позволяет понять, с каким Kubernetes-кластером взаимодействует `kubectl`. Подробная информация о структуре конфигурационного файла приведена в [официальной документации Kubernetes](https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters).

### {heading(Получение объединенных настроек Kubeconfig)[id=combined_kubeconfig_settings]}

```console
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config
```

### {heading(Использование нескольких файлов Kubeconfig одновременно)[id=multiple_kubeconfig_files]}

```console
$ KUBECONFIG=~/.kube/kubconfig1:~/.kube/kubconfig2
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config view
```

### {heading(Получение значения параметра из конфигурации)[id=parameter_value_from_config]}

<info>

Чтобы получить значение параметра из конфигурации, например пароль для пользователя, используйте ключ `-о`.

</info>

```console
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config view -o jsonpath='{.users[?(@.name == "<ЛОГИН_ИНТЕРЕСУЮЩЕГО_ПОЛЬЗОВАТЕЛЯ>")].user.password}'
```

### {heading(Получение списка объектов выполнения утилиты kubectl)[id=kubectl_objects_list]}

```console
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config get-contexts
```

### {heading(Получение текущего объекта выполнения)[id=get_current_context]}

```console
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config current-context
```

### {heading(Установка другого кластера в качестве контекста выполнения утилиты kubectl по умолчанию)[id=another_cluster_context]}

```console
$ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml config use-context <НАЗВАНИЕ_КЛАСТЕРА>
```

## {heading(Просмотр журналов контейнеров)[id=viewing_container_logs]}

1. Получите список текущих контейнеров:

   ```console
   $ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml get po -n <НАЗВАНИЕ_ПРОСТРАНСТВА_ИМЕН>
   ```
   
1. Получите список журналов конкретного контейнера:

   ```console
   $ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml -n <НАЗВАНИЕ_ПРОСТРАНСТВА_ИМЕН> logs <ИМЯ_КОНТЕЙНЕРА>
   ```

   Системные контейнеры расположены в пространстве имен `kube-system`. Наиболее востребованные контейнеры:

   * `cluster-autoscaler-`* — журнал событий масштабирования контейнеров.

      {caption(Пример просмотра журнала cluster-autoscaler-*)[align=left;position=above]}
       ```console
       $ kubectl --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml -n kube-system logs cluster-autoscaler-7f754489f8-qxsqf
       ...
       I1230 08:33:58.952822       1 filter_out_schedulable.go:90] No schedulable pods
       I1230 08:33:58.952850       1 static_autoscaler.go:334] No unschedulable pods
       I1230 08:33:58.952877       1 static_autoscaler.go:381] Calculating unneeded nodes
       ....84c14039e967,Unschedulable:false,Taints:[]Taint{Taint{Key:CriticalAddonsOnly,Value:True,Effect:NoSchedule,TimeAdded:<nil>,},Taint{Key:dedicated,Value:master,Effect:NoSchedule,TimeAdded:<nil>,},},ConfigSource:nil,PodCIDRs:[],}
       ...
       ```
      {/caption}

   * `openstack-cloud-controller-`* — журнал взаимодействия всех компонентов {var(sys2)} виртуализации. Примеры: с Cinder для создания дисков, с Nova для создания ВМ, Octavia для балансировщиков и так далее.

      {caption(Пример просмотра журнала openstack-cloud-controller-*)[align=left;position=above]}
      ```console
      $ kubectl  --insecure-skip-tls-verify=true --kubeconfig rk12_kubeconfig.yaml -n kube-system logs openstack-cloud-controller-manager-nnrlx
      ...
      Ensuring load balancer for service ingress-nginx/nginx-ingress-controller
      E1222 08:23:53.451038       1 service_controller.go:255] error processing service ingress-nginx/nginx-ingress-controller (will retry): failed to ensure load balancer: there are no available nodes for LoadBalancer service ingress-nginx/nginx-ingress-controller
      I1222 08:23:53.451162       1 event.go:255] Event(v1.ObjectReference{Kind:"Service", Namespace:"ingress-nginx", Name:"nginx-ingress-controller", UID:"68bb8ac5-b7f4-4404-94b2-943e7e55ddc9", APIVersion:"v1", ResourceVersion:"953", FieldPath:""}): type: 'Normal' reason: 'EnsuringLoadBalancer' Ensuring load balancer
      ...
      ```
      {/caption}