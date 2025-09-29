# {heading(Подключение к Kubernetes Dashboard)[id=k8s_dashboard]}

Kubernetes Dashboard — универсальный веб-интерфейс для кластеров Kubernetes. С его помощью пользователь управляет кластером и работающими в нем приложениями.

<!--- //не настроена корректная сетевая связность из-за devpoint #todo проверить инструкцию, когда будет настроен стенд -->

## {heading(Подключение к кластеру версии Kubernetes 1.23 и выше)[id=k8s_dashboard_connect_cluster_1_23]}

1. Подключитесь к кластеру (подробнее — в разделе {linkto(../k8s_connect_cluster#k8s_connect_cluster)[text=%text]})
1. В Портале самообслуживания нажмите на имя пользователя в шапке страницы и выберите пункт **Настройки проекта**.
1. Перейдите на вкладку **Доступ по API** и скопируйте значение **Токен для доступа к API**.
1. На хосте в отдельной сессии терминала выполните одну из команд в зависимости от настроек двухфакторной аутентификации:
   
   {caption(Включена двухфакторная аутентификация)[align=left;position=above]}

   ```console
   $ kauthproxy -n kubernetes-dashboard https://kubernetes-dashboard.svc --token $<TOKEN>
   ```
   {/caption}

   Здесь `<TOKEN>` — значение **Токен для доступа к API**.

   {caption(Отключена двухфакторная аутентификация)[align=left;position=above]}

   ```console
   $ kauthproxy -n kubernetes-dashboard https://kubernetes-dashboard.svc
   ```
   {/caption}

   {note:info}
   При отключенной двухфакторной аутентификации использование токена в команде опционально.
   {/note}

1. Введите пароль от учетной записи пользователя Портала самообслуживания, если он не указан в файле конфигурации `kubeconfig`.

Откроется браузер, и вы будете направлены в веб-интерфейс Kubernetes Dashboard.

## {heading(Подключение к кластеру версии Kubernetes 1.22 и ниже)[id=k8s_dashboard_connect_cluster_1_22]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Контейнеры** → **Кластеры Kubernetes**.
1. Нажмите на значок **•••** справа от названия кластера и выберите пункт **Получить Secret для входа в Kubernetes dashboard**.
1. В окне **Secret для доступа в Kubernetes Dashboard** нажмите кнопку **Скопировать**.
1. На хосте в отдельной сессии терминала выполните команду:
   
   ```console
   $ kauthproxy -n kube-system https://kubernetes-dashboard.svc
   ```

   Откроется браузер, и вы будете направлены на страницу авторизации Kubernetes Dashboard.

1. В окне **Kubernetes Dashboard** ({linkto(#pic_k8s_dashboard_sign_in)[text=рисунок %number]}):

   1. Выберите пункт **Token**.
   1. В поле **Enter token** вставьте скопированный ключ доступа.
   1. Нажмите кнопку **SIGN IN**.

      Откроется окно Kubernetes Dashboard с правами суперадминистратора.

{caption(Рисунок {counter(pic)[id=numb_pic_k8s_dashboard_sign_in]} — Окно Kubernetes Dashboard)[align=center;position=under;id=pic_k8s_dashboard_sign_in;number={const(numb_pic_k8s_dashboard_sign_in)} ]}
![Окно Kubernetes Dashboard](./assets/k8s_dashboard_sign_in.png)
{/caption}