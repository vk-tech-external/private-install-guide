# {heading(Подключение к кластеру через kubectl)[id=k8s_connect_cluster]}

<!--- #todo на раздел есть ссылка в ПМИ Private Cloud. -->

`kubectl` — это инструмент командной строки для управления кластерами Kubernetes. `kubectl` используется для развертывания приложений, проверки ресурсов кластера и просмотра логов. Полный список операций kubectl приведен в [официальной документации](https://kubernetes.io/docs/reference/kubectl/overview/).

Способ подключения к кластеру зависит от его IP-адреса:

* Если кластеру назначен внешний IP-адрес, можно подключиться к нему с любого хоста, имеющего доступ в интернет.
* Если кластеру назначен только внутренний IP-адрес, можно подключиться к нему только с хоста {var(sys2)} — виртуальной машины, которая находится в той же подсети, что и кластер.

Чтобы выполнить подключение к кластеру через `kubectl`:

1. {linkto(#k8s_connect_cluster_install_kubectl)[text=%text]}.
1. {linkto(#k8s_connect_cluster_install_keystoneauth)[text=%text]}.
1. {linkto(#k8s_connect_cluster_download_konfig)[text=%text]}.

## {heading(Шаг 1. Установите kubectl)[id=k8s_connect_cluster_install_kubectl]}

На хосте, с которого планируется подключаться к кластеру, установите `kubectl`, если утилита еще не установлена.

<warn>

Убедитесь, что минорная версия `kubectl` отличается не более чем на единицу от минорной версии кластера, к которому вы подключаетесь. Пример: `kubectl` версии 1.23 корректно работает с кластерами версий 1.22, 1.23 и 1.24.

</warn>

### {heading(Linux)[id=k8s_connect_cluster_install_kubectl_linux]}

{caption(Ubuntu, Debian и HypriotOS)[align=left;position=above]}
```console
# sudo apt-get update && sudo apt-get install -y apt-transport-https
$ curl -s https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key add -
$ echo "deb https://apt.kubernetes.io/ kubernetes-xenial main" | sudo tee -a /etc/apt/sources.list.d/kubernetes.list
$ sudo apt-get update
$ sudo apt-get install -y kubectl
```
{/caption}

{caption(CentOS, Red Hat Enterprise Linux и Fedora)[align=left;position=above]}
```console
$ yum install -y kubectl
```
{/caption}

### {heading(macOS)[id=k8s_connect_cluster_install_kubectl_macos]}

```console
$ brew install kubernetes-cli
```

## {heading(Шаг 2. Установите keystone-auth)[id=k8s_connect_cluster_install_keystoneauth]}

<warn>

Установка утилиты `keystone-auth` необходима, только если для {var(sys2)} отключена двухфакторная аутентификация.

</warn>

Чтобы подключиться к кластеру Kubernetes версии 1.23 и выше с использованием Single Sign-On (SSO):

1. Скачайте архив из дистрибутива, расположенный по адресу `<DEPLOY_NEXUS_IP>:<PORT>/repository/share/kubernetes/client-keystone-auth.zip`.
1. Распакуйте архив. Выберите тип операционной системы — `$GOOS` и используемую архитектуру — `$GOARCH`.
1. Установите `keystone-auth`:
   
   ```console
   $ chmod -R +x client-keystone-auth/$GOOS/$GOARCH
   mv client-keystone-auth/$GOOS/$GOARCH/* /usr/bin/
   ```

1. Определите, от имени какого пользователя будет выполняться подключение к кластеру:

   * Обратитесь к администратору {var(sys2)}, чтобы добавить пользователю роль `mcs_k8s_admin`.
   * В Портале самообслуживания получите токен для доступа к API для пользователя (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_rest_api_get_token)[text=%text]}).

## {heading(Шаг 3. Подготовьте файл kubeconfig)[id=k8s_connect_cluster_download_konfig]}

1. Конфигурационный файл автоматически сохраняется на устройство при создании кластера. Если этого не произошло, выполните следующие шаги:

   1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
   1. Перейдите в раздел **Контейнеры** → **Кластеры Kubernetes**.
   1. Нажмите на значок **•••** справа от названия кластера и выберите пункт **Получить Kubeconfig для доступа к кластеру**. Будет загружен файл с расширением `.yaml`.
   
      <warn>
   
      Далее предполагается, что загруженный файл имеет имя `kubernetes-cluster-1234_kubeconfig.yaml` и находится в директории `C:\Users\user\.kube` (для Windows) или `/home/user/.kube` (для Linux и macOS). Скорректируйте приведенные ниже команды при необходимости.
   
      </warn>
   
1. Ограничьте права доступа к файлу `kubeconfig`:

   {caption(Linux)[align=left;position=above]}
   ```console
   $ sudo chmod 0600 /home/user/.kube/kubernetes-cluster-1234_kubeconfig.yaml
   ```
   {/caption}

   {caption(Windows)[align=left;position=above]}
   ```console
   > icacls.exe 'C:\Users\user\.kube\kubernetes-cluster-1234_kubeconfig.yaml' `
   /c /t `
   /Inheritance:d `
   /Remove:g BUILTIN\Administrators Everyone Users `
   /Grant:r ${env:UserName}:RW
   ```
   {/caption}

1. Добавьте токен доступа в файл `kubeconfig`:

   1. Нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
   1. Перейдите на вкладку **Доступ по API** и скопируйте значение **Токен для доступа к API**.
   1. Откройте файл `kubeconfig` и в раздел `users` добавьте токен.
   
      {caption(Пример файла Kubeconfig)[align=left;position=above]}
      ```console
      apiVersion: v1
      clusters:
      - cluster:
          certificate-authority-data: LS0tLS1CRUdJTiBDR.......0tLS0K
          server: https://10.31.1.9:6443
        name: kubernetes-cluster-5109
      contexts:
      - context:
          cluster: kubernetes-cluster-1234
          user: kubernetes-cluster-1234
        name: default/kubernetes-cluster-1234
      current-context: default/kubernetes-cluster-1234
      kind: Config
      preferences: {}
      users:
      - name: kubernetes-cluster-1234
        user:
          token: {{ <TOKEN> }}

      ```
      {/caption}

      Здесь `<TOKEN>` — токен для доступа к API.

1. Экспортируйте файл `kubeconfig`:

   {caption(Linux)[align=left;position=above]}
   ```console
   $ export KUBECONFIG=<ПУТЬ_К_ФАЙЛУ_КОНФИГУРАЦИИ_KUBECONFIG_YAML>
   ```
   {/caption}
   
   {caption(Windows)[align=left;position=above]}
   ```console
   > env:KUBECONFIG = 'C:\Users\user\.kube\kubernetes-cluster-1234_kubeconfig.yaml'
   ```
   {/caption}

1. Проверьте подключение к кластеру:

   ```console
   $ kubectl cluster-info
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   Kubernetes control plane is running at https://192.168.24.118:6443
   Heapster is running at https://192.168.24.118:6443/api/v1/namespaces/kube-system/services/heapster/proxy
   CoreDNS is running at https://192.168.24.118:6443/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy
   ```
   {/caption}
