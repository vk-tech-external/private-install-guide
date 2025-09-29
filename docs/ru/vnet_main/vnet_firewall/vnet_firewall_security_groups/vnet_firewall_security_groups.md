# {heading(Управление группами безопасности)[id=vnet_firewall_security_groups]}

Чтобы управлять группами безопасности, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

## {heading(Преднастроенные группы безопасности)[id=vnet_firewall_preconfig_security_groups]}

<warn>

Группы доступны в разделе **Виртуальные сети** → **Настройки firewall** после создания ВМ с этими группами.

</warn>

Группы безопасности, устанавливаемые при создании ВМ, и их описание представлены в {linkto(#tab_firewall_security_groups_preset)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_firewall_security_groups_preset]} — Преднастроенные группы безопасности)[align=right;position=above;id=tab_firewall_security_groups_preset;number={const(numb_tab_firewall_security_groups_preset)}]}
[cols="1,2,2,2", options="header"]
|===
|Название
|Разрешение трафика
|TCP-порт
|Описание

|`default`
|Входящий от инстансов с группой безопасности `default`.

Исходящий.

Входящий из сети интернет запрещен
| ![](../../../assets/no.svg "inline")
|Группа безопасности по умолчанию

|`all`
|Входящий.

Исходящий
| ![](../../../assets/no.svg "inline")
|Группа безопасности с разрешением всего трафика

|`ssh`
|Входящий
|SSH — 22
|Группа безопасности, разрешающая SSH-трафик

|`ssh+www`
|Входящий
|SSH — 22.

HTTP(S) — 80, 443
|Группа безопасности, разрешающая SSH и HTTP(S)-трафик

|`rdp`
|Входящий
|RD — 3389
|Группа безопасности, разрешающая RDP-трафик

|`rdp+www`
|Входящий
|RD — 3389.

HTTP(S) — 80, 443
|Группа безопасности, разрешающая RDP и HTTP(S)-трафик
|===
{/caption}

{ifndef(cer)}

## {heading(Создание группы безопасности)[id=vnet_firewall_security_groups_create]}

### {heading(Портал самообслуживания)[id=vnet_firewall_security_groups_create_ui]}

Чтобы создать группу безопасности:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Настройки firewall**.
1. Нажмите кнопку **Добавить**.
1. Задайте параметры группы безопасности:

   * **Имя группы правил**.
   * **Описание**.

1. Нажмите кнопку **Создать группу**.

### {heading(OpenStack CLI)[id=vnet_firewall_security_groups_create_cli]}

Чтобы создать группу безопасности:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_sg_create)[text=%text]}.

{caption(Пример команды создания группы безопасности)[align=left;position=above]}
```console
$ openstack security group create all-to-all
```
{/caption}

## {heading(Просмотр списка правил)[id=vnet_firewall_security_groups_view_list]}

### {heading(Портал самообслуживания)[id=vnet_firewall_security_groups_view_list_ui]}

Чтобы просмотреть список правил:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Настройки firewall**.
1. Выберите группу безопасности и нажмите на ее имя в списке.

### {heading(OpenStack CLI)[id=vnet_firewall_security_groups_view_list_cli]}

Чтобы просмотреть список правил:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_sec_rule_list)[text=%text]}.

{caption(Пример команды просмотра списка правил)[align=left;position=above]}
```console
$ openstack security group rule list --protocol icmp
```
{/caption}

## {heading(Удаление группы безопасности)[id=vnet_firewall_security_groups_delete]}

<warn>

Группа не может быть удалена до тех пор, пока есть порты, которые используют эту группу. Также не может быть удалена группа безопасности `default`.

</warn>

### {heading(Портал самообслуживания)[id=vnet_firewall_security_groups_delete_ui]}

Чтобы удалить одну или несколько групп безопасности:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Настройки firewall**.
1. Установите флажки для групп безопасности, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком групп безопасности.
1. Подтвердите удаление.

### {heading(OpenStack CLI)[id=vnet_firewall_security_groups_delete_cli]}

Чтобы удалить группу безопасности:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_sec_group_delete)[text=%text]}.

{caption(Пример команды создания группы безопасности)[align=left;position=above]}
```console
$ openstack security group delete all-to-all
```
{/caption}

{/ifndef}