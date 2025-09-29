# {heading(Управление снимками файлового хранилища)[id=iaas_file_storage_manage_snapshots]}

<!--- #todo на подразделы есть ссылки в Руководстве администратора Private Cloud. -->

Чтобы управлять снимками файлового хранилища, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

{ifndef(cer)}

## {heading(Портал самообслуживания)[id=iaas_file_storage_manage_snapshots_ui]}

### {heading(Создание снимка файлового хранилища)[id=iaas_file_storage_manage_snapshots_ui_create]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

Создать снимок файлового хранилища можно любым из способов:

* Через контекстное меню файлового хранилища.
* Из общего списка снимков.

Чтобы создать снимок файлового хранилища через контекстное меню:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Нажмите на значок **•••** справа от названия хранилища и выберите пункт **Создать снимок**.
1. Укажите название снимка и его описание.
1. Нажмите кнопку **Создать снимок**.

Чтобы создать снимок файлового хранилища из общего списка снимков:

1. Откройте список снимков хранилища (подробнее — в разделе {linkto(#iaas_file_storage_manage_snapshots_vkc_ui_snapshot_list)[text=%text]}).
1. Нажмите кнопку **Создать**.

   <info>

   Если на {var(sys3)} нет созданных снимков, название кнопки — **Создать снимок**.

   </info>
   
1. Укажите название снимка и его описание.
1. Нажмите кнопку **Создать снимок**.

### {heading(Просмотр снимков файлового хранилища)[id=iaas_file_storage_manage_snapshots_vkc_ui_snapshot_list]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

Посмотреть снимки файлового хранилища можно любым из способов:

* Через карточку файлового хранилища.
* Через контекстное меню файлового хранилища (без перехода в карточку).

Чтобы просмотреть доступные снимки файлового хранилища через карточку:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Нажмите на имя файлового хранилища.
1. Перейдите на вкладку **Список снимков**.

Чтобы просмотреть доступные снимки файлового хранилища без перехода в карточку хранилища:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Файловое хранилище**.
1. Нажмите на значок **•••** справа от названия хранилища и выберите пункт **Список снимков**.

### {heading(Восстановление файлового хранилища из снимка)[id=iaas_file_storage_manage_snapshots_vkc_ui_snapshot_restoring]}

1. Откройте список снимков хранилища (подробнее — в разделе {linkto(#iaas_file_storage_manage_snapshots_vkc_ui_snapshot_list)[text=%text]}).
1. Нажмите на значок **•••** справа от названия снимка и выберите пункт **Восстановить файловое хранилище**.
1. Подтвердите восстановление файлового хранилища из снимка.

### {heading(Удаление снимка файлового хранилища)[id=iaas_file_storage_manage_snapshots_vkc_ui_snapshot_delete]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Откройте список снимков хранилища (подробнее — в разделе {linkto(#iaas_file_storage_manage_snapshots_vkc_ui_snapshot_list)[text=%text]}).
1. Установите флажки для снимков, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком снимков.
1. Подтвердите удаление.

## {heading(OpenStack CLI)[id=iaas_file_storage_manage_snapshots_openstack]}

### {heading(Создание снимка файлового хранилища)[id=iaas_file_storage_manage_snapshots_openstack_create]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_manila_snapshot_create)[text=%text]}.

{caption(Пример команды создания снимка файлового хранилища)[align=left;position=above]}
```console
$ manila snapshot-create --name snapshot-File_storage_test File_storage_test
```
{/caption}

### {heading(Просмотр снимков)[id=iaas_file_storage_manage_snapshots_openstack_view]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_manila_snapshot_list)[text=%text]}.

{caption(Пример команды просмотра снимков)[align=left;position=above]}
```console
$ manila snapshot-list
```
{/caption}

### {heading(Восстановление файлового хранилища из снимка)[id=iaas_file_storage_manage_snapshots_openstack_restoring]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_manila_create)[text=%text]}.

{caption(Пример команды восстановления файлового хранилища из снимка)[align=left;position=above]}
```console
$ manila create --snapshot-id snapshot-File_storage_test --name file-storage-from-snapshot NFS 10
```
{/caption}

### {heading(Удаление снимка файлового хранилища)[id=iaas_file_storage_manage_snapshots_openstack_delete]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {linkto(../../../reference_cli_commands#cli_manila_snapshot_delete)[text=%text]}.

{caption(Пример команды удаления снимка файлового хранилища)[align=left;position=above]}
```console
$ manila snapshot-delete snapshot-File_storage_test
```
{/caption}
{/ifndef}