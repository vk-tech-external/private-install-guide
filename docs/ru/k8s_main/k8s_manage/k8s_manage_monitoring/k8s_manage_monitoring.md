# {heading(Мониторинг)[id=k8s_manage_monitoring]}

Кластер Kubernetes содержит встроенные средства мониторинга на базе Heapster, Time Series базы данных InfluxDB.

Чтобы просмотреть метрики загрузки CPU и памяти:

1. Войдите в Kubernetes Dashboard (подробнее — в разделе {linkto(../../k8s_cluster/k8s_dashboard#k8s_dashboard)[text=%text]}).
1. Перейдите в раздел **Workloads** ({linkto(#pic_k8s_manage_monitoring_dashboard)[text=рисунок %number]}).

   В результате Kubernetes Dashboard отображает данные мониторинга узлов каждого индивидуального пода.

{caption(Рисунок {counter(pic)[id=numb_pic_k8s_manage_monitoring_dashboard]} — Раздел **Workloads** мониторинга)[align=center;position=under;id=pic_k8s_manage_monitoring_dashboard;number={const(numb_pic_k8s_manage_monitoring_dashboard)}]}
![Раздел **Workloads** мониторинга](assets/k8s_manage_monitoring_dashboard.png){params[width=50%;printWidth=65%]}
{/caption}

## {heading(Prometheus)[id=k8s_manage_monitoring_prometheus]}

Prometheus — центральный сервер, предназначенный для сбора и хранения данных. Сервер Prometheus с заданной периодичностью считывает метрики и помещает полученные данные в Time Series DB. Prometheus работает по модели Pull, то есть он сам опрашивает endpoints с целью получения данных.

Чтобы подключиться к Prometheus:

1. Добавьте аддон `kube-prometheus-stack` в кластер (подробнее — в разделе {linkto(../k8s_manage_addon#k8s_manage_addon)[text=%text]}).
1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Убедитесь в наличии подов сервиса мониторинга, выполнив команду:

   ```console
   $ kubectl get pods --namespace=prometheus-monitoring
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   NAME                                                        READY   STATUS    RESTARTS   AGE
   alertmanager-prometheus-alertmanager-0                      2/2     Running   0          23h
   kube-prometheus-stack-grafana-6788665c86-9hcpv              3/3     Running   0          23h
   kube-prometheus-stack-kube-state-metrics-6d89cd9c95-g67fq   1/1     Running   0          23h
   kube-prometheus-stack-prometheus-node-exporter-6z77q        1/1     Running   0          23h
   kube-prometheus-stack-prometheus-node-exporter-h8ks6        1/1     Running   0          23h
   prometheus-operator-5588c89965-hrs9n                        1/1     Running   0          23h
   prometheus-prometheus-prometheus-0                          2/2     Running   0          23h
   ```
   {/caption}

1. Выполните перенаправление трафика с помощью команды:

   ```console
   $ kubectl -n prometheus-monitoring port-forward prometheus-prometheus-prometheus-0 8080:9090
   ```

## {heading(Prometheus + Grafana)[id=k8s_monitoring_prometheus_grafana]}

Расширенный мониторинг инфраструктуры Kubernetes и всех пользовательских приложений можно настроить с помощью Grafana. Каждый под, который входит в кластер Kubernetes, будет автоматически зарегистрирован в Grafana. С помощью Grafana можно настроить оповещения о недоступности ресурсов.

<!--- // не открывает интерфейс после перенаправления трафика, возможно, из-за танца с бубном с devpoint (заняты порты) -->

<!--- // #todo проверить работу Grafana при корректной сетевой связности -->

Чтобы подключиться к Grafana:

1. Добавьте аддон `kube-prometheus-stack` в кластер (подробнее — в разделе {linkto(../k8s_manage_addon#k8s_manage_addon)[text=%text]}).
1. Подключитесь к кластеру (подробнее — в разделе {linkto(../../k8s_cluster/k8s_connect_cluster#k8s_connect_cluster)[text=%text]}).
1. Убедитесь в наличии подов сервиса мониторинга, выполнив команду:

   ```console
   $ kubectl get pods --namespace=prometheus-monitoring
   ```
   
1. Выполните перенаправление трафика с помощью команды:
   
   ```console
   $ kubectl -n prometheus-monitoring port-forward kube-prometheus-stack-grafana-<ID> 8001:80
   ```

1. В браузере перейдите по адресу веб-интерфейса Grafana **http://127.0.0.1:8001** ({linkto(#pic_k8s_manage_monitoring_login)[text=рисунок %number]}). Для первого входа используйте реквизиты:

   * Логин: **admin**.
   * Пароль: **admin**.

   <warn>

   Если при установке аддона для сервиса Grafana был назначен временный пароль, используйте его для входа.

   </warn>

{caption(Рисунок {counter(pic)[id=numb_pic_k8s_manage_monitoring_login]} — Интерфейс Grafana)[align=center;position=under;id=pic_k8s_manage_monitoring_login;number={const(numb_pic_k8s_manage_monitoring_login)}]}
![Интерфейс Grafana](assets/k8s_manage_monitoring_login.png){params[width=75%]}
{/caption}

<warn>

После первого входа рекомендуется сменить пароль пользователя в Grafana.

</warn>

<!--- //=== Создание тестовой нагрузки -->

<!--- //#todo при необходимости заполнить раздел, можно использовать материалы из статьи -->

<!--- // https://mcs.mail.ru/docs/additionals/cases/cases-monitoring/case-node-exporter#sozdanie-testovoy-nagruzki -->