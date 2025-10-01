# {heading(Запуск инсталлятора)[id=installer_launching]}

## {heading(Предусловия)[id=installer_launching_preconditions]}

Перед запуском инсталлятора должны быть выполнены следующие условия:

1. С деплой-ноды все серверы доступны по DNS-адресам (подробнее — в разделе {linkto(../install_preparation#install_preparation_check)[text=%text]}).
1. С деплой-ноды настроен беспарольный SSH-доступ по всем серверам кластера (подробнее — в разделе {linkto(../install_preparation#superadmin_creating)[text=%text]}).
1. Корректно заполнены inventory и переменные для нового стенда (подробнее — в разделе {linkto(../parameters_preparation#parameters_preparation_inventory)[text=%text]}).

Проверьте иерархию файлов и каталогов в каталоге `~/inventory`:

```bash
$ sudo yum install tree -y
$ tree ~/inventory/ | less
```
{caption(Пример ответа)[align=left;position=above]}
```bash
/home/<USERNAME>/inventory/
├── ansible-openstack
│   ├── library
│   │   ├── ceph_mon.sh
│   │   ├── jinja_version.py
│   │   ├── mysql_query.py
│   │   ├── proxysql_galera_hostgroups.py
│   │   └── urltar.py
│   ├── playbooks
│   │   ├── 3.0
│   │   │   ├── helm-api-gateway-admin.yml
│   │   │   ├── helm-api-gateway-public.yml
|   |   |   └── ...
│   │   ├── backend-deploy.yml
│   │   ├── barbican-deploy.yml
│   │   ├── beats_private.yml
│   │   ├── breeze-deploy.yml
│   │   └── ...
│   ├── roles
│   │   ├── backend
│   │   │   └── ...
│   │   ├── barbican
│   │   │   └── ...
│   │   └── ...
│   ├── tools
│   │   ├── BOX.md
│   │   ├── box.sh
│   │   └── box.sh.d
│   │       └── include.func.sh
│   └── upgrade
│       └── ...
├── tools
│   └── box.sh.d
│       └── groups
│           ├── base
│           ├── ceph
│           ├── ci
│           ├── core
│           ├── iaas
│           ├── iam
│           ├── main
│           ├── paas
│           └── postdeploy
└── vkcloud
    ├── ansible.cfg
    ├── group_vars
    │   ├── vkcloud
    │   │   ├── addresses.yml
    │   │   ├── bgp.yml
    │   │   └── ...
    │   ├── vkcloud_audit
    │   │   └── vars.yml
    │   ├── vkcloud_az1_storage
    │   │   └── vars.yml
    │   ├── vkcloud_barbican
    │   │   ├── README.md
    │   │   └── vars.yml
    │   └── ...
    ├── hosts.yml
    ├── host_vars
    │   └── vkcloud_backends
    │       ├── billing-account-service.yml
    │       ├── bs-api-gateway-admin.yml
    │       └── ...
    ├── README.md
    └── vkcloud.yml
```
{/caption}
<!--- //== Запуск скрипта проверки инфраструктуры -->

<!--- //не заполнено -->

На деплой-ноде выполните следующие шаги:

1. Перейдите в каталог `inventory`:

   ```bash
   $ cd ~/inventory/vkcloud
   ```

   <info>

   По пути `../ansible-openstack/tools/` находится следующие файлы:

   * `BOX.md` — описание всех команд по запуску инсталлятора.
   * `box.sh.d` — библиотеки инсталлятора.
   * `box.sh` — инсталлятор {var(sys2)}.

   </info>

   <err>

   Скрипт `box.sh`, а также команды `ansible-playbook`, `ansible-vault` и `ansible` необходимо запускать из каталога, в котором размещён файл конфигурации `ansible.cfg`.

   </err>

1. Запустите команду с выводом информации по исполняемым плейбукам:

   ```bash
   $ ../ansible-openstack/tools/box.sh deploy \
      -b ../ansible-openstack \
      -i vkcloud.yml -n
   ```

   Команда выведет полный перечень запускаемых ролей Ansible и их порядок.

## {heading(Установка {var(sys2)})[id=installer_launching_install]}

<warn>

При необходимости вы можете установить {var(sys4)} вручную. Для этого необходимо последовательно установить все её компоненты. Это позволит провести более детальную диагностику и проверку результатов установки по каждому из компонентов (подробнее — в разделе {linkto(../appendix_manual_installer_launching#appendix_manual_installer_launching)[text=%text]}).

</warn>

Для автоматической установки запустите инсталлятор, который произведет полную установку {var(sys2)}.

Полная установка {var(sys2)} занимает около 8 ч. Время установки зависит от конфигурации {var(sys2)}. Чтобы предотвратить прерывание установки из-за обрыва SSH-сессии, запустите установку в сессии `screen`:

```bash
$ sudo yum install screen -y
$ screen
```

<info>

Чтобы выйти из `screen` без прерывания работы консольной команды, используйте комбинацию `Ctrl+D → A`. Чтобы вернуться в сессию выполните команду `screen -r`.

<!--- // todo добавить ссылку на официальную документацию -->

Остальные возможности `screen` читайте в официальной документации `man screen`.

</info>

<err>

Во время выполнения плейбука `pred-deploy` все сервера {var(sys2)} (кроме деплой-ноды), будут перезапущены. Учитывайте это, или отключите перезапуск, добавив в строку запуска `box.sh` команду `-e deny_restart_all=true`.

</err>

Запустите инсталлятор:

```bash
$ ../ansible-openstack/tools/box.sh deploy \
   -b ../ansible-openstack \
   -i vkcloud.yml
```

<info>

Результаты работы инсталлятора `box.sh` выводятся в файл `~/ansible/ansible-openstack.log`. Команды `ansible-playbook`, запущенные через `box.sh` сохраняются в файле `~/ansible/box_sh_history_log.csv`. В случае необходимости с их помощью можно восстановить данные о выполнении Ansible и об его запусках.

</info>

{ifdef(box)}
<info>

Будут запущены плейбуки по указанным группам: `base, ceph, main, iam, core, iaas, postdeploy, paas`. Список плейбуков, которые входят в каждую группу, можно посмотреть в файле `BOX.md` (подробнее — в приложении {linkto(../appendix_installer_script#appendix_installer_script)[text=%text]}).

</info>
{/ifdef}

{ifndef(box)}
<info>
Будут запущены плейбуки по указанным группам: `base, ceph, main, iam, core, iaas, postdeploy`. Список плейбуков, которые входят в каждую группу, можно посмотреть в файле `BOX.md` (подробнее — в приложении {linkto(../installer/appendix_installer_script#appendix_installer_script)[text=%text]}).

</info>
{/ifndef}

В случае возникновения проблем при развёртывании на определенном плейбуке выполните диагностику:

1. Запустите установку с начала. Чтобы исключить возможность плавающей ошибки, перезапустите последний плейбук (на примере плейбука `helm-gb-api-gateway.yml`):

   ```bash
   $ ../ansible-openstack/tools/box.sh deploy \
      -s iaas,postdeploy,paas \
      -b ../ansible-openstack \
      -i vkcloud.yml \
      --skip-to helm-gb-api-gateway.yml
   ``` 

   Установка будет продолжена.

   Если выполнение плейбука завершилось неуспешно, перейдите к следующему пункту.
1. Устраните проблему самостоятельно или при помощи группы технической поддержки, и перезапустите установку.

   {caption(Пример ошибки)[align=left;position=above]}
   ```bash
   TASK [helm-chart-installer : Post-Boostrap Magnum | Create variables for template] ***********
   Thursday 26 October 2023  14:22:46 +0300 (0:00:01.621)       0:01:22.445 ******
   fatal: [cpn002]: FAILED! => {}

   MSG:

   The task includes an option with an undefined variable. The error was: list object has no element 0

   The error appears to be in '/home/ansible/inventory/ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml': line 236, column 3, but may
   be elsewhere in the file depending on the exact syntax problem.

   The offending line appears to be:

   - name: "Post-Boostrap Magnum | Create variables for template"
   ```
   {/caption}
   Соберите данные об ошибке (на примере ошибки, приведённой выше):

   * Найдите TASK `Create variables for template`:

      ```bash
      $ grep -RA10 "Create variables for template" ../ansible-openstack/roles/ 2>/dev/null
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:- name: "Post-Boostrap Magnum | Create variables for template"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-  set_fact:
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-    user_network_id: "{{ find_user_network_id.json['networks'][0]['id'] }}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-    master_flavor_id: "{{ flavor_id }}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-    kubernetes_template_name: "{{ helm_magnum_cluster_template_name }}.{{ external_networks_extend[item].network_name }}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-    kubernetes_shared: "{{ external_networks_extend[item].shared | d('false') }}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-  check_mode: no
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-  tags: bootstrap
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-# Find cluster templates for project
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml-- name: "Post-Bootstrap Mangum | Find clustertemplates for network"
      ```

   * Узнайте, какое действие выполняет TASK и какие переменные использует. Найдите значения переменных:

      ```bash
      $ grep -R "[ |^]flavor_id:" ../ansible-openstack/ . 2>/dev/null
      ../ansible-openstack/playbooks/roles/helm-chart-installer/defaults/main.yml:  flavor_id: "{{ flavor_id }}"
      ../ansible-openstack/playbooks/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{% for flavor in flavor_list.json.flavors %}{% if flavor.name == helm_magnum_flavor_name  %}{{ flavor.id }}{% endif %}{% endfor %}"
      ../ansible-openstack/playbooks/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{{ create_flavor.json['flavor'].id }}"
      ../ansible-openstack/playbooks/3.0/roles/helm-chart-installer/defaults/main.yml:  flavor_id: "{{ flavor_id }}"
      ../ansible-openstack/playbooks/3.0/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{% for flavor in flavor_list.json.flavors %}{% if flavor.name == helm_magnum_flavor_name  %}{{ flavor.id }}{% endif %}{% endfor %}"
      ../ansible-openstack/playbooks/3.0/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{{ create_flavor.json['flavor'].id }}"
      ../ansible-openstack/roles/helm-chart-installer/defaults/main.yml:  flavor_id: "{{ flavor_id }}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{% for flavor in flavor_list.json.flavors %}{% if flavor.name == helm_magnum_flavor_name  %}{{ flavor.id }}{% endif %}{% endfor %}"
      ../ansible-openstack/roles/helm-chart-installer/tasks/post_bootstrap/magnum.yml:    flavor_id: "{{ create_flavor.json['flavor'].id }}"
      ./group_vars/vkcloud_kube/magnum.yml:  flavor_id: '{{ flavor_id }}'
      ```

      Для поиска вложенных значений может потребоваться несколько итераций.

      В примере производится присвоение переменных через `set_fact` (подробная информация приведена в [официальной документации](https://docs.ansible.com/ansible/2.9/modules/set_fact_module.html)), используются переменные `find_user_network_id`, `flavor_id`, `helm_magnum_cluster_template_name` и `external_networks_extend`.

      Используйте собранные данные для самостоятельной диагностики или консультации группы технической поддержки.

      Если устранить ошибку не удалось, перейдите к следующему пункту.

1. Переустановите ОС на всех серверах {var(sys2)} и повторите прохождение данной инструкции.

## {heading(После установки {var(sys2)})[id=installer_launching_after_install]}

### {heading(Получение паролей {var(sys2)})[id=installer_launching_after_password]}

Все пароли для доступа к {var(sys3)} располагаются в файле `~/inventory/vkcloud/group_vars/vkcloud/vault.yml` (в открытом или зашифрованном виде).

Для начала использования {var(sys2)} выгрузите основные эндпойты, логины и пароли:

* Учётные демо-записи пользователей для Портала самообслуживания:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nFront URL: https://{{ openstack_public_endpoint_ip }}
   Front Login/Pass:
   {% for user in  keycloak_test_users | dict2items %}
   ** {{ user.value.username }} / {{ user.value.password }} (groups: {{ user.value.groups | join(', ') }})
   {% endfor %}{% for user in freeipa_users %}
   ** {{ user[0] }}@{{ freeipa_realm  | lower }} / {{ user[1] }} (group: {{ user[2] }})
   {% endfor %}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   Front URL: https://lk.private.infra.devmail.ru
   Front Login/Pass:
   ** proj1@vk.team / Q2k6a18A (groups: proj1-users)
   ** proj2@vk.team / K3W6S8K5 (groups: proj2-users)
   ** keycloak@vk.team / MAkGA1UECgwCVks (group: ldap_admins)
   ** user01@vk.team / wy902Ln9 (group: ldap_users01)
   ** user02@vk.team / 658nqDn9 (group: ldap_users02)

   "
   }
   ```
* Учётная запись Портала администратора:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nAdmin URL: https://{{ superadmin_public_endpoint_domain }}
   Admin Login/Pass: {{ iam_sync_user_name }} / {{ vault_iam_sync_user_password }}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   Admin URL: https://admin.private.infra.devmail.ru
   Admin Login/Pass: superadmin / Lf0j1T69H1081c0o2exm

   "
   }
   ```
* Учётная запись администратора Keycloak:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nKeycloak URL: https://{{ keycloak_public_endpoint_domain }}
   Keycloak Login/Pass: admin / {{ vault_keycloak_password }}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   Keycloak URL: https://keycloak.private.infra.devmail.ru
   Keycloak Login/Pass: admin / 0r91jFT60gU6TK0v10k2

   "
   }
   ```

* Учётная запись администратора Katana:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nKatana URL: https://{{ katana_public_endpoint_domain }}
   Katana Login/Pass: katana / {{ vault_katana.openstack.password }}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   Katana URL: https://katana.private.infra.devmail.ru
   Katana Login/Pass: katana / a1b8Pl17Z423FqK3H62z

   "
   }
   ```

* Учётная запись администратора Zabbix:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nZabbix URL: https://{{ monitoring_endpoint_fqdn }}
   Zabbix Login/Pass: {{ vault_zabbix_api_user }} / {{ vault_zabbix_api_pass }}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   Zabbix URL: https://mon.private.infra.devmail.ru
   Zabbix Login/Pass: Admin / QB7214T62z6n63guc3gl

   "
   }
   ```

* Учётная запись администратора OpenSearch:

   ```bash
   $ ansible -m debug -i vkcloud.yml -a "msg=\"\n\nOpenSearch URL: https://{{ logs_endpoint_fqdn }}
   OpenSearch Login/Pass: admin / {{ vault_opensearch_users_admin_password }}\n\n\"" all[0] | sed 's/\\n/\n/g'

   cpn001 | SUCCESS => {
       "msg": "

   OpenSearch URL: https://logs.private.infra.devmail.ru
   OpenSearch Login/Pass: admin / 59z74BX288E4Y8VRKz9Q

   "
   }
   ```

На данный момент все вышеуказанные эндпойнты, логины и пароли должны быть готовы к применению — можно переходить по URL и вводить данные аутентификации.

### {heading(Создание внешней сети)[id=installer_launching_network]}

Создайте внешнюю сеть согласно процедуре, описанной в **Руководстве администратора {var(system)}** в разделе **Создание внешней сети с доступом в корпоративную сеть**.

### {heading(Финальная проверка)[id=installer_launching_final_check]}

После успешной установки {var(sys2)} (в том числе, после ручной установки с проверкой по каждому компоненту), выполните финальную проверку, описанную в разделе {linkto(../install_checking#install_checking)[text=%text]}.

### {heading(Очистка деплой-ноды)[id=installer_launching_delete]}

После успешной установки {var(sys2)} удалите лишние файлы дистрибутива с деплой-ноды.

```bash
$ RELEASE_NAME='4.0'
$ rm -rf \
~/repos_mcs_distr_box-${RELEASE_NAME}.tar.gz \
~/repos_mcs_distr_box-${RELEASE_NAME}/ansible-openstack*/ \
~/repos_mcs_distr_box-${RELEASE_NAME}.tar.gz.sha1sum \
~/invgen_box-${RELEASE_NAME}.tar.gz \
~/invgen_box-${RELEASE_NAME}.tar.gz.sha1sum \
~/invgen_box-${RELEASE_NAME} \
~/nexus-box-${RELEASE_NAME}.tar.list \
~/nexus-box-${RELEASE_NAME}.tar.sha1sum
```
