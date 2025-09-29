# {heading(Журнал серийной консоли ВМ)[id=iaas_vm_manage_eventlog]}

Журнал серийной консоли сервера может быть полезен для получения информации о загрузке операционной системы или для определения причин каких-либо проблем.

Серийная консоль предоставляет удаленный доступ к серверу вне зависимости от состояния сети или операционной системы. Доступ осуществляется через систему VNC (Virtual Network Computing).

## {heading(Настройка серийной консоли)[id=iaas_vm_manage_eventlog_vnc]}

Чтобы настроить вывод логов в серийную консоль (на примере команд Linux):

<err>

Данная инструкция применяется только при использовании собственных образов.

</err>

1. Получите список доступных в системе COM-портов:

   ```console
   $ dmesg | grep ttyS
   ```

   {caption(Пример ожидаемого результата)[align=left;position=above]}
   ```console
   [0.883874] 00:04: ttyS0 at I/O 0x3f8 (irq = 4, base_baud = 115200) is a 16550A
   ```
   {/caption}

1. Добавьте в файл `/etc/default/grub` строку:

   ```sh
   GRUB_CMDLINE_LINUX="console=tty0 console=ttyS0,115200n8"
   ```
1. Обновите загрузчик `grub`:

   ```console
   $ sudo update-grub
   ```
   Если команда не найдена:

   1. Создайте файл `/usr/sbin/update-grub`:

      ```console
      $ sudo vim /usr/sbin/update-grub
      ```
   1. Заполните файл следующим содержимым:

      ```sh
      #!/bin/sh
      set -e
      exec grub-mkconfig -o /boot/grub/grub.cfg "$@"----
      ```
   1. Измените владельца файла и выдайте полные права на файл:

      ```console
      $ sudo chown root:root /usr/sbin/update-grub
      $ sudo chmod 755 /usr/sbin/update-grub
      ```

## {heading(Просмотр журнала)[id=iaas_vm_manage_eventlog_view]}

Чтобы просмотреть журнал серийной консоли, используйте один из интерфейсов:

* Портал самообслуживания.
* OpenStack CLI.

### {heading(Портал самообслуживания)[id=iaas_vm_manage_eventlog_ui]}

Чтобы перейти в журнал серийной консоли ВМ:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Виртуальные машины**.
1. Нажмите на имя ВМ.
1. Перейдите на вкладку **Логи**.

### {heading(OpenStack CLI)[id=iaas_vm_manage_eventlog_cli]}

Чтобы отобразить записи журнала серийной консоли ВМ:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../../prerequisites#prerequisites_openstack_cli)[text=Подготовка к работе]}).
1. Выполните команду из раздела {ifdef(box, pg)}{linkto(../../../../reference_cli_commands#cli_openstack_console_log_show)[text=%text]}{/ifdef}{ifndef(box, pg)}{linkto(../../../../reference_cli_commands_cert#reference_cli_commands_cert)[text=%text]}{/ifndef}.

{caption(Пример команды получения журнала)[align=left;position=above]}
```console
$ openstack console log show server-name
```
{/caption}