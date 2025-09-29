# {heading(Миграция ВМ VMware на {var(sys4)})[id=iaas_vm_migrate_vmware]}

Миграция ВМ на базе ОС семейства Windows и Linux осуществляется по-разному.

Перед миграцией ВМ убедитесь, что следующие требования соблюдены:

* Операционная система имеет 64-битную архитектуру.
* ВМ использует BIOS.
* Текущий пользователь обладает правами администратора.
* ВМ имеет хотя бы один подключенный диск.

<info>

Для миграции ВМ с эмуляцией UEFI перенесите данные на новую ВМ VMware с эмуляцией BIOS.

</info>

<!--- //#todo попробовать выгрузить образ на VMware, когда будет подходящее ПО -->

## {heading(Миграция ВМ для ОС семейства Linux)[id=vm_migrate_vmware_linux]}

Чтобы выполнить миграцию ВМ для ОС семейства Linux:

1. {linkto(#vm_migrate_vmware_linux_step_1)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_2)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_3)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_4)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_5)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_6)[text=%text]}.
1. {linkto(#vm_migrate_vmware_linux_step_7)[text=%text]}.

### {heading(Шаг 1. Проверьте поддержку драйвера virtio)[id=vm_migrate_vmware_linux_step_1]}

Чтобы проверить поддержку драйвера virtio:

1. Проверьте поддержку драйвера virtio ядром ОС:
   
   ```console
   $ grep -i virtio/boot/config-$(uname -r)
   ```

   {caption(Пример ожидаемого результата проверки)[align=left;position=above]}

   ```console
   CONFIG_VIRTIO_VSOCKETS=m
   CONFIG_VIRTIO_VSOCKETS_COMMON=m
   CONFIG_SCSI_VIRTIO=m
   CONFIG_VIRTIO_NET=m
   CONFIG_VIRTIO_CONSOLE=m
   CONFIG_HW_RANDOM_VIRTIO=m
   CONFIG_DRM_VIRTIO=m
   CONFIG_VIRTIO=m
   ```
   {/caption}

   <warn>

   Значение `y` параметров `CONFIG_VIRTIO_BLK` и `CONFIG_VIRTIO_NET` означает, что драйвер virtio включен — перейдите к {linkto(#vm_migrate_vmware_linux_step_3)[text=шагу 3]}. При значении `m` продолжите выполнение инструкции.

   </warn>

1. Проверьте наличие драйвера virtio во временной файловой системе `initramfs` или `initrd`:

   ```console
   $ lsinitrd/boot/initramfs-$(uname -r).img | grep virtio
   ```

   Убедитесь, что `initramfs` содержит драйвер `virtio_blk` и зависимости `virtio.ko`, `virtio_pci.ko` и `virtio_ring.ko`. Вы можете импортировать пользовательские образы в OpenStack.

   <err>

   Если `initramfs` не содержит драйвера virtio (вывод команды `lsinitrd/boot/initramfs-$(uname -r).img | grep virtio` пустой), перед импортом пользовательских образов в OpenStack восстановите временную файловую систему ({linkto(#vm_migrate_vmware_linux_step_2)[text=шаг 2]}).

   </err>

### {heading(Шаг 2. Восстановите временную файловую систему)[id=vm_migrate_vmware_linux_step_2]}

Если результат проверки показывает, что ядро операционной системы поддерживает драйвер virtio, но временная файловая система `initramfs` или `initrd` не содержит драйвера virtio, восстановите временную файловую систему.

Далее рассмотрены команды восстановления для ОС CentOS и подобных.

{caption(CentOS или Red Hat Enterprise Linux 5)[align=left;position=above]}
```console
$ mkinitrd -f --allow-missing --with=xen-vbd --preload=xen-vbd --with=xen-platform-pci --preload=xen-platform-pci --with=virtio_blk --preload=virtio_blk --with=virtio_pci --preload=virtio_pci --with=virtio_console --preload=virtio_console
```
{/caption}

{caption(CentOS или Red Hat Enterprise Linux 6/7)[align=left;position=above]}
```console
$ mkinitrd -f --allow-missing --with=xen-blkfront --preload=xen-blkfront --with=virtio_blk --preload=virtio_blk --with=virtio_pci --preload=virtio_pci --with=virtio_console --preload=virtio_console /boot/initramfs-$(uname -r).img $(uname -r)
```
{/caption}

После восстановления проверьте наличие драйвера virtio с помощью команды:

```console
$ lsinitrd/boot/initramfs-$(uname -r).img | grep virtio
```

### {heading(Шаг 3. Установите гостевой агент QEMU Guest Agent и Cloud-Init)[id=vm_migrate_vmware_linux_step_3]}

```console
$ yum install -y qemu-guest-agent cloud-init && systemctl enable --now qemu-guest-agent
```

### {heading(Шаг 4. Удалите VMware Tools)[id=vm_migrate_vmware_linux_step_4]}

Запустите файл удаления VMware Tools:

```console
/usr/bin/vmware-uninstall-tools.pl
```

### {heading(Шаг 5. Остановите ВМ и экспортируйте ее как шаблон в формате OVF)[id=vm_migrate_vmware_linux_step_5]}

1. Остановите ВМ (подробнее — в [официальной документации](https://docs.vmware.com/en/VMware-vSphere/7.0/com.vmware.vsphere.vm_admin.doc/GUID-F82BDBDA-FA12-4A11-B481-2D009FC07FE6.html)).
1. Выполните шаги инструкции по экспорту OVF шаблона (подробнее — в [официальной документации](https://docs.vmware.com/en/VMware-vSphere/7.0/com.vmware.vsphere.vm_admin.doc/GUID-B05A4E9F-DD21-4397-95A1-00125AFDA9C8.html)).

В результате успешного экспорта выполняется скачивание нескольких файлов с разными расширениями. Потребуется файл с расширением `.vmdk`.

### {heading(Шаг 6. Скопируйте VMDK-диск на хост, где установлен OpenStack Client)[id=vm_migrate_vmware_linux_step_6]}

Скопируйте скачанный файл с расширением `.vmdk` на любой узел с OpenStack CLI.

### {heading(Шаг 7. Импортируйте VMDK-диск через OpenStack Client в хранилище образов)[id=vm_migrate_vmware_linux_step_7]}

Для загрузки образа ВМ рекомендуется использовать OpenStack CLI, чтобы избежать возможных ошибок обработки веб-интерфейсом файлов большого размера:

{caption(Пример команды импорта образа в хранилище образов)[align=left;position=above]}

```console
$ openstack image create --private --container-format bare --disk-format vmdk --file migrate-vm-to-openstack-wv-1.vmdk --property hw_qemu_guest_agent=yes --property os_require_quiesce=yes new-image-name-for-magrated-vm
```
{/caption}

{caption(Пример импорта образа)[align=left;position=above]}

```console
[cpn003: centos] openstack image create --private --container-format bare --disk-format vmdk --file centos-for-migrate.vmdk --property hw_qemu_guest_ag ent=yes --property os_require_quiesce=yes centos-for-migrate
+------------------+-----------------------------------------------------------------+
| Field            | Value                                                           |
+------------------+-----------------------------------------------------------------+
| checksum         | 4891747a5292f9436dc58b79b77735eb                                |
| container_format | bare                                                            |
| created_at       | 2022-10-20T13:39:05Z                                            |
| disk_format      | vmdk                                                            |
| file             | /v2/images/0d7add15-b96a-4431-a2a7-a9e2427425e1/file            |
| id               | 0d7add15-b96a-4431-a2a7-a9e2427425e1                            |
| min_disk         | 0                                                               |
| min_ram          | 0                                                               |
| name             | centos-for-migrate                                              |
| owner            | e01b26b84caa463f9c1691720fba5d53                                |
| properties       | direct_url='rbd://5456e034-c7a6-4a7d-af66-1e95be8e50b1/glance-  |
|                  | images/0d7add15-b96a-4431-a2a7-a9e2427425e1/snap',              |
|                  | hw_qemu_guest_agent='yes', locations='[{u'url':                 |
|                  | u'rbd://5456e034-c7a6-4a7d-af66-1e95be8e50b1/glance-images/     |
|                  | 0d7add15-b96a-4431-a2a7-a9e2427425e1/snap', u'metadata': {}}]', |
|                  | os_require_quiesce='yes'                                        |
| protected        | False                                                           |
| schema           | /v2/schemas/image                                               |
| size             | 10737418240                                                     |
| status           | active                                                          |
| tags             |                                                                 |
| updated_at       | 2022-10-20T13:43:05Z                                            |
| virtual_size     | None                                                            |
| visibility       | private                                                         |
+------------------+-----------------------------------------------------------------+
```
{/caption}

Проверьте, что образ загружен:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Облачные вычисления** → **Образы**.
1. Убедитесь, что загруженному образу соответствуют название и ID образа.

### {heading(Шаг 8. Создайте ВМ на основе загруженного образа)[id=vm_migrate_vmware_linux_step_8]}

Создайте ВМ на основе загруженного образа (подробнее — в разделе {linkto(../../../iaas_main/iaas_vm/iaas_vm_create#iaas_vm_create_vkc_ui)[text=Создание ВМ]}).

<err>

Размер диска должен быть не менее того, что был указан при создании ВМ на VMware.

</err>

Проверьте, что ВМ запустилась и работает:

```console
CentOS Linux 7 (Core)
Kernel 3.10.0-1160.45.1.el7.×86_64 on an ×86_64

centos-basic-1-1-10gb login: root
Password:
Last login: Fri Oct 21 06:34:17 on tty1
[root@centos-basic-1-1-10gb ~]# cat /etc/centos-release
CentOS Linux release 7.9.2009 (Core)
[root@centos-basic-1-1-10gb ~]# _
```

## {heading(Миграция ВМ для ОС семейства Windows)[id=vm_migrate_vmware_win]}

Чтобы выполнить миграцию ВМ для ОС семейства Windows:

1. {linkto(#vm_migrate_vmware_win_step_1)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_2)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_3)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_4)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_5)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_6)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_7)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_8)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_9)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_10)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_11)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_12)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_13)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_14)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_15)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_16)[text=%text]}.
1. {linkto(#vm_migrate_vmware_win_step_17)[text=%text]}.

### {heading(Шаг 1. Удалите VMware Tools и установите Cloudbase-Init)[id=vm_migrate_vmware_win_step_1]}

1. Удалите VMware Tools, если он установлен (подробнее — в [официальной документации](https://docs.vmware.com/en/VMware-Workstation-Player-for-Windows/15.0/com.vmware.player.win.using.doc/GUID-6F7BE33A-3B8A-4C57-9C35-656CE05BE22D.html)).
1. Скачайте Cloudbase-Init по [ссылке](https://cloudbase.it/downloads/CloudbaseInitSetup_Stable_x64.msi).
1. Установите Cloudbase-Init. Пройдите по всем шагам установки по умолчанию.

### {heading(Шаг 2. Остановите ВМ и экспортируйте ее как шаблон в формате OVF)[id=vm_migrate_vmware_win_step_2]}

1. Остановите ВМ (подробнее — в [официальной документации](https://docs.vmware.com/en/VMware-vSphere/7.0/com.vmware.vsphere.vm_admin.doc/GUID-F82BDBDA-FA12-4A11-B481-2D009FC07FE6.html)).
1. Выполните шаги инструкции по экспорту OVF шаблона (подробнее — в [официальной документации](https://docs.vmware.com/en/VMware-vSphere/7.0/com.vmware.vsphere.vm_admin.doc/GUID-B05A4E9F-DD21-4397-95A1-00125AFDA9C8.html)).

В результате успешного экспорта выполняется скачивание нескольких файлов с разными расширениями. Потребуется файл с расширением `.vmdk`.

### {heading(Шаг 3. Скопируйте VMDK-диск на хост, где установлен OpenStack Client)[id=vm_migrate_vmware_win_step_3]}

Скопируйте файл с расширением `.vmdk` на любой узел с OpenStack CLI.

### {heading(Шаг 4. Сконвертируйте VMDK-файл в формат RAW)[id=vm_migrate_vmware_win_step_4]}

Сконвертируйте файл с расширением `.vmdk` в формат RAW:

```console
$ qemu-img convert -f vmdk -O raw migrate-vm-to-openstack-wv-1.vmdk migrate-vm-to-openstack-wv-1.raw
```

### {heading(Шаг 5. Создайте образ на основе файла в формате RAW)[id=vm_migrate_vmware_win_step_5]}

Создайте образ для OpenStack на основе сконвертированного образа:

```console
$ openstack image create --disk-format raw --file migrate-vm-to-openstack-wv-1.raw win8-image
```

### {heading(Шаг 6. Создайте загрузочный диск)[id=vm_migrate_vmware_win_step_6]}

Создайте загрузочный диск из образа Windows:

```console
$ openstack volume create --image win8-image --size <РАЗМЕР_ЗАГРУЗОЧНОГО_ДИСКА_В_ГБ> win8-volume
```

### {heading(Шаг 7. Скачайте ISO-образ с драйверами virtio на хост, где установлен OpenStack Client)[id=vm_migrate_vmware_win_step_7]}

ISO-образ с драйверами virtio нужен для запуска мигрированной ВМ. Чтобы скачать ISO-образ, перейдите по ссылке **Stable virtio-win ISO** из файла [README.md](https://github.com/virtio-win/virtio-win-pkg-scripts/blob/master/README.md).

### {heading(Шаг 8. Создайте образ virtio из ISO-файла)[id=vm_migrate_vmware_win_step_8]}

```console
$ openstack image create --private --container-format bare --disk-format iso --file <ИМЯ_ФАЙЛА_НА_ЛОКАЛЬНОМ_ДИСКЕ>.iso virtio-img
```

### {heading(Шаг 9. Создайте диск из образа virtio)[id=vm_migrate_vmware_win_step_9]}

```console
$ openstack volume create --image virtio-img --size 1 virtio-volume-drivers
```

### {heading(Шаг 10. Запустите ВМ)[id=vm_migrate_vmware_win_step_10]}

Запустите ВМ, у которой первым устройством типа `CD-ROM` будет ISO-файл с драйверами virtio, а вторым устройством — созданный ранее диск из загруженного образа Windows, выполнив команду:

```console
$ nova boot --flavor Basic-1-1 --nic net-id=<NETWORK_ID> --block-device id=<VOLUME_ID_FOR_VIRTIO_VOLUME_DRIVERS>,source=volume,dest=volume,bus=ide,device=/dev/vdb,size=1,type=cdrom,bootindex=1 --block-device source=volume,id=<VOLUME_ID_FOR_WIN8_VOLUME>,dest=volume,bus=virtio,device=/dev/vda,size=35,bootindex=0 win8-migrate-from-vmware
```

<err>

Запишите имя сервера `win8-migrate-from-vmware` для выполнения последующих действий инструкции.

</err>

### {heading(Шаг 11. Настройте ВМ после режима восстановления)[id=vm_migrate_vmware_win_step_11]}

После запуска ВМ перейдите в консоль. Windows будет пытаться запуститься 1-2 раза, при этом будет выкидывать BSOD («синий экран смерти»), после чего перейдет в режим восстановления.

1. Выберите раскладку клавиатуры.
1. В окне **Выбор действия** выберите пункт **Поиск и устранение неисправностей**.
1. Откройте командную строку.
1. Проверьте список доступных дисков. Временно установите драйвер virtio, чтобы получить доступ до дисков ВМ:
   
   ```console
   X:\windows\system32>wmic logicaldisk get caption
   Caption
   D:
   X:

   X:\windows\system32>drvload D:\viostor\2k16\amd64\viostor.inf
   DrvLoad: Успешно загружен D:\viostor\2k16\amd64\viostor.inf.

   X:\windows\system32>wmic logicaldisk get caption
   Caption
   C:
   D:
   E:
   X:
   ```

1. Установите драйвера viostor, viorng и netkvm:

   {caption(Команды для установки драйверов viostor, viorng и netkvm)[align=left;position=above]}
   ```console
   $ dism /image:e:\ /add-driver /driver/d:\viostor\2k16\amd64\viostor.inf
   $ dism /image:e:\ /add-driver /driver/d:\viorng\2k16\amd64\viorng.inf
   $ dism /image:e:\ /add-driver /driver/d:\netKVM\2k16\amd64\netkvm.inf
   ```
   {/caption}

1. Выйдите из консоли, выполнив команду `exit`. При выборе действия нажмите кнопку **Продолжить**. Windows-инстанс успешно запустится.
1. Авторизуйтесь под своей учетной записью. Если возникают ошибки неправильных данных учетной записи, раскладки и др., попробуйте войти еще раз через несколько минут.

### {heading(Шаг 12. Установите virtio)[id=vm_migrate_vmware_win_step_12]}

1. Через консоль ВМ перейдите в ISO-диск c virtio.
1. Выберите установку `virtio-win-gt-x64` — запустится стандартный установщик.
1. Через диспетчер устройств проверьте, что диск и сетевая карта работают на драйвере virtio ({linkto(#pic_iaas_vm_migrate_vmware_import_win_virtio_install_check)[text=рисунок %number]}).

   {caption(Рисунок {counter(pic)[id=numb_pic_iaas_vm_migrate_vmware_import_win_virtio_install_check]} — Проверка работы диска и сетевой карты)[align=center;position=under;id=pic_iaas_vm_migrate_vmware_import_win_virtio_install_check;number={const(numb_pic_iaas_vm_migrate_vmware_import_win_virtio_install_check)}]}
   ![Проверка работы диска и сетевой карты](assets/iaas_vm_migrate_vmware_import_win_virtio_install_check.png){params[width=50%]}
   {/caption}

### {heading(Шаг 13. Остановите ВМ)[id=vm_migrate_vmware_win_step_13]}

Используйте имя сервера, записанное на шаге запуска ВМ:

```console
$ openstack server stop win8-migrate-from-vmware
```

### {heading(Шаг 14. Отключите ISO-диск от инстанса)[id=vm_migrate_vmware_win_step_14]}

```console
$ nova volume-detach <VM_NAME_OR_ID> <VOLUME_ID_FOR_VIRTIO_VOLUME_DRIVERS>
```

или

```console
$ openstack server remove volume <VM_NAME_OR_ID> <VOLUME_ID_FOR_VIRTIO_VOLUME_DRIVERS>
```

### {heading(Шаг 15. Склонируйте основной диск Windows)[id=vm_migrate_vmware_win_step_15]}

```console
$ openstack volume create --source <VOLUME_ID_FOR_WIN8_MIGRATE_FROM_VMWARE> win8-volume-clone
```

### {heading(Шаг 16. Создайте публичный образ из клона основного диска Windows)[id=vm_migrate_vmware_win_step_16]}

```console
$ openstack image create --container-format bare --disk-format raw --volume win8-volume-clone –public --property os_type='windows' --property os_version='8.1' –property hw_qemu_guest_agent='true' win8-bios
```

Дождитесь создания образа.

### {heading(Шаг 17. Создайте ВМ)[id=vm_migrate_vmware_win_step_17]}

Создайте ВМ на основе образа и проверьте ее работоспособность.

<warn>

Дополнительная информация приведена в [официальной документации VMware](https://docs.vmware.com/en/VMware-vSphere/7.0/com.vmware.vsphere.vcenterhost.doc/GUID-FE2B516E-7366-4978-B75C-64BF0AC676EB.html).

</warn>