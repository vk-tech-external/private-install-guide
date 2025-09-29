# {heading(Изменение типа ВМ)[id=iaas_vm_manage_flavor]}

Тип ВМ (flavor) определяет количество ресурсов ВМ: количество CPU и объем RAM. Описание доступных типов ВМ {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef} приведено в разделе {linkto(../../iaas_vm_create_flavor_list#iaas_vm_create_flavor_list)[text=%text]}.

<warn>

Количество ресурсов ВМ можно увеличить или уменьшить. После этого ВМ будет автоматически перезапущена.

Любое изменение конфигурации ВМ приводит к пересчету ее стоимости.

</warn>

Чтобы изменить тип ВМ, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

## {heading(Портал самообслуживания)[id=iaas_vm_manage_flavor_vm]}

Чтобы изменить тип ВМ:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.
1. Нажмите на значок **•••** справа от названия ВМ и выберите пункт **Изменить тип ВМ**.
1. Выберите тип ВМ и нажмите кнопку **Сохранить**. ВМ будет перезагружена.

## {heading(OpenStack CLI)[id=iaas_vm_manage_flavor_cli]}

Чтобы изменить тип ВМ:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Отправьте запрос на изменение типа ВМ и подтвердите его (подробнее — в разделе {ifdef(box, pg)}{linkto(../../../../reference_cli_commands#cli_openstack_server_resize)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}). ВМ будет перезагружена.

{caption(Пример команд изменения типа ВМ)[align=left;position=above]}
```console
$ openstack server resize --flavor Basic-2-4 server-name
$ openstack server resize --confirm server-name
```
{/caption}