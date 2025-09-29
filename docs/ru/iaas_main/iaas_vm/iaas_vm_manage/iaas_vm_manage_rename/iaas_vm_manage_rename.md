# {heading(Изменение отображаемого имени ВМ)[id=iaas_vm_manage_rename]}

<!--- //* Портала самообслуживания. -->

<!--- //* OpenStack CLI. -->

<!---
== Портал самообслуживания

// функциональности нет в Портале самообслуживания

. Выполните подготовительные операции (подробнее – в разделе <<prerequisites_vkc_ui>>).
. В меню слева перейдите в раздел *Облачные вычисления* на страницу *Виртуальные машины*.
. Нажмите на значок *•••* справа от названия ВМ и выберите пункт меню *Переименовать ВМ* (рисунок {counter:figure-number}).
+
[caption= 'Рисунок {counter:figure-number} — ']
.Контекстное меню ВМ
image::iaas_vm_manage_state_vkc_ui_context_menu.png[]
. В окне *Имя виртуальной машины* введите новое имя ВМ и нажмите кнопку *Сохранить* (рисунок {counter:figure-number}).
+
[caption= 'Рисунок {counter:figure-number} — ']
.Окно смены имени ВМ
image::iaas_vm_manage_rename.png[]
-->

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе с OpenStack CLI]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../../../reference_cli_commands#cli_openstack_server_set)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.

{caption(Пример команды изменения имени ВМ)[align=left;position=above]}
```console
$ openstack server set --name test-CentOS_Basic-1-1_10GB server-name
```
{/caption}