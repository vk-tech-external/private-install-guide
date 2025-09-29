# {heading(Образы)[id=iaas_image_manage]}

<!--- #todo на разделы **Создание образа из диска** и **Удаление образа** есть ссылка в Руководстве администратора Private Cloud. -->

Образ (или образ диска) — это файл, несущий в себе полную копию содержимого диска: структуру файловой системы и данные, находящиеся на диске. Образы используются для создания непустых дисков, в том числе загрузочных. Обычно образ, используемый {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef} при создании загрузочного диска виртуальной машины, содержит установленную операционную систему, а иногда и дополнительно программное обеспечение. Имя образа, чаще всего, отражает тип и версию операционной системы и другие особенности содержания образа.

Образ предназначен для быстрого создания инстанса с данными, в первую очередь загрузочного диска.

Чтобы управлять образами, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

## {heading(Портал самообслуживания)[id=iaas_image_manage_ui]}

Для просмотра списка образов перейдите в раздел **Облачные вычисления** → **Образы**.

Текущий статус образа отображается слева от названия образа:

* Зеленый кружок — образ активен.
* Синяя вращающаяся линия — образ создается или импортируется.

<err>

Не закрывайте страницу создания образа до завершения операции, иначе образ попадет в очередь на создание, но может так и не создаться.

</err>

### {heading(Создание образа из диска)[id=iaas_image_manage_ui_create_from_disk]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Остановите ВМ, из диска которой необходимо создать образ (подробнее — в разделе {linkto(../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_state#iaas_vm_manage_state_vkc_ui)[text=%text]}).
1. Перейдите в раздел **Облачные вычисления** → **Образы**.
1. Нажмите кнопку **Создать**.

   <info>

   Если {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef} нет созданных образов, название кнопки — **Создать образ**.

   </info>
   
1. Задайте параметры образа:

   * **Источник** — источник, из которого будет создан образ. Выберите вариант **Диск**.
   * **Выберите диск** — диск из списка.
   * **Название образа** — название образа диска.

1. Нажмите кнопку **Создать образ**.

### {heading(Создание образа из файла)[id=iaas_image_manage_ui_create_from_file]}

<warn>

Для загрузки образа размером более 20 ГБ рекомендуется использовать клиент командной строки.

</warn>

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Образы**.
1. Нажмите кнопку **Создать**.

   <info>

   Если {ifdef(box, pg)}на {var(sys3)}{/ifdef}{ifndef(box, pg)}в {var(sys3_go)}{/ifndef} нет созданных образов, название кнопки — **Создать образ**.

   </info>
   
1. Задайте параметры образа:

   * **Источник** — источник, из которого будет создан образ. Выберите вариант **Файл**.
   * **Выберите файл** — файл с расширением `.raw`.

      <warn>

      Используйте образы для облака. Пример списка образов доступен на странице [Ubuntu Cloud Images](https://cloud-images.ubuntu.com/).

      </warn>

   * **Название образа** — название образа диска.

1. Нажмите кнопку **Создать образ**.

### {heading(Удаление образа)[id=iaas_image_manage_ui_delete]}

<!--- #todo на раздел есть ссылка в Руководстве администратора Private Cloud. -->

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Образы**.
1. Установите флажки для образов, которые необходимо удалить.
1. Нажмите кнопку **Удалить** над списком образов.
1. Подтвердите удаление.

### {heading(Выдача доступа к образам другим проектам)[id=iaas_image_manage_ui_granting_access]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Образы**.
1. Нажмите на значок **•••** справа от названия образа и выберите пункт **Поделиться образом**.
1. Выберите один из вариантов **Мои проекты** или **Другие проекты**, затем укажите необходимые проекты, которым нужно выдать доступ к образу.

<warn>

Проектам, которым выдан доступ, в разделе **Облачные вычисления** → **Образы** появится приглашение добавить образ к проекту.

</warn>

## {heading(OpenStack CLI)[id=iaas_image_manage_openstack_cli]}

### {heading(Просмотр списка образов)[id=iaas_image_manage_openstack_cli_list]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../reference_cli_commands#cli_openstack_image_list)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.

### {heading(Управление образами)[id=iaas_image_manage_openstack_cli_management]}

Под управлением образами ВМ подразумеваются операции:

* Создание образа.
* Изменение параметров образа.
* Просмотр информации об образе.
* Удаление образа.
* Экспорт образа.
* Выдача доступа к образу другому проекту.

Чтобы управлять образами:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из раздела {ifdef(box, pg)}{linkto(../../reference_cli_commands#cli_openstack_image_manage)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.

{caption(Пример команды создания образа)[align=left;position=above]}
```console
$ openstack image create --disk-format raw --container-format bare --file /Users/username/Downloads/Fedora-Server-35-1.raw Fedora-Server-35-1
```
{/caption}

#### {heading(Выдача доступа к образу другому проекту)[id=iaas_image_manage_vkc_cli_share]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду выдачи доступа к образу другому проекту (подробнее — в разделе {ifdef(box, pg)}{linkto(../../reference_cli_commands#cli_openstack_image_share)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}).
1. В проекте, которому выдали доступ, в команду изменения параметров образа (подробнее — в разделе {ifdef(box, pg)}{linkto(../../reference_cli_commands#cli_openstack_image_share)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}) добавьте параметр `--accept <ИМЯ_ИЛИ_ID_ОБРАЗА>`.

{caption(Пример команды подтверждения добавления образа к проекту)[align=left;position=above]}
```console
$ openstack image set --accept test-image-for-share
```
{/caption}

#### {heading(Загрузка образа с поддержкой резервного копирования)[id=iaas_image_manage_vkc_cli_create_with_backup_func]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. В команду добавления образа (подробнее — в разделе {ifdef(box, pg)}{linkto(../../reference_cli_commands#cli_openstack_image_create)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}) добавьте параметры для работы с демоном `qemu-guest-agent`:

   ```console
   --property hw_qemu_guest_agent=yes
   --property os_require_quiesce=yes
   ```

{caption(Пример команды добавления образа)[align=left;position=above]}
```console
$ openstack image create --disk-format raw --container-format bare --file /Users/username/Downloads/Fedora-Server-35-1.raw --property hw_qemu_guest_agent=yes --property os_require_quiesce=yes Fedora-Server-35-1
```
{/caption}