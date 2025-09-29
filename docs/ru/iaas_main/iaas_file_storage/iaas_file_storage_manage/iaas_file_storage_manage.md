# {heading(Управление файловыми хранилищами)[id=iaas_file_storage_manage]}

<!--- #todo на подразделы есть ссылки в Руководстве администратора Private Cloud. -->

Чтобы управлять файловыми хранилищами, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Портал самообслуживания)[id=iaas_file_storage_manage_ui]}

### {heading(Изменение размера файлового хранилища)[id=iaas_file_storage_manage_ui_resizing]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

<warn>

Размер файлового хранилища можно только увеличить.

</warn>

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Нажмите на значок **•••** справа от названия хранилища и выберите пункт **Изменить размер**.
1. Укажите новый размер хранилища.
1. Нажмите кнопку **Подтвердить**.

### {heading(Просмотр списка правил доступа)[id=iaas_file_storage_manage_vkc_ui_rules_list]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Нажмите на имя файлового хранилища.
1. Перейдите на вкладку **Правила доступа**.

### {heading(Добавление правил доступа)[id=iaas_file_storage_manage_vkc_ui_rules_add]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

<warn>

При использовании протокола CIFS, права доступа предоставляются только на **Чтение и запись**.

</warn>

1. Откройте список правил доступа хранилища (подробнее — в разделе {linkto(#iaas_file_storage_manage_vkc_ui_rules_list)[text=%text]}).
1. Нажмите кнопку **Добавить новое правило**.
1. Задайте параметры правила:

   * **IP-адрес ВМ или адрес подсети источника** — IP-адрес источника в нотации CIDR.
   * **Режим доступа** — режим доступа к хранилищу: **Чтение и запись** или **Только чтение**.

1. Нажмите кнопку **Добавить правило**.

### {heading(Удаление правил доступа)[id=iaas_file_storage_manage_vkc_ui_rules_delete]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Откройте список правил доступа хранилища (подробнее — в разделе {linkto(#iaas_file_storage_manage_vkc_ui_rules_list)[text=%text]}).
1. Нажмите на значок **•••** справа от правила и выберите пункт **Удалить**.
1. Подтвердите удаление.

### {heading(Удаление файлового хранилища)[id=iaas_file_storage_manage_vkc_ui_file_storage_delete]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Отключите файловое хранилище от ВМ (подробнее — в разделе {linkto(../../../iaas_main/iaas_file_storage/iaas_file_storage_disconnect#iaas_file_storage_disconnect)[text=%text]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Установите флажок для файлового хранилища, которое необходимо удалить.
1. Нажмите кнопку **Удалить** над списком хранилищ.
1. Подтвердите удаление.

<err>

При удалении файлового хранилища будут удалены все его снимки.

</err>

## {heading(OpenStack CLI)[id=iaas_file_storage_manage_cli]}

### {heading(Изменение размера файлового хранилища)[id=iaas_file_storage_manage_openstack_resizing]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из разделов:

   * {linkto(../../../reference_cli_commands#cli_manila_extend)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_manila_shrink)[text=%text]}.

{caption(Пример команды увеличения размера файлового хранилища)[align=left;position=above]}
```console
$ manila extend File_storage_test 100
```
{/caption}

### {heading(Управление правилами доступа)[id=iaas_file_storage_manage_openstack_rules]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из разделов:

   * {linkto(../../../reference_cli_commands#cli_manila_access_allow)[text=%text]}.
   * {linkto(../../../reference_cli_commands#cli_manila_access_deny)[text=%text]}.

{caption(Пример команды добавления правила)[align=left;position=above]}
```console
$ manila access-allow File_storage_test ip 10.10.3.0/24
```
{/caption}

### {heading(Удаление файлового хранилища)[id=iaas_file_storage_manage_openstack_file_storage_delete]}

1. Отключите файловое хранилище от ВМ (подробнее — в разделе {linkto(../../../iaas_main/iaas_file_storage/iaas_file_storage_disconnect#iaas_file_storage_disconnect)[text=%text]}).
1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_manila_delete)[text=%text]}.

<err>

При удалении файлового хранилища будут удалены все его снимки.

</err>

{caption(Пример команды удаления файлового хранилища)[align=left;position=above]}
```console
$ manila delete File_storage_test
```
{/caption}
{/ifndef}