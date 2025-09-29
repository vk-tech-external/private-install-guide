# {heading(Другие операции с дисками инстансов)[id=iaas_volume_manage]}

<!--- #todo на раздел **Портал самообслуживания** → **Клонирование диска** есть ссылка в Руководстве администратора Private Cloud. -->

Чтобы выполнять операции с дисками инстансов, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Портал самообслуживания)[id=iaas_volume_manage_ui]}

### {heading(Смена имени диска)[id=iaas_volume_manage_ui_rename]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Отключите диск, название которого вы хотите изменить, от инстанса (подробнее — в разделе {linkto(../iaas_volume_connect#iaas_volume_connect_vkc_ui_disconnect)[text=%text]}).
1. Нажмите на значок **•••** справа от названия диска и выберите пункт **Переименовать диск**.
1. Введите новое имя диска и нажмите кнопку **Сохранить**.

### {heading(Преобразование диска в загрузочный или незагрузочный)[id=iaas_volume_manage_ui_disc_conversion]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Нажмите на значок **•••** справа от названия диска и выберите пункт **Сделать загрузочным** или **Сделать не загрузочным**. Если диск является загрузочным, из него можно создавать ВМ.
1. Подтвердите действие.

### {heading(Клонирование диска)[id=iaas_volume_manage_ui_disc_clone]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Диски**.
1. Нажмите на значок **•••** справа от названия диска, который необходимо клонировать, и выберите пункт **Клонировать диск**.
1. Задайте параметры диска. Подробное описание параметров приведено в разделе {linkto(../iaas_volume_create#iaas_volume_create)[text=%text]}.
1. Нажмите кнопку **Создать диск**.

## {heading(OpenStack CLI)[id=iaas_volume_manage_cli]}

### {heading(Смена имени диска)[id=iaas_volume_manage_ui_rename]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_volume_set)[text=%text]}.

{caption(Пример команды смены имени диска)[align=left;position=above]}
```console
$ openstack volume set --name new-name test-mysql-5.7
```
{/caption}

### {heading(Преобразование диска в загрузочный или незагрузочный)[id=iaas_volume_manage_ui_disc_conversion]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_volume_set)[text=%text]}.

{caption(Пример команды преобразования диска в незагрузочный)[align=left;position=above]}
```console
$ openstack volume set --non-bootable test-mysql-5.7
```
{/caption}

### {heading(Клонирование диска)[id=iaas_volume_manage_ui_disc_clone]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_volume_create)[text=%text]}.

{caption(Пример команды клонирования диска)[align=left;position=above]}
```console
$ openstack volume create --source test-mysql-5.7 copy-test-mysql-5.7
```
{/caption}

{/ifndef}