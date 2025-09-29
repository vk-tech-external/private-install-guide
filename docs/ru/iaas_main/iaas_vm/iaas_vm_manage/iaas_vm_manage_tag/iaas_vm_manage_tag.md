# {heading(Управление тегами ВМ)[id=iaas_vm_manage_tag]}

К ВМ можно добавлять теги — произвольные сочетания символов, позволяющие индексировать и фильтровать ВМ.

{ifndef(cer)}
Чтобы управлять тегами ВМ, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

## {heading(Портал самообслуживания)[id=iaas_vm_manage_tag_ui]}

{/ifndef}

{ifdef(cer)}
Чтобы управлять тегами ВМ, используйте Портал самообслуживания.
{/ifdef}

{ifndef(cer)}
### {heading(Применение тега к ВМ)[id=iaas_vm_manage_tag_apply]}
{/ifndef}

{ifdef(cer)}
## {heading(Применение тега к ВМ)[id=iaas_vm_manage_tag_apply]}
{/ifdef}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.
1. Нажмите на значок **•••** справа от названия ВМ.
1. Выберите существующие теги с помощью флажков или нажмите **Создать новый тег**.
1. Введите название тега и выберите его цвет.
1. Нажмите кнопку **Добавить тег**.

{ifndef(cer)}
### {heading(Поиск ВМ по тегам)[id=iaas_vm_manage_tag_search_vm]}
{/ifndef}

{ifdef(cer)}
## {heading(Поиск ВМ по тегам)[id=iaas_vm_manage_tag_search_vm]}
{/ifdef}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.
1. Нажмите на поле **Поиск по инстансам**.
1. Установите флажки для тегов, по которым необходимо выполнить поиск.

{ifndef(cer)}
## {heading(OpenStack CLI)[id=iaas_vm_manage_tag_cli]}

Чтобы добавить новые и управлять существующими тегами:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команды из разделов:

   * {linkto(../../../../reference_cli_commands#cli_nova_server_tag_add)[text=%text]}.
   * {linkto(../../../../reference_cli_commands#cli_nova_server_tag_list)[text=%text]}.
   * {linkto(../../../../reference_cli_commands#cli_nova_server_tag_delete)[text=%text]}.
   * {linkto(../../../../reference_cli_commands#cli_nova_server_tag_delete_all)[text=%text]}.

{caption(Пример команды добавления тега)[align=left;position=above]}
```console
$ nova server-tag-add server-name tag-name
```
{/caption}

{/ifndef}