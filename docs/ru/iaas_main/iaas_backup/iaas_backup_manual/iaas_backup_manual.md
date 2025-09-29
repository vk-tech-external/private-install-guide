# {heading(Ручное резервное копирование)[id=iaas_backup_manual]}

Создание ручной резервной копии может быть полезно при неотложном создании точки восстановления ВМ.

## {heading(Просмотр общего списка резервных копий)[id=iaas_backup_list]}

Чтобы просмотреть список всех резервных копий проекта, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

### {heading(Портал самообслуживания)[id=iaas_backup_manual_vkc_ui_backup_list]}

Чтобы просмотреть список всех резервных копий проекта:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Резервное копирование**.
1. Перейдите на вкладку **Ручное**.

Текущий статус резервной копии отображается слева от названия копии:

* Зеленый кружок — резервная копия активна.
* Красный кружок — инстанс, для которого создана резервная копия, удален.
* Зеленая вращающаяся линия — точка восстановления создается.

### {heading(OpenStack CLI)[id=iaas_backup_list_openstack]}

Чтобы отобразить список всех резервных копий проекта:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
{ifdef(box, pg)}
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_volume_backup_list)[text=%text]}.
{/ifdef}

{ifdef(cer)}
1. Выполните команду из раздела {linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}.
{/ifdef}

## {heading(Создание резервной копии)[id=iaas_backup_manual_vkc_ui_create]}

Чтобы создать резервную копию, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

### {heading(Портал самообслуживания)[id=iaas_backup_manual_vkc_ui_create_ui]}

Чтобы создать резервную копию:

1. Откройте общий список резервных копий (подробнее — в разделе {linkto(#iaas_backup_manual_vkc_ui_backup_list)[text=Просмотр общего списка резервных копий]}).
1. Нажмите кнопку **Добавить**.

   <info>

   Если {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef} нет созданных резервных копий, название кнопки — **Создать бэкап**.

   </info>
   
1. Задайте параметры резервной копии:

   * **Комментарий** — имя резервной копии.
   * **Инстанс** — ВМ, для которой необходимо создать резервную копию.

1. Нажмите кнопку **Создать бэкап**.

### {heading(OpenStack CLI)[id=iaas_backup_manual_vkc_ui_create_openstack]}

Чтобы создать резервную копию:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../../reference_cli_commands#cli_openstack_volume_backup_create)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.

<warn>

Созданные через OpenStack CLI резервные копии не отображаются в Портале самообслуживания.

</warn>

<!--- //Пояснение, почему копия не отображается в Портале самообслуживания: -->

<!--- // портал работает с резерным копированием исключительно через api karboii. судя по апи вместо резервной копии сначала создается чекпоинт, а затем уже внутри карбоя к нему привязывается ид резервной копии. Портал отображает только чекпоинты из карбоя и никак не резервные копии. Так что если резервная копия создана из командной строки, есть только березервная копия у синдер, а у карбоя никаких чекпоинтов нет. От того их и не видно на портале. -->

<!---
== Редактирование созданной резервной копии

// при выполнении команды ошибка Failed to update backup name or description: 'VolumeBackupManager' object has no attribute 'update'. One or more of the set operations failed
//#todo выяснить, почему может не работать

Чтобы отредактировать существующую резервную копию с помощью OpenStack CLI:

. Выполните подготовительные операции (подробнее – в разделе <<prerequisites_openstack_cli>>).
. Используйте команду, описанную в разделе <<cli_openstack_volume_backup_set>>.

-->

## {heading(Просмотр резервных копий ВМ)[id=iaas_backup_manual_vkc_ui_backup_vm_list]}

1. Откройте общий список резервных копий (подробнее — в разделе {linkto(#iaas_backup_manual_vkc_ui_backup_list)[text=Просмотр общего списка резервных копий]}).
1. В строке резервной копии в столбце **Точки восстановления** нажмите на ссылку.

## {heading(Удаление резервной копии)[id=iaas_backup_manual_vkc_ui_backup_vm_delete]}

1. Откройте список резервных копий ВМ (подробнее — в разделе {linkto(#iaas_backup_manual_vkc_ui_backup_vm_list)[text=%text]}).
1. Установите флажки для резервных копий, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком резервных копий.
1. Подтвердите удаление.

## {heading(Удаление всех резервных копий ВМ)[id=iaas_backup_manual_vkc_ui_backup_vm_delete_all]}

Чтобы удалить все резервные копии ВМ, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

### {heading(Портал самообслуживания)[id=iaas_backup_manual_vkc_ui_backup_vm_delete_all_ui]}

Чтобы удалить все резервные копии одной или нескольких ВМ:

1. Откройте общий список резервных копий (подробнее — в разделе {linkto(#iaas_backup_manual_vkc_ui_backup_list)[text=Просмотр общего списка резервных копий]}).
1. Установите флажки для ВМ, резервные копии которых необходимо удалить.
1. Нажмите кнопку **Удалить** над списком резервных копий.
1. Подтвердите удаление.

### {heading(OpenStack CLI)[id=iaas_backup_manual_vkc_ui_backup_vm_delete_all_openstack]}

Чтобы удалить одну или несколько резервных копий:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../../reference_cli_commands#cli_openstack_volume_backup_delete)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.
