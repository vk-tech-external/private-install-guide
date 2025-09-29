# {heading(Создание балансировщика)[id=vnet_load_balancer_create]}

Чтобы создать балансировщик нагрузки, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

<info>

К ВМ балансировщика нагрузки после создания применяется политика `soft-anti-affinity`: ВМ по возможности размещаются на разных вычислительных узлах.

</info>

## {heading(Портал самообслуживания)[id=vnet_load_balancer_create_ui]}

Чтобы создать балансировщик нагрузки:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Виртуальные сети** → **Балансировщики нагрузки**.
1. Нажмите кнопку **Добавить**.

   <info>

   Если на {var(sys3)} нет созданных балансировщиков, название кнопки — **Добавить балансировщик**.

   </info>
   
1. Задайте параметры балансировщика нагрузки:

   * **Название балансировщика**.
   * **Сеть** — выберите сеть из списка доступных сетей в проекте сетей.

      <err>

      Изменить сеть после создания балансировщика невозможно.

      </err>
     
   * **Зона доступности**.
   * **DNS-имя**.
   * **Назначить внешний IP** — при установке переключателя в активное состояние создастся плавающий IP-адрес для внешнего доступа к балансировщику.
   * В блоке **Правила балансировщика** нажмите **Добавить правило** и укажите правила балансировки (подробнее — в разделе {linkto(../../../vnet_main/vnet_load_balancer/vnet_load_balancer_manage#vnet_load_balancer_manage_add_rules)[text=%text]}).

1. Нажмите кнопку **Добавить балансировщик**.

Балансировщик будет создан в течение 5-20 минут.

По окончании настройки инстанса откроется страница с характеристиками сервера.

## {heading(OpenStack CLI)[id=vnet_load_balancer_create_cli]}

Чтобы создать балансировщик нагрузки:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Создайте балансировщик нагрузки (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_loadbalancer_create)[text=%text]}).
1. Создайте правила балансировки:

   1. Создайте обработчик балансировщика нагрузки (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_loadbalancer_listener_create)[text=%text]}).
   1. Создайте пул серверов, которые передают контент через балансировщик нагрузки (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_loadbalancer_pool_create)[text=%text]}).
   1. Создайте серверы, трафик которых будет обслуживаться балансировщиком нагрузки (подробнее — в разделе {linkto(../../../reference_cli_commands#cli_openstack_loadbalancer_member_create)[text=%text]}).

{caption(Пример команд создания балансировщика нагрузки)[align=left;position=above]}
```console
$ openstack loadbalancer listener create --name lb-listener-test --protocol HTTP --protocol-port 80 loadbalancer-test
$ openstack loadbalancer pool create --name lb-pool-test --protocol HTTP --loadbalancer loadbalancer-test --lb-algorithm ROUND_ROBIN
$ openstack loadbalancer member create --name lb-member-test5 --weight 10 --address 10.0.0.5 --subnet-id subnet_6727 --protocol-port 80 lb-pool-test
$ openstack loadbalancer member create --name lb-member-test11 --weight 10 --address 10.0.0.11 --subnet-id subnet_6727 --protocol-port 80 lb-pool-test
```
{/caption}
