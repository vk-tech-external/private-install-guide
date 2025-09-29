# {heading(Просмотр журнала событий)[id=mal_logaas_event_log_display]}

{var(sys1)} с помощью сервиса Cloud Logging ведет журнал событий следующих объектов виртуализации:

* Кластеров Kubernetes, на которых установлен аддон Fluent Bit. Информация об установке аддона приведена в разделе {linkto(../../../k8s_main/k8s_manage/k8s_manage_addon#k8s_manage_addon_setting_install_fluent_bit)[text=%text]}.

* Виртуальных машин, на которых установлен агент Fluent Bit. Информация о настройке агента приведена в разделе {linkto(../../../iaas_main/iaas_vm/iaas_vm_manage/iaas_vm_manage_eventlist#iaas_vm_manage_eventlist)[text=%text]}.

* Баз данных следующих типов:

   * PostgreSQL.

   {ifdef(pg)}
   * Postgres Pro Standard.
   * Postgres Pro Enterprise.
   {/ifdef}

   * ClickHouse.

Чтобы посмотреть журнал событий в Портале самообслуживания:

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе]}).
1. Перейдите в раздел **Мониторинг** → **Логирование**.

Чтобы посмотреть подробную информацию по событию, нажмите на запись в таблице журнала.

Чтобы обновить журнал событий, нажмите кнопку **Обновить**.

Чтобы скачать журнал событий одним файлом, нажмите кнопку **Скачать**.

<info>

Файл может содержать до 1000 записей.

</info>