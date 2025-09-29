# {heading(Управление стандартными маршрутизаторами)[id=vnet_network_router]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

Виртуальный маршрутизатор работает аналогично традиционному маршрутизатору. Он запускает экземпляры протокола маршрутизации, имеет собственные выделенные порты ввода-вывода, буфер, адресное пространство, таблицу маршрутизации и программное обеспечение для управления сетью.

Инстансы в приватных сетях имеют доступ в интернет через IP-адрес маршрутизатора, если на них не назначен плавающий IP-адрес.

Чтобы управлять маршрутизаторами, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Создание маршрутизатора)[id=vnet_network_router_create]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

### {heading(Портал самообслуживания)[id=vnet_network_router_create_ui]}

Чтобы создать маршрутизатор:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Нажмите кнопку **Добавить маршрутизатор**.
1. Задайте параметры маршрутизатора:

   * **Имя**.
   * При необходимости установите переключатель **Подключение к внешней сети** в активное положение.
   * **Список подсетей**.

1. Нажмите кнопку **Создать**.

### {heading(OpenStack CLI)[id=vnet_network_router_create_cli]}

Чтобы создать маршрутизатор:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_router_create)[text=%text]}.

{caption(Пример команды создания маршрутизатора)[align=left;position=above]}
```console
$ openstack router create --project test1 --enable --distributed router-test
```
{/caption}

## {heading(Добавление интерфейса к маршрутизатору)[id=vnet_network_router_add_interface]}

### {heading(Портал самообслуживания)[id=vnet_network_router_add_interface_ui]}

Чтобы добавить интерфейс к маршрутизатору:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Нажмите на имя маршрутизатора.
1. Перейдите на вкладку **Интерфейсы**.
1. Нажмите кнопку **Добавить интерфейс**.
1. Выберите подсеть и нажмите кнопку **Добавить интерфейс**.

### {heading(OpenStack CLI)[id=vnet_network_router_add_interface_cli]}

Чтобы добавить интерфейс к маршрутизатору:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_router_subnet_add)[text=%text]}.

{caption(Пример команды добавления подсети к маршрутизатору)[align=left;position=above]}
```console
$ openstack router add subnet router_3209 subnet_6402
```
{/caption}

## {heading(Удаление интерфейса)[id=vnet_network_router_delete_interface]}

### {heading(Портал самообслуживания)[id=vnet_network_router_delete_interface_ui]}

Чтобы удалить один или несколько интерфейсов маршрутизатора:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Нажмите на имя маршрутизатора.
1. Перейдите на вкладку **Интерфейсы**.
1. Установите флажки для интерфейсов, которые необходимо удалить.
1. Нажмите кнопку **Удалить интерфейс**.
1. Подтвердите удаление.

### {heading(OpenStack CLI)[id=vnet_network_router_delete_interface_cli]}

Чтобы удалить интерфейс маршрутизатора:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_router_subnet_remove)[text=%text]}.

{caption(Пример команды удаления интерфейса маршрутизатора)[align=left;position=above]}
```console
$ openstack router remove subnet router_3209 subnet_6402
```
{/caption}

## {heading(Добавление статического маршрута)[id=vnet_network_router_add_static]}

### {heading(Портал самообслуживания)[id=vnet_network_router_add_static_ui]}

С помощью статической маршрутизации можно направлять трафик из подсети на заданные диапазоны IP-адресов через ВМ, которые указаны в качестве промежуточных узлов.

Промежуточный узел (Next HOP) — это следующий шлюз, на который должны быть перенаправлены пакеты по пути к их конечному пункту назначения.

Чтобы добавить статический маршрут:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Выберите маршрутизатор и нажмите на его имя в списке маршрутизаторов.
1. Перейдите на вкладку **Статические маршруты**.
1. Нажмите кнопку **Добавить**.

   <info>

   Если на {var(sys3)} нет созданных статических маршрутов, название кнопки — **Добавить статический маршрут**.

   </info>
   
1. Задайте параметры интерфейса:

   * Сеть назначения (CIDR) — целевая подсеть в нотации CIDR.
   * Промежуточный узел (Next HOP) — IP-адрес ВМ.

1. Нажмите кнопку **Добавить интерфейс**.

### {heading(OpenStack CLI)[id=vnet_network_router_add_static_cli]}

Чтобы добавить статический маршрут:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_router_set)[text=%text]}.

{caption(Пример команды добавления статического маршрута)[align=left;position=above]}
```console
$ openstack router set --no-route --route destination=subnet_6402,gateway=10.10.10.110 router_3209
```
{/caption}

## {heading(Удаление статического маршрута)[id=vnet_network_router_delete_static]}

### {heading(Портал самообслуживания)[id=vnet_network_router_delete_static_ui]}

Чтобы удалить один или несколько статических маршрутов через Портал самообслуживания:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Нажмите на имя маршрутизатора.
1. Перейдите на вкладку **Статические маршруты**.
1. Установите флажки для статических маршрутов, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком статических маршрутов.
1. Подтвердите удаление.

### {heading(OpenStack CLI)[id=vnet_network_router_delete_static_cli]}

Чтобы удалить один или несколько статических маршрутов:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_router_set)[text=%text]}.

{caption(Пример команды удаления статических маршрутов)[align=left;position=above]}
```console
$ openstack router set --no-route router_3209
```
{/caption}

## {heading(Редактирование маршрутизатора)[id=vnet_network_router_edit]}

### {heading(Портал самообслуживания)[id=vnet_network_router_edit_ui]}

Чтобы отредактировать маршрутизатор:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Нажмите на значок **•••** справа от названия маршрутизатора и выберите пункт **Редактировать маршрутизатор**.
1. Внесите изменения.
1. Нажмите кнопку **Сохранить**.

### {heading(OpenStack CLI)[id=vnet_network_router_edit_cli]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_openstack_router_set)[text=%text]}.

{caption(Пример команды редактирования маршрутизатора)[align=left;position=above]}
```console
$ openstack router set --no-route router_3209
```
{/caption}

## {heading(Удаление маршрутизатора)[id=vnet_network_router_delete]}

### {heading(Портал самообслуживания)[id=vnet_network_router_delete_ui]}

Чтобы удалить один или несколько маршрутизаторов:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Маршрутизаторы**.
1. Установите флажки для маршрутизаторов, которые необходимо удалить.
1. Нажмите кнопку **Удалить маршрутизатор**.
1. Подтвердите удаление.

<warn>

В параметрах сети, маршрутизатор которой был удален, необходимо привязать новый маршрутизатор (подробнее — в разделе {linkto(../../../vnet_main/vnet_network/vnet_network_manage#vnet_network_manage_edit_ui)[text=%text]}).

</warn>

### {heading(OpenStack CLI)[id=vnet_network_router_delete_cli]}

Чтобы удалить один или несколько маршрутизаторов:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_router_delete)[text=%text]}.

{caption(Пример команды удаления маршрутизатора)[align=left;position=above]}
```console
$ openstack router delete router_3209
```
{/caption}
{/ifndef}