# {heading(Удаление ВМ)[id=iaas_vm_manage_delete]}

По умолчанию удаление ВМ удаляет не только сам инстанс, но и его системный (root) диск. Настроить иное поведение можно с помощью политик удаления дисков.

<err>

Обратить операцию удаления невозможно, поэтому сперва рекомендуется сделать резервную копию диска или данных на нем.

</err>

Чтобы удалить ВМ, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Портал самообслуживания)[id=iaas_vm_manage_delete_ui]}

### {heading(Удаление ВМ вместе с диском)[id=iaas_vm_manage_delete_vkc_ui]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.
1. Установите флажки для ВМ, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком ВМ.
1. Подтвердите удаление.

### {heading(Удаление только ВМ)[id=iaas_vm_manage_delete_vm]}

1. Остановите ВМ, которую необходимо удалить (подробнее — в разделе {linkto(../../../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_state#iaas_vm_manage_state_vkc_ui)[text=Запуск, перезапуск и остановка ВМ]}).
1. Создайте временный root-диск (подробнее — в разделе {linkto(../../../../iaas_main/iaas_volume/iaas_volume_create#iaas_volume_create_ui)[text=%text]}).
1. Замените загрузочный root-диск на временный диск (подробнее — в разделе {linkto(../../../../iaas_main/iaas_volume/iaas_volume_change_root#iaas_volume_change_root)[text=%text]}).
1. Отключите все не корневые диски, подключенные к ВМ (подробнее — в разделе {linkto(../../../../iaas_main/iaas_volume/iaas_volume_connect#iaas_volume_connect_vkc_ui_disconnect)[text=%text]}).
1. Удалите ВМ (подробнее — в разделе {linkto(#iaas_vm_manage_delete_vkc_ui)[text=%text]}).

## {heading(OpenStack CLI)[id=iaas_vm_manage_delete_openstack]}

### {heading(Удаление ВМ)[id=iaas_vm_manage_delete_openstack_delete_vm]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../../reference_cli_commands#cli_openstack_server_delete)[text=%text]}.

{caption(Пример команды удаления ВМ)[align=left;position=above]}
```console
$ openstack server delete server-name
```
{/caption}

### {heading(Получение политик удаления дисков)[id=iaas_vm_manage_delete_openstack_retrieving_policies]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду, описанную в разделе {linkto(../../../../reference_cli_commands#cli_nova_show)[text=%text]}.

В результате выполнения команды в строке `os-extended-volumes:volumes_attached` будут перечислены ID дисков и политика их удаления (`delete_on_termination`):

{caption(Пример свойства os-extended-volumes:volumes_attached для ВМ)[align=left;position=above]}
```console
| os-extended-volumes:volumes_attached | [{"id": "882b11c5-331d-445c-81de-1fdbdf19b1a9", "delete_on_termination": true}] |
```
{/caption}
{/ifndef}