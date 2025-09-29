# {appendix-heading(Виртуальные машины (инстансы))[id=reference_faq_vm;position=prefix]}

## {appendix-heading(Не получается установить пароль после создания ВМ)[id=reference_faq_iaas_vm_password;position=prefix]}

Установить пароль на инстанс можно через 15 минут после его создания (подробнее — в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_password#iaas_vm_manage_password)[text=%text]}). В это время на ВМ работает набор скриптов, позволяющих конфигурировать операционную систему в соответствии с выбранными настройками.

## {appendix-heading(Нет доступа к высокопроизводительным CPU)[id=reference_faq_iaas_vm_not_access_cpu;position=prefix]}

Чтобы получить доступ к высокопроизводительным процессорам, обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.

После получения доступа переключатель **Показывать только высокопроизводительные CPU** на странице создания инстанса станет активным.

## {appendix-heading(Необходимо создать инстанс, но нет подходящей конфигурации)[id=reference_faq_iaas_vm_not_config;position=prefix]}

Если желаемая конфигурация отличается от типов ВМ, доступных в проекте, обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}.

Не рекомендуется использовать конфигурации, в которых коэффициент соотношения CPU и RAM 1:1 или менее этого значения. Подобные конфигурации могут использоваться, например для машинного обучения или распознавания объектов.

## {appendix-heading(Инстанс медленно работает)[id=reference_faq_iaas_vm_slow_work;position=prefix]}

В момент снижения скорости работы обратите внимание на операции, производимые операционной системой и ее процессами, а также установленным программным обеспечением.

## {appendix-heading(Не создается инстанс)[id=reference_faq_iaas_vm_not_create;position=prefix]}

Если в процессе создания инстанса возникла ошибка, обратите внимание на сообщение об ошибке в правом верхнем углу Портала самообслуживания. Обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef}, если сообщение не появилось, но Портал самообслуживания сообщает об ошибке одним из следующих способов:

* Слева от названия инстанса отображен значок треугольника.
* На странице создания инстанса написано об ошибке.

## {appendix-heading(Не хватает квот при создании ВМ)[id=reference_faq_iaas_vm_need_quotas;position=prefix]}

Если квот для создания ВМ недостаточно, обратитесь к администратору {ifdef(box, pg)}{var(sys2)}{/ifdef}{ifndef(box, pg)}{var(sys2_go)}{/ifndef} и сообщите следующие данные:

* Проект.
* Учетную запись.
* Объем ресурсов, необходимых для добавления в проект.

## {appendix-heading(На инстансе плохо обрабатываются графические элементы)[id=reference_faq_iaas_vm_fail_graphic;position=prefix]}

В системе виртуализации для обработки графики используются ресурсы CPU, которые не предназначены для обработки графических элементов. Обработка графических элементов таким способом существенно отличается.

## {appendix-heading(Не получается удаленно подключиться к инстансу)[id=reference_faq_iaas_vm_not_connect;position=prefix]}

Чтобы подключиться к инстансу по SSH, последовательно выполните проверки:

1. Инстанс включен.
1. На локальном диске есть закрытый ключ ВМ.

   <warn>

   Действия при утере ключа приведены в разделе {linkto(#reference_faq_iaas_vm_loose_secret_key)[text=%text]}.

   </warn>

{ifndef(cer)}
1. В проекте есть группа безопасности, разрешающая трафик по протоколу SSH (подробнее — в разделе {linkto(../../vnet_main/vnet_firewall/vnet_firewall_security_groups#vnet_firewall_security_groups_create_ui)[text=%text]}).
1. Группа безопасности назначена на инстанс (подробнее — в разделе {linkto(../../vnet_main/vnet_firewall/vnet_firewall_rules#vnet_firewall_rules_add_group_ui)[text=%text]}).
1. Инстанс имеет плавающий IP-адрес (подробнее — в разделе {linkto(../../vnet_main/vnet_floating_ip#vnet_network_floating_ip_binding_ui)[text=%text]}) или внешний IP-адрес из сети `ext-net`.
{/ifndef}
{ifdef(cer)}
1. В проекте есть группа безопасности, разрешающая трафик по протоколу SSH.
1. Группа безопасности назначена на инстанс.
1. Инстанс имеет плавающий IP-адрес или внешний IP-адрес из сети `ext-net`.
{/ifdef}

## {appendix-heading(Потерян закрытый ключ)[id=reference_faq_iaas_vm_loose_secret_key;position=prefix]}

Чтобы восстановить доступ к ВМ при утере закрытого ключа:

1. Создайте новую ключевую пару (подробнее — в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_keypair#iaas_vm_manage_keypair_ui)[text=%text]}).
1. Загрузите открытый ключ на любой внешний ресурс или облако.
1. Выполните вход на ВМ (подробнее — в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_connect/iaas_vm_connect_vnc_console#iaas_vm_connect_vnc_console_vkc_ui)[text=%text]}).
1. Сохраните файл на ВМ:
   
   ```console
   # wget <НАЗВАНИЕ_ФАЙЛА_ИЗ_ВНЕШНЕГО_РЕСУРСА_ИЛИ_ОБЛАКА>
   ```
   
1. Скопируйте содержимое открытого ключа в файл `authorized_keys`.
   
   ```console
   # cat <НАЗВАНИЕ_ФАЙЛА_НА_ВМ> >> ~/.ssh/authorized_keys
   ```
   
## {appendix-heading(Не подключается OpenStack CLI)[id=reference_faq_iaas_vm_not_connect_cli;position=prefix]}

Доступ в OpenStack CLI осуществляется с использованием файла конфигурации (подробнее — в разделе {linkto(../../prerequisites#prerequisites_openstack_cli)[text=%text]}).

## {appendix-heading(Не отображается консоль инстанса в Портале самообслуживания)[id=reference_faq_iaas_vm_not_view_ui;position=prefix]}

Действия для подключения консоли ВМ приведены в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_eventlog#iaas_vm_manage_eventlog_vnc)[text=%text]}.

Для корректного отображения окна консоли рекомендуется использовать одну из двух последних стабильных версий веб-браузера Google Chrome. Обратите внимание, что в консоли недоступны привычные комбинации клавиш, передача звука и буфера обмена.

## {appendix-heading(Можно ли увеличить CPU или RAM)[id=reference_faq_iaas_vm_zoom_cpu_ram;position=prefix]}

Порядок действий для изменения типа ВМ приведен в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_flavor#iaas_vm_manage_flavor)[text=%text]}.

При изменении типа ВМ {var(sys1)} создает дополнительную виртуальную машину с запрошенной конфигурацией, затем переключает все ресурсы с текущего инстанса на новый. Для выполнения этой операции в проекте должно быть достаточно квот для создания ВМ желаемой конфигурации.

## {appendix-heading(Удаление пользователя, который создавал ВМ/БД/кластер)[id=reference_faq_iaas_vm_delete_creator;position=prefix]}

Если в проекте удален пользователь, от имени которого были созданы ВМ/БД/кластер:

* Управление этими ресурсами возможно другими пользователями этого проекта.
* Ресурсы остаются работоспособными, пока в проекте достаточно квот.
