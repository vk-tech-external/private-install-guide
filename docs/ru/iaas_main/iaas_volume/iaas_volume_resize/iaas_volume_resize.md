# {heading(Изменение размера диска)[id=iaas_volume_resize]}

Чтобы изменить размер диска, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

<warn>

Размер диска можно только увеличить.

</warn>

## {heading(Портал самообслуживания)[id=iaas_volume_resize_ui]}

1. Отключите диск от инстанса (подробнее — в разделе {linkto(../iaas_volume_connect#iaas_volume_connect_vkc_ui_disconnect)[text=%text]}) или сделайте его не системным (подробнее — в разделе {linkto(../iaas_volume_change_root#iaas_volume_change_root)[text=%text]}).

   <err>

   Это необязательный шаг, так как диск может быть увеличен без предварительной остановки сервера и отключения диска от инстанса. Но для обеспечения сохранности имеющихся данных рекомендуется отключать диск до начала работ по изменению его размера.

   </err>
   
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Нажмите на значок **•••** справа от названия отключенного диска и выберите пункт **Изменить размер диска**.
1. Установите необходимый размер диска и нажмите кнопку **Сохранить**.

## {heading(OpenStack CLI)[id=iaas_volume_resize_cli]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Остановите инстанс, размер диска которого необходимо изменить (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_server_stop)[text=%text]}).
1. Отключите диск от инстанса (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_server_remove_volume)[text=%text]}) или замените root-диск (подробнее — в разделе {linkto(../iaas_volume_change_root#iaas_volume_change_root)[text=%text]}).

   <warn>

   Замену root-диска, включая изменение его размера, можно выполнить только через Портал самообслуживания.

   </warn>
   
1. Измените размер диска (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_volume_set)[text=%text]}).

{caption(Пример команды останов ВМ)[align=left;position=above]}
```console
$ openstack server stop test-vm-mysql-5.7
```
{/caption}

{caption(Пример команды изменения размера диска)[align=left;position=above]}
```console
$ openstack volume set --size 15 test-mysql-5.7
```
{/caption}

{/ifndef}