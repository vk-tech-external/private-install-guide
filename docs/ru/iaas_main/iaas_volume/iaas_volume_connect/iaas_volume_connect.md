# {heading(Подключение и отключение диска)[id=iaas_volume_connect_disconnect]}

Чтобы подключить диск к инстансу или отключить от него, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Портал самообслуживания)[id=iaas_volume_connect_disconnect_ui]}

### {heading(Подключение диска к инстансу)[id=iaas_volume_connect_ui]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Нажмите на значок **•••** справа от названия отключенного диска и выберите пункт **Подключить к инстансу**.
1. Выберите необходимый инстанс и нажмите кнопку **Подключить диск**.

### {heading(Отключение диска от инстанса)[id=iaas_volume_connect_vkc_ui_disconnect]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Нажмите на значок **•••** справа от названия диска и выберите пункт **Отключить от инстанса**.
1. Подтвердите отключение диска.

## {heading(OpenStack CLI)[id=iaas_volume_connect_disconnect_cli]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из разделов:

   * {linkto(../../../reference_cli_commands#cli_openstack_server_add_volume)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_openstack_server_remove_volume)[text=%text]}.

{caption(Пример команды подключения диска к инстансу)[align=left;position=above]}

```console
$ openstack server add volume test-CentOS-7-9 test-volume-CentOS-7-9
```
{/caption}

Здесь:

* `test-CentOS-7-9` — имя инстанса ВМ.
* `test-volume-CentOS-7-9` — имя диска.

{caption(Пример команды отключения диска от инстанса)[align=left;position=above]}
```console
$ openstack server remove volume test-vm-mysql-5.7 test-mysql-5.7
```
{/caption}

Здесь:

* `test-vm-mysql-5.7` — имя инстанса ВМ.
* `test-mysql-5.7` — имя диска.

{/ifndef}