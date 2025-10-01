# {heading(Запуск инсталлятора)[id=installer_launching]}

## {heading(Предусловия)[id=installer_launching_preconditions]}

Перед запуском инсталлятора должны быть выполнены следующие условия:

1. С деплой-ноды все серверы доступны по DNS-адресам (см. {linkto(../install_preparation#tab_install_check_lists)[text=%full]}).
1. С деплой-ноды настроен беспарольный SSH-доступ по всем серверам кластера (см. также {linkto(../install_preparation#superadmin_creating)[text=%text]}).
1. Корректно заполнены inventory и переменные для нового стенда (см. раздел {linkto(../parameters_preparation#prepare_inventory_main)[text=%text]}).
1. Установлено ядро версии `kernel-uek-5.4.17-2011.6.2.el7uek.x86_64` (см. раздел {linkto(../parameters_preparation#kernel_upgrade)[text=%text]}).
1. На деплой-ноде установлен пакет `python2-jinja2.noarch` (см. раздел {linkto(../deploy_node_preparation#deploy_node_nexus_setup)[text=%text]}).

<!--- //== Запуск скрипта проверки инфраструктуры -->

<!--- //не заполнено -->

Кроме выполнения условий, описанных выше, выполните следующие шаги на деплой-ноде:

1. Задайте переменные, необходимые для установки:

   ```console
   RELEASE_NAME='3.0.7'
   INSTALL_DIR=<КОРНЕВАЯ_ДИРЕКТОРИЯ_С_ДИСТРИБУТИВОМ>
   INVENTORY_DIR=${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ansible-openstack/inventory
   ANSIBLE_DIR=${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ansible-openstack
   ANSIBLE_RUN_DIR=${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ansible-openstack
   CEPH_ANSIBLE_PATH=${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ceph-ansible
   CEPH_CFG_PATH=${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ceph-ansible
   ```

   <info>

   В директории `${INSTALL_DIR}/repos_mcs_distr_box-${RELEASE_NAME}/ansible-openstack/tools/` находится два файла:

   * `BOX.md` — описание всех команд по запуску инсталлятора.
   * `box.sh` — инсталлятор {var(sys2)}.

   </info>
   
1. Запустите команду с выводом информации по исполняемым плейбукам:

   ```console
   ${ANSIBLE_DIR}/tools/box.sh deploy \
      -b \
      ${ANSIBLE_DIR} \
      -i ${INVENTORY_DIR}/<ИМЯ_INVENTORY_ФАЙЛА>.yml \
      -s base,ceph,main,iam,core,iaas,paas \
      --ceph-cfg-path ${CEPH_CFG_PATH} \
      --ceph-path ${CEPH_ANSIBLE_PATH} \
      -n
   ```

   Команда выведет полный перечень запускаемых ролей ansible и их порядок.

## {heading(Установка {var(sys2)})[id=installer_launching_installation]}

Для автоматической установки необходимо единожды запустить инсталлятор {var(sys2)}, который проведет полную установку {var(sys2)}.

Чтобы запустить инсталлятор, выполните следующую команду:

```console
${ANSIBLE_DIR}/tools/box.sh deploy \
   -b \
   ${ANSIBLE_DIR} \
   -i ${INVENTORY_DIR}/<ИМЯ_INVENTORY_ФАЙЛА>.yml \
   -s base,ceph,main,iam,core,iaas,paas \
   --ceph-cfg-path ${CEPH_CFG_PATH} \
   --ceph-path ${CEPH_ANSIBLE_PATH}
```

<info>

Будут запущены плейбуки по указанным группам: `base,ceph,main,iam,core,iaas,paas`. Список плейбуков, которые входят в каждую группу, можно посмотреть в файле `BOX.md` (также см. приложение {linkto(../appendix_installer_script#appendix_installer_script)[text=%text]}).

</info>

В случае возникновения проблем при развёртывании на определенном плейбуке:

1. Устраните указанную проблему.
1. Переустановите ОС.
1. Запустите установку сначала.

Полная установка занимает около 8ч. Это время может меняться в зависимости от конфигурации {var(sys4)}.

<warn>

Вместо автоматической установки вы можете установить {var(sys4)} вручную. Для этого необходимо последовательно установить все её компоненты. Это позволит провести более детальную диагностику и проверку результатов установки по каждому из компонентов.

При необходимости ручной установки {var(sys2)}, обратитесь к инструкции в приложении {linkto(../appendix_manual_installer_launching#appendix_manual_installer_launching)[text=%text]}.

</warn>

## {heading(После установки {var(sys2)})[id=installer_launching_after_installation]}

### {heading(Создание внешней сети)[id=creating_an_external_network]}

Создайте внешнюю сеть согласно процедуре, описанной в Руководстве администратора (см. раздел «Создание внешней сети с доступом в корпоративную сеть»).

### {heading(Финальная проверка)[id=final_check]}

После успешной установки {var(sys2)} (в том числе, после ручной установки с проверкой по каждому компоненту), выполните финальную проверку, описанную в разделе {linkto(../install_checking#install_checking)[text=%text]}.