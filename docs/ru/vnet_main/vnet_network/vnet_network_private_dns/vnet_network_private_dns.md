# {heading(Приватный DNS)[id=vnet_network_private_dns]}

Приватный DNS позволяет обращаться к ВМ по DNS-именам.

Сервис поддерживает настройку приватной зоны и имен портов виртуальных машин. DNS-сервер отвечает по тем же адресам, что и порты DHCP в сети. Для работы приватного DNS в сети должен быть включен DHCP-сервер.

<warn>

IP-адреса серверов пересылки запросов приватного DNS — `8.8.8.8` и `8.8.4.4`. Изменение этих адресов не поддерживается.

</warn>

Чтобы настроить приватный DNS, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}
## {heading(Портал самообслуживания)[id=vnet_network_private_dns_ui]}

Чтобы включить поддержку приватного DNS и DHCP, используйте инструкции из разделов:

* {linkto(../../../vnet_main/vnet_network/vnet_network_create#vnet_network_create_vkc_ui)[text=Создание сети]}.
* {linkto(../../../vnet_main/vnet_network/vnet_network_manage#vnet_network_manage_vkc_ui_edit)[text=Редактирование сети]}.

Чтобы настроить DNS-имя, используйте инструкции из разделов:

* {linkto(../../../iaas_main/iaas_vm/iaas_vm_create#iaas_vm_create_vkc_ui)[text=Создание ВМ]}.
* {linkto(../../../vnet_main/vnet_network/vnet_network_create#vnet_network_create_vkc_ui_port)[text=Создание портов]}.

<!--- //* <<vnet_network_manage_vkc_ui_port_edit>>. недоступно, тк функциональность не работает в привате (закомментировано в vnet_network_manage.adoc -->

## {heading(OpenStack CLI)[id=vnet_network_private_dns_openstack_cli]}

Чтобы создать сети и настроить приватный DNS:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из разделов:

   * {linkto(../../../reference_cli_commands#cli_openstack_network_create)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_openstack_network_set)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_openstack_port_create)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_openstack_port_set)[text=%text]}.

{caption(Пример команды добавления DNS-имени для порта)[align=left;position=above]}
```console
$ openstack port set --dns-name port-test1 287bd03e-4fb0-4c22-95f7-18952c558695
```
{/caption}
{/ifndef}