# {heading(Миграция ВМ Hyper-V на {var(sys4)})[id=iaas_vm_migrate_hyperv]}

Перед миграцией ВМ следует выполнить подготовительные действия, направленные на обеспечение функциональностью имеющийся виртуальный сервер.

Перед миграцией ВМ убедитесь, что следующие требования соблюдены:

* Операционная система имеет 64-битную архитектуру.
* ВМ использует BIOS.
* Текущий пользователь обладает правами администратора.
* ВМ имеет хотя бы один подключенный диск.

<info>

Для миграции ВМ с эмуляцией UEFI перенесите данные на новую ВМ Hyper-V с эмуляцией BIOS.

</info>

Чтобы выполнить миграцию ВМ из Hyper-V на {var(sys4)}:

1. {linkto(#iaas_vm_migrate_hyperv_step_1)[text=%text]}.
1. {linkto(#iaas_vm_migrate_hyperv_step_2)[text=%text]}.
1. {linkto(#iaas_vm_migrate_hyperv_step_3)[text=%text]}.
1. {linkto(#iaas_vm_migrate_hyperv_step_4)[text=%text]}.
1. {linkto(#iaas_vm_migrate_hyperv_step_5)[text=%text]}.

<!--- //#todo попробовать на работающем Hyper-V, когда будет возможность -->

<!--- // тестировалось в паблике (разворачивалась ВМ с Windows Server), но не получилось — после активации Hyper-V по инструкции (https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/quick-start/enable-hyper-v) отдельного приложения не появилось (для создания ВМ https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/quick-start/quick-create-virtual-machine) -->

## {heading(Шаг 1. Установите драйвер virtio)[id=iaas_vm_migrate_hyperv_step_1]}

1. Скачайте драйвер virtio в существующую ВМ:

   * [Драйверы для Windows](https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/archive-virtio/virtio-win-0.1.171-1/).
   * [Драйверы для Linux](https://www.linux-kvm.org/page/Virtio).

1. Установите скачанные драйверы:

   * [Инструкция по установке для Windows](https://www.linux-kvm.org/page/WindowsGuestDrivers/Download_Drivers).
   * [Инструкция по установке для Linux](https://www.linux-kvm.org/page/Virtio).

      <warn>

      В некоторых случаях, при невозможности автоматической установки драйверов, может потребоваться их ручное добавление и установка драйверов из загруженного пакета драйверов virtio.

      </warn>

1. Установите гостевой агент QEMU Guest Agent. Используется установщик, соответствующий архитектуре имеющейся ВМ.
1. Для Windows добавьте драйверы в системный реестр:

   1. Скачайте файл [Virtio Registry File](http://migration.platform9.com.s3-us-west-1.amazonaws.com/virtio.reg) на ВМ.
   1. Откройте редактор реестра Windows и импортируйте скачанный файл.

## {heading(Шаг 2. Экспортируйте ВМ)[id=iaas_vm_migrate_hyperv_step_2]}

1. Остановите ВМ (подробнее — в [официальной документации](https://learn.microsoft.com/en-us/powershell/module/hyper-v/stop-vm?view=windowsserver2019-ps)).
1. Экспортируйте ВМ из Hyper-V (подробнее — в [официальной документации](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/deploy/export-and-import-virtual-machines#export-a-virtual-machine)).

   <warn>

   В указанную директорию сохранится диск ВМ в формате VHDX.

   </warn>

## {heading(Шаг 3. Скопируйте VHDX-диск на хост, где установлен OpenStack Client)[id=iaas_vm_migrate_hyperv_step_3]}

Скопируйте файл с расширением `.vhdx` на любой узел с OpenStack CLI.

## {heading(Шаг 4. Импортируйте VHDX-диск через OpenStack Client в хранилище образов)[id=iaas_vm_migrate_hyperv_step_4]}

Для загрузки образа ВМ рекомендуется использовать OpenStack CLI, чтобы избежать возможных ошибок обработки веб-интерфейсом файлов большого размера:

```console
$ openstack image create --private --container-format bare --disk-format vhdx --file <ПУТЬ_ДО_ФАЙЛА.vhdx> --property hw_qemu_guest_agent=yes --property os_require_quiesce=yes new-image-name-for-magrated-vm
```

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

## {heading(Шаг 5. Создайте ВМ на основе загруженного образа)[id=iaas_vm_migrate_hyperv_step_5]}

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