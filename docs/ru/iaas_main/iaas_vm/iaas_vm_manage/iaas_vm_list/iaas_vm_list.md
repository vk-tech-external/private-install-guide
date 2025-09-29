# {heading(Просмотр списка ВМ)[id=iaas_vm_list]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

Чтобы просмотреть список ВМ, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

## {heading(Портал самообслуживания)[id=iaas_vm_list_ui]}

<warn>

По умолчанию открывается список ВМ текущего проекта. Для изменения проекта нажмите на его название в верхнем левом углу и выберите нужный проект из списка.

</warn>

Чтобы просмотреть список ВМ в проекте:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.

## {heading(OpenStack CLI)[id=iaas_vm_list_openstack]}

Чтобы просмотреть список ВМ проекта:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../../../reference_cli_commands#cli_openstack_server_list)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.
