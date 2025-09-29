# {appendix-heading(Диски и образы)[id=reference_faq_iaas_vm_volume;position=prefix]}

## {appendix-heading(Как увеличить диск)[id=reference_faq_iaas_vm_volume_zoom_size;position=prefix]}

Порядок действий для увеличения размера диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_resize#iaas_volume_resize)[text=%text]}.

## {appendix-heading(Как уменьшить диск)[id=reference_faq_iaas_vm_volume_down_size;position=prefix]}

В Портале самообслуживания нельзя уменьшить размер диска, поскольку это может негативно сказаться на работе файловой системы и целостности находящихся в ней данных. Таким образом, можно только увеличить размер диска.

## {appendix-heading(Как удалить диск)[id=reference_faq_iaas_vm_volume_delete;position=prefix]}

Порядок действий для удаления диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_delete#iaas_volume_delete)[text=%text]}.

## {appendix-heading(Почему мой диск медленно работает)[id=reference_faq_iaas_vm_volume_slow_work;position=prefix]}

На производительность работы диска могут влиять различные факторы, такие как: фоновые процессы операционной системы, механизмы работы резервного копирования и запущенное стороннее ПО.

Если сторонние факторы отсутствуют, но диск продолжает работать на неудовлетворительной скорости, необходимо собрать статистику его производительности с помощью `disk utilization` от утилиты `iostat` или `load average` от утилиты `top`.

{ifndef(cer)}
Для увеличения производительности диска можно увеличить его размер (подробнее — в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_resize#iaas_volume_resize)[text=%text]}) или сменить его тип (подробнее — в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_convert#iaas_volume_convert)[text=%text]}).
{/ifndef}

{ifdef(cer)}
Для увеличения производительности диска можно увеличить его размер (подробнее — в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_resize#iaas_volume_resize)[text=%text]}) или сменить его тип.
{/ifdef}

## {appendix-heading(Как загрузить свой образ ОС)[id=reference_faq_iaas_vm_volume_os;position=prefix]}

Порядок действий для загрузки образа в Портал самообслуживания приведен в разделе {linkto(../../iaas_main/iaas_image_manage#iaas_image_manage)[text=%text]}.

## {appendix-heading(Не могу добавить образ с Windows 8/10)[id=reference_faq_iaas_vm_volume_not_windows;position=prefix]}

Клиентские операционные системы семейства Windows, такие, как Windows 7/8/10, невозможно использовать в {var(sys6)}. Это ограничение установлено для всех проектов и оно не может быть снято.

<!--- //#todo Уточнить наличие ограничения в частном облаке -->

## {appendix-heading(Как поменять корневой диск ВМ)[id=reference_faq_iaas_vm_volume_change_root;position=prefix]}

Порядок действий для замены корневого (root) диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_change_root#iaas_volume_snapshot_ui_create)[text=%text]}.

{ifndef(cer)}

## {appendix-heading(Как создать снимок диска)[id=reference_faq_iaas_vm_volume_snapshot_vkc_ui_create;position=prefix]}

Порядок действий для создания снимка диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_snapshot#iaas_volume_snapshot_ui_create)[text=%text]}.

## {appendix-heading(Как восстановить диск и ВМ из снимка диска)[id=reference_faq_iaas_vm_volume_recover_volume;position=prefix]}

Порядок действий для восстановления диска из снимка диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_snapshot#iaas_volume_snapshot_ui_recovery_from_the_disc_image)[text=%text;position=prefix]}.

Порядок действий для восстановления ВМ из снимка диска приведен в разделе {linkto(../../iaas_main/iaas_volume/iaas_volume_snapshot#iaas_volume_snapshot_ui_vm_recovery)[text=%text;position=prefix]}.
{/ifndef}