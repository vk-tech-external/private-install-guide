# {heading(Удаление диска)[id=iaas_volume_delete]}

Чтобы удалить диск, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

<err>

При удалении диска будут удалены все его снимки.

</err>

## {heading(Портал самообслуживания)[id=iaas_volume_delete_ui]}

Чтобы удалить диск:

1. Отключите диск от инстанса (подробнее — в разделе {linkto(../iaas_volume_connect#iaas_volume_connect_vkc_ui_disconnect)[text=%text]}).
1. Нажмите на значок **•••** справа от названия диска и выберите пункт **Удалить диск**.
1. Подтвердите удаление.

## {heading(OpenStack CLI)[id=iaas_volume_delete_cli]}
Чтобы удалить диск:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Отключите диск от инстанса (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_server_remove_volume)[text=%text]}).
1. Удалите диск (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_volume_delete)[text=%text]}).

{caption(Пример команды отключения диска от инстанса)[align=left;position=above]}
```console
$ openstack server remove volume test-vm-mysql-5.7 test-mysql-5.7
```
{/caption}

{caption(Пример команды удаления диска)[align=left;position=above]}
```console
$ openstack volume delete test-mysql-5.7
```
{/caption}
{/ifndef}