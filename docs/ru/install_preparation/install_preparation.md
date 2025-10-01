# {heading(Подготовка окружения)[id=install_preparation]}

<err>

Перед подготовкой окружения ознакомьтесь с материалами, описанными в разделе {linkto(../ta_requirements#ta_requirements_education)[text=%text]}.

</err>

## {heading(Подготовка сетевого ландшафта)[id=install_preparation_network_landscape]}

Перед установкой {var(sys2)} необходимо создать сети с IP-адресами согласно паспорту проекта ({linkto(#tab_network_landscape)[text=таблица %number]}).

<info>

Сети `Cloud External Sprut`, `DNS Internal Sprut`, `DNS External Sprut`, `EPHN Internal Sprut`, `EPHN Exchange Sprut`, `Metadata Internal Sprut`, `Metadata Exchange Sprut` необходимы только при установке {var(sys2)} с SDN Sprut.

</info>

{ifdef(box)}

{caption(Таблица {counter(table)[id=numb_tab_network_landscape]} — Требования к сетевому ландшафту)[align=right;position=above;id=tab_network_landscape;number={const(numb_tab_network_landscape)}]}
[cols="3,2,2,2,2", options="header"]
|===
|Название
|Доступ из корп. сети
|Доступ в корп. сеть
|MTU
|Мин. пропускная способность

|`Management`
|Администраторам
|DNS, NTP, LDAP/AD, BGP
|1500
|10 Гбит/с

|`Private API Loopbacks`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`Public API Transport (Portal)`
|Пользователям, Администраторам
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`Public API Loopbacks`
|Пользователям, Администраторам
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`K8s Internal Pods`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`K8s Internal Servicess`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`Cloud External`
|Пользователям, Администраторам
|DNS, NTP, Public API Loopbacks, доверенные внутренние ресурсы. Опционально. Например, прокси-сервера, корпоративные репозитории, API-ресурсы и прочее
|1500
|10 Гбит/с

|`Cloud Provider Net X`
|Пользователям, Администраторам
|DNS, NTP, Public API Loopbacks, доверенные внутренние ресурсы. Опционально. Например, прокси-сервера, корпоративные репозитории, API-ресурсы и прочее
|1500
|10 Гбит/с

|`Сeph External`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|9050
|10 Гбит/с

|`Сeph Internal`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|9050
|10 Гбит/с

|`Cloud External Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`DNS Internal Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`DNS External Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`EPHN Internal Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`EPHN Exchange Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`Metadata Internal Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`Metadata Exchange Sprut`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`Octavia Management`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|===
{/caption}

<warn>

Для сетей `K8s Internal Pods`, `K8s Internal Servicess`, `Cloud External Sprut`, `DNS External Sprut`, `EPHN Exchange Sprut`, `Metadata Exchange Sprut` и `Octavia Management` необходимо только зарезервировать IP-адреса.

</warn>

{/ifdef}

{ifndef(box)}

{caption(Таблица {counter(table)[id=numb_tab_network_landscape]} — Требования к сетевому ландшафту)[align=right;position=above;id=tab_network_landscape;number={const(numb_tab_tab_network_landscape)}]}
[cols="3,2,2,2,2", options="header"]
|===
|Название
|Доступ из корп. сети
|Доступ в корп. сеть
|MTU
|Мин. пропускная способность

|`Management`
|Администраторам
|DNS, NTP, LDAP/AD
|1500
|10 Гбит/с

|`Private API Loopbacks`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`Public API Transport (Portal)`
|Пользователям, Администраторам
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`Public API Loopbacks`
|Пользователям, Администраторам
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`K8s Internal`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1450
| ![](../assets/no.svg "inline")

|`Cloud Tunnel`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|1500
|10 Гбит/с

|`Cloud External`
|Пользователям, Администраторам
|DNS, NTP, Public API Loopbacks, доверенные внутренние ресурсы. Опционально. Например, прокси-сервера, корпоративные репозитории, API-ресурсы и прочее
|1500
|10 Гбит/с

|`Storage External`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|9050
|10 Гбит/с

|`Storage Internal`
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|9050
|10 Гбит/с

|`IPMI`
|Администраторам
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
| ![](../assets/no.svg "inline")
|===
{/caption}

<warn>

Для сетей `K8s Internal` необходимо только зарезервировать IP-адреса.

</warn>

{/ifndef}

### {heading(Описание сетей)[id=install_preparation_network]}

`Management` — сеть для внутреннего взаимодействия компонентов {var(sys2)}. Подключается на каждом хосте инфраструктуры облака. Используется для работы администраторов и управления через веб-интерфейс и SSH. Служит для подключения к вспомогательным, сетевым сервисам (DNS, NTP, AD/LDAP и прочее), а также как next-hop для BGP-анонсов. Конечным пользователям доступ к этой сети не предоставляется.

{ifdef(box)}
`Private API Loopbacks` — сеть для доступа компонентов к API. Указывается три BGP IP. Не маршрутизируется в корпоративную сеть.
{/ifdef}

{ifndef(box)}
`Private API Loopbacks` — сеть для доступа компонентов к API. Пул loopback-адресов для межкомпонентного взаимодействия.
{/ifndef}

`Public API Transport` — транспортная сеть для Public API Loopbacks. Сеть для взаимодействия проекта {var(sys2)} с пользователем. Тут находится точка входа для пользователей (UI и API), через которую он управляет своим проектом. Для организации точки входа пользователей выделяются три BGP IP через сеть `Public API Loopbacks`.

`Public API Loopbacks` — сеть для доступа к Порталу самообслуживания и API. Доступ к `Public API Loopbacks` из `Cloud External` необходим для развертывания PaaS (БД, Kubernetes). Три IP анонсируются по протоколу BGP.

`K8s Internal Pods/Services` — внутренняя сеть Kubernetes. Используется для назначения сетей для подов и сервисов кластера Kubernetes.

{ifndef(box)}
`Cloud Tunnel` — транспортная сеть для VXLAN туннелей для внутреннего взаимодействия ВМ.
{/ifndef}

`Cloud External` — одна или несколько сетей для внешних интерфейсов ВМ (корпоративная сеть). Используется для взаимодействия пользователей со своими ВМ и подобными развёрнутыми ресурсами в {var(sys3)}. К сети необходим доступ базовым, корпоративным, сетевым ресурсам (DNS, NTP, прокси-сервера, репозитории и прочее). Для работы PaaS-сервисов необходим доступ из сети `Cloud External` в `Public API Loopbacks`. Если ВМ развернута во внутренней сети, необходимо использовать виртуальный роутер с NAT в сеть `Cloud External`. Конфликтуют с сетями `Cloud Provider Net X` и `Cloud 32 Net X`.

{ifdef(box)}
`Cloud Provider Net X` — сети для внешних интерфейсов ВМ (корпоративная сеть) с подключением к определённому проекту {var(sys2)}. Используется для взаимодействия пользователей с объектами виртуализации, например ВМ. К сети необходим доступ базовым, корпоративным, сетевым ресурсам (DNS, NTP, прокси-сервера, репозитории и прочее). Конфликтует с сетями `Cloud External`.

`Сeph External` — сеть для доступа к данным СХД/Ceph. Высокопроизводительная сеть для взаимодействия серверов `Controllers` и `Compute` с серверами `Storage` — то есть через данную сеть ВМ в Compute получают доступ к виртуальным дискам на `Storage`. Именно из-за объёма информации данная сеть вынесена в отдельную, в ней добавлена скорость и увеличен MTU.

`Сeph Internal` — кластерная сеть Ceph. Используется для синхронизации распределенных данных кластера Ceph между собой. Имеет высокие требования к стабильности и времени отклика, поэтому для обеспечения большей надёжности вынесена в отдельную сеть.

`Cloud External Sprut` — сеть для доступа через FIP для ВМ, располагаемых в SDN Sprut. Маршрутизация подсети в корпоративную сеть не требуется, но она не должна конфликтовать с другими подсетями в корпоративной сети.

`DNS Internal Sprut` — сеть для работы компонента Power DNS в SDN Sprut. Не машрутизируется и не конфликтует с корпоративной сетью.

`DNS External Sprut` — сеть для публикации ресурсов Power DNS во внешнюю сеть. Маршрутизация подсети в корпоративную сеть не требуется, но она не должна конфликтовать с другими подсетями в корпоративной сети.

`EPHN Internal Sprut` — сеть для работы компонента Ephemeral Network в SDN Sprut. Не машрутизируется и не конфликтует с корпоративной сетью.

`EPHN Exchange Sprut` — сеть для публикации ресурсов Ephemeral Network во внешнюю сеть. Маршрутизация подсети в корпоративную сеть не требуется, но она не должна конфликтовать с другими подсетями в корпоративной сети.

`Metadata Internal Sprut` — сеть для работы компонента Dynamic DHCP в SDN Sprut. Не машрутизируется и не конфликтует с корпоративной сетью.

`Metadata Exchange Sprut` — сеть для публикации ресурсов Dynamic DHCP во внешнюю сеть. Маршрутизация подсети в корпоративную сеть не требуется, но она не должна конфликтовать с другими подсетями в корпоративной сети.

`Octavia Management` — сеть для конфигурирования балансировщиков нагрузки Octavia. Маршрутизация подсети в корпоративную сеть не требуется, но она не должна конфликтовать с другими подсетями в корпоративной сети.
{/ifdef}

{ifndef(box)}
`Storage External` — сеть для доступа к подсистеме физического хранилища, подключаемого к {var(sys3)}. Именно из-за объёма информации данная сеть вынесена в отдельную, в ней добавлена скорость и увеличен MTU.

`Storage Internal` — транспортная сеть для подсистемы физического хранилища, подключаемого к {var(sys3)}. Имеет высокие требования к стабильности и времени отклика, поэтому для обеспечения большей надёжности вынесена в отдельную сеть.

`IPMI` — сеть для обслуживания платформы Администраторами {var(sys2)}. Используется для подключения к физическому оборудованию инсталляции платформы по IPMI.
{/ifndef}

### {heading(Сетевая составляющая каждой роли)[id=install_preparation_network_role]}

* Deploy:

   * `Management`.

* Controlplane:

   * `Management`.
   * `Management` (дополнительная).
   * `Private API Loopbacks`.
   * `Public API Transport (Portal)`.
   * `Public API Loopbacks`.
   * `Kubernetes Internal Pods`.
   * `Kubernetes Internal Services`.
   * `Cloud External`.
   * `Cloud Provider Net X`.
   * `Cloud External Sprut`.
   * `DNS Internal Sprut`.
   * `DNS External Sprut`.
   * `EPHN Internal Sprut`.
   * `EPHN Exchange Sprut`.
   * `Metadata Internal Sprut`.
   * `Metadata Exchange Sprut`.
   * `Octavia Management`.
   {ifdef(box)}
   * `Ceph External`.
   {/ifdef}
   {ifndef(box)}
   * `Storage External`.
   {/ifndef}

* Network:

   * `Management`.
   * `Cloud External`.

* Compute:

   * `Management`.
   * `Cloud External`.
   {ifdef(box)}
   * `Ceph External`.
   {/ifdef}
   {ifndef(box)}
   * `Storage External`.
   {/ifndef}

* Compute High IOPS:

   * `Management`.
   * `Cloud External`.
   {ifdef(box)}
   * `Ceph External`.
   {/ifdef}
   {ifndef(box)}
   * `Storage External`.
   {/ifndef}
   {ifdef(box)}

* Ceph:

   * `Management`.
   * `Ceph External`.
   * `Ceph Internal`.
   {/ifdef}
   {ifndef(box)}

* Storage:

   * `Management`.
   * `Storage External`.
   * `Storage Internal`.
   {/ifndef}

* Route Server (RS):

   * `Management`.

* Logging/Monitoring:

   * `Management`.

### {heading(Сетевые доступы)[id=install_preparation_network_accesses]}

Обеспечьте доступ из сети `Management` до следующих сервисов:

* DNS — доступ по портам `TCP/53` и `UDP/53`.
* LDAP — доступ по портам `TCP/389`, `TCP/636` и `UDP/123`.
* NTP — доступ по портам `TCP/123` и `UDP/123`.
* SMTP — `TCP/25`, `TCP/465`, `TCP/587`.
* S3 — `TCP/80`, `TCP/443`.

Обеспечьте доступ из сети `Cloud External` (напрямую или с использованием  виртуального роутера с NAT), `Cloud Privader Net` или `Cloud 32 DMZ` в сеть `Public API Loopbacks` по следующим портам:

* `TCP/80`, `TCP/443` — веб-интерфейсы и эндпоинты API {var(sys2)}, репозиторий пакетов.
{ifdef(box)}
* `5010` — репозиторий образов Docker.
* `ICMP` — протокол для диагностики и обмена служебными сообщениями.
{/ifdef}

Для использования корпоративного BGP-оборудования откройте порт `179`/TCP от серверов `Controller` до BGP-коммутаторов и обратно через сеть `Management`.

## {heading(Подготовка оборудования)[id=install_preparation_equipment]}

Выполните подготовку оборудования согласно требованиям, описанным в {linkto(#tab_preparation_equipment)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_preparation_equipment]} — Минимальные требования к оборудованию)[align=right;position=above;id=tab_preparation_equipment;number={const(numb_tab_preparation_equipment)}]}
[cols="3,2,1,1,2,2,2", options="header"]
|===
|Серверная роль
|Физический сервер/ВМ
|Кол-во серверов
|RAM (ГБ)
|CPU (кол-во/модель/частота/кол-во ядер)
|Storage (кол-во/тип/размер)
|Сетевые интерфейсы (кол-во/протокол/скорость)

|Deploy
|Физический или ВМ
|1
|8
|1×Xeon Gold
|2×480ГБ SSD + 2×1ТБ SSD
|2×10Гб/с LACP

|Controller node
|Физический
|3
|128
|2×Xeon Gold
|2×480ГБ SSD
|4×10Гб/с LACP

|Network
|Физический
|1
|32
|1×Xeon Gold
|2×480ГБ SSD
|2×10Гб/с LACP

|Compute node
|Физический
|1
|1024
|2×Xeon Gold
|2×480ГБ SSD
|4×10Гб/с LACP

|Ceph
|Физический
|3
|128
|2×Xeon Silver
|2×480ГБ SSD + 2×960ГБ SSD
|4×10Гб/с LACP

|Route Server (RS)
|Физический или ВМ
|1
|8
|1×Xeon Silver
|2×480ГБ SSD
|2×10Гб/с LACP

|Monitoring-Logging
|Физический или ВМ
|1
|128
|2×Xeon Gold
|2×480ГБ SSD + 2×1ТБ SSD
|2×10Гб/с LACP

|Compute node High IOPS
|Физический
|1
|128
|2×Xeon Gold
|2×480ГБ SSD + 2×Single 960GB NVME
|6×10Гб/с LACP

|EventHouse
|Физический
|0
|64
|2×Xeon Gold
|2×480ГБ SSD + 2×960ГБ SSD
|2×10Гб/с LACP
|===
{/caption}

<warn>

Для работы без серверов `Route Server` сконфигурируйте сетевые BGP-коммутаторы. На них настройте BGP-соседство, чтобы был разрешён приём BGP-анонсов для сетевых префиксов и номеров AS, поступающих с адресов `Controller`.

</warn>

## {heading(Установка и настройка ОС)[id=install_preparation_os]}

Установите РЕД ОС версии redos-MUROM-7.3-20231219.2, сертифицированную ФСТЭК, на все хосты через `IPMI` или `PXE` и настройте сетевые интерфейсы, исходя из списка раздела {linkto(#install_preparation_network_role)[text=%text]}. На каждом хосте должен быть только один основной шлюз из сети `Management` (кроме хостов `Controlplane`, в которых основной шлюз из сети Public API Transport (Portal)).

<err>

Все интерфейсы, на которые подана одна и та же сеть, должны иметь одинаковые имена. Например, если на сервере `cpn001` на интерфейс `eth0` подана сеть `Management`, то и на всех серверах сеть `Management` должна быть подана на интерфейс `eth0`.

</err>

<warn>

Далее в примерах и в конфигурациях указаны физические сетевые интерфейсы вида `ethX`. Однако, в инсталляциях рекомендуется использовать агрегирование каналов (`bond`) и разделение сетевых интерфейсов по разным VLAN через Trunk. В итоге интерфейсы имеют вид `bond0.<VLAN-ID>` (например, `bond0.4002`, `bond0.4003`, …).

</warn>

### {heading(Имена хостов)[id=install_preparation_name_host]}

Имена хостов, на которых производится установка, будут использоваться в качестве DNS-имён этих хостов. Имена должны соответствовать следующим требованиям:

* Содержат не более 63-х символов.
* Содержат только строчные буквы, цифры, `-` и `.`.
* Начинаются с буквы или цифры.
* Заканчиваются буквой или цифрой.

{caption(Пример на первом узле Controlplane)[align=left;position=above]}
```console
$ hostname
cpn001.private.infra.devmail.ru
$ nslookup cpn001
Server:  127.0.0.53
Address: 127.0.0.53#53

Name: cpn001.private.infra.devmail.ru
Address: 10.30.3.11
$ nslookup cpn001.private.infra.devmail.ru
Server:  127.0.0.53
Address: 127.0.0.53#53

Name: cpn001.private.infra.devmail.ru
Address: 10.30.3.11
```
{/caption}

<err>

При несоблюдении данных требований установка {var(sys2)} будет невозможна.

</err>

### {heading(Настройка сети)[id=install_preparation_settings]}

Сеть настраивается средствами пакета `network-scripts` для ОС Linux согласно **Паспорту проекта**.

<err>

Сервисы `NetworkManager` и `systemd-networkd` не поддерживаются {var(sys5)} и будут отключены в процессе установки. Чтобы не потерять сетевую доступность во время установки {var(sys2)}, заранее остановите и выгрузите сервисы.

</err>

### {heading(Рекомендации по разбивке дисков)[id=install_preparation_disk]}

Необходимо обеспечить отказоустойчивость диска с ОС при помощи RAID1 или LVM-mirror учитывая следующие рекомендации:

* На диске создается 1 раздел с максимально доступным объёмом, монтируется в `/`.
* Swap отключён.

## {heading(Отключение SELinux)[id=install_preparation_selinux]}

Отключите SELinux на всех серверах:

1. Откройте файл конфигурации SELinux для редактирования и задайте параметру `SELINUX` значение `disabled`:

   ```console
   $ sudo vi /etc/selinux/config
   ...
   SELINUX=disabled
   ...
   ```
1. Перезапустите ОС командой `sudo reboot` и дождитесь загрузки ОС для продолжения установки.

## {heading(Отключение firewalld)[id=install_preparation_firewalld]}

Отключите firewalld, так как он приводит к конфликтам с `iptables`.

Перед отключением, остановите firewalld:

```console
$ sudo systemctl disable --now firewalld
```

## {heading(Создание учётной записи)[id=superadmin_creating]}

<info>

Для установки {var(sys2)} через Ansible на всех хостах создайте пользователя с правами беспарольного `sudo`.

</info>

На всех узлах {var(sys2)} выполните следующие действия (на примере пользователя `redos`):

1. Создайте нового пользователя:

   ```console
   $ sudo useradd redos -c "Ansible User" --create-home
   ```

1. Задайте сложный пароль:

   ```console
   $ sudo passwd redos

1. Настройте возможность выполнения команд через `sudo` без пароля:

   ```console
   $ sudo bash -c 'echo "redos ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers.d/91-redos-user'
   $ sudo chmod 400 /etc/sudoers.d/91-redos-user
   ```

## {heading(Настройка доступа по SSH)[id=superadmin_ssh]}

1. Настройте беспарольный доступ для выбранного пользователя с помощью SSH-ключа с деплой-ноды на все серверы {var(sys2)}:

   ```console
   $ sudo -u redos bash
   $ cd ~
   $ mkdir ~/.ssh
   $ ssh-keygen -t rsa -q -N ""
   $ cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys
   $ vi ~/.ssh/config
   Host *
     User redos
     StrictHostKeyChecking=no
     UserKnownHostsFile=/dev/null
     LogLevel=error
   $ chmod 600 ~/.ssh/config
   $ ssh-copy-id cpn001
   $ ssh-copy-id cpn002
   $ ssh-copy-id ...
   ```
1. Проверьте правильность настройки: с деплой-ноды запросите ID пользователя каждого сервера. Ожидаемый ответ от каждого сервера: `uid=0(root) gid=0(root) groups=0(root)`:

   ```console
   $ ssh network1 sudo id
   uid=0(root) gid=0(root) groups=0(root)
   $ ssh cpn001 sudo id
   uid=0(root) gid=0(root) groups=0(root)
   $ ssh cpn002 sudo id
   uid=0(root) gid=0(root) groups=0(root)
   ...
   ```

## {heading(Региональные настройки)[id=install_preparation_region]}

Проверьте региональные настройки на деплой-ноде:

```console
$ echo $LANG
en_US.UTF-8
```

Если ответ отличается от `en_US.UTF-8`, измените их на необходимые:

```console
$ echo $LANG
ru_RU.utf-8
$ export LANG=en_US.utf-8
```

<warn>

При работе с деплой-нодой учитывайте, что при подключении по SSH региональные настройки рабочей станции администратора наследуются на сервер.

</warn>

{caption(Пример наследования региональных настроек)[align=left;position=above]}
```console
[admin]$ echo $LANG
en_US.utf-8
[admin]$ ssh redos@deploy001
[redos@deploy001 ~]$ echo $LANG
en_US.utf-8
[redos@deploy001 ~]$ ls 1
ls: cannot access '1': No such file or directory
[redos@deploy001 ~]$ exit
[admin]$ export LANG=ru_RU.utf-8
[admin]$ echo $LANG
ru_RU.utf-8
[admin]$ ssh redos@deploy001
[redos@deploy001 ~]$ echo $LANG
ru_RU.utf-8
[redos@deploy001 ~]$ ls 1
ls: невозможно получить доступ к '1': No such file or directory
[redos@deploy001 ~]$ exit
```
{/caption}

## {heading(Установка бэкенда для сервиса Glance)[id=NEED_ID_HEADING]}

В качестве хранилища образов ВМ для сервиса Glance могут использоваться:

* {linkto(#glance_ceph)[text=%text]} (используется по умолчанию).
* {linkto(#glance_minio)[text=%text]}.
* {linkto(#glance_s3)[text=%text]}.

### {heading(Ceph)[id=glance_ceph]}

В файле `minimal.yml` указано значение переменной `glance_type_store` — тип хранилища `rbd`.

{caption(Пример фрагмента файла `minimal.yml`)[align=left;position=above]}
```console
vars:
...
glance_type_store: rbd
...
```
{/caption}

### {heading(MINIO)[id=glance_minio]}

В файле `minimal.yml` укажите значение переменной `glance_type_store` — тип хранилища `s3`.

{caption(Пример фрагмента файла `minimal.yml`)[align=left;position=above]}
```console
vars:
...
glance_type_store: s3
...
```
{/caption}

### {heading(Cloud Storage от VK или сторонний S3)[id=glance_s3]}

Выполните подготовительные действия:

1. Создайте бакеты для постоянных и временных образов с правами на чтение и запись.
1. Получите ключи доступа пользователя к бакетам Access key и Secret key.

   <warn>

   Подробнее о работе с бакетами Cloud Storage — в Руководстве администратора Cloud Storage.

   О работе с бакетами стороннего S3 — в документации соответствующего сервиса.

   </warn>

В файле `minimal.yml` укажите значения переменных:

* `glance_type_store` — тип хранилища `s3`.
* `glance_s3_bucket_name` — имя бакета для образов Glance.
* `glance_s3fs_bucket` — имя бакета для временных образов Glance.
* `glance_s3_key_access` — Access key для доступа к S3 основного бакета хранения образов.
* `glance_s3_key_secret` — Secret key для доступа к S3 основного бакета хранения образов.
* `glance_s3_tmp_key_access` — Access key для доступа к S3 временного бакета хранения образов.
* `glance_s3_tmp_key_secret` — Secret key для доступа к S3 временного бакета хранения образов.

{caption(Пример фрагмента файла `minimal.yml`)[align=left;position=above]}
```console
vars:
...
glance_type_store: s3
glance_s3_bucket_name: glance
glance_s3fs_bucket: glance-tmp
...

vault:
...
glance_s3_key_access: "<KEY_ACCESS>"
glance_s3_key_secret: "<KEY_SECRET>"
glance_s3_tmp_key_access: "<TMP_KEY_ACCESS>"
glance_s3_tmp_key_secret: "<TMP_KEY_SECRET>"
...
```
{/caption}

## {heading(Рекомендации для автоматической установки ОС)[id=install_preparation_recommendations]}

Для автоматической установки ОС можете использовать следующую конфигурацию Kickstart.

{caption(Пример конфигурации для автоматической установки ОС)[align=left;position=above]}
```console
install

url --url=http://your_provision_server/cblr/links/redos-MUROM-7.3-20230724.0/

lang en_US.UTF-8
keyboard us
timezone --utc Europe/Moscow
eula --agreed
skipx
text
reboot

rootpw <YOUR_ROOT_PASSWORD>

firewall --disabled
selinux --disabled
authconfig --enableshadow --passalgo=sha512 --enableldap --enableldapauth --enableldaptls --enablecache --kickstart
network --hostname=<CHANGEME>.private.infra.devmail.ru

bootloader --location=mbr
zerombr
clearpart --all --initlabel
bootloader --location=mbr --driveorder=sda --append="crashkernel=auto panic=10 ixgbe.allow_unsupported_sfp=1 net.ifnames=0 selinux=0 LANG=en_US.UTF-8 processor.max_cstate=0 intel_idle.max_cstate=0 idle=poll"

#Disk partitioning information
ignoredisk --only-use=sda
part /boot --asprimary --fstype ext4 --size=2048
part swap  --asprimary --size=8192
part /     --asprimary --fstype ext4 --size=1 --grow

%packages
# ==== OsProfile "vkpc_redos" packages section
@core
-ntp
chrony
tcpdump
nmap
vim-common
vim-minimal
vim-enhanced
bind-utils
rsync
wget
dmidecode
NetworkManager
grub2-redos-theme
dhcp-client
microcode_ctl
%end

%pre
# Setting system state to "INSTALLING"
wget -O/dev/null --header='Content-Type: application/json' --post-data='{ "state" : "installing" }' http://<IP>/api/v1/discover/kcn002.private.infra.devmail.ru/state || true
curl -so /dev/null -X POST -H 'Content-Type: application/json' -d '{ "state" : "installing" }' http://<IP>/api/v1/discover/kcn002.private.infra.devmail.ru/state || true

# Reducing RAID disk load
sysctl -w dev.raid.speed_limit_max=1000
%end

# ==== OsProfile "vkpc_redos" pre section
%pre

/sbin/wipefs -af /dev/sd*

%end

# ==== OsProfile "vkpc_redos" post section
%post

sed -i -e 's/\(^SELINUX=\).*$/\1disabled/' /etc/selinux/config

useradd -m <USERNAME>
echo "<USERNAME> ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/99-<USERNAME>-user
mkdir -p /home/<USERNAME>/.ssh
echo 'ssh-rsa AAAAB3N4n2dZ5fZZooIXo...rRXu2SAUK5t' >> /home/<USERNAME>/.ssh/authorized_keys
echo 'ssh-rsa AAAAB3NzaC1yc2EAAAADA...r9DiHmRrn0=' >> /home/<USERNAME>//.ssh/authorized_keys

chown -R <USERNAME>. /home/<USERNAME>
chmod 600 /home/<USERNAME>/.ssh/authorized_keys

systemctl enable NetworkManager
systemctl disable systemd-fsck-root.service

%end
```
{/caption}

## {heading(Предстартовая проверка)[id=install_preparation_check]}

Для предстартовой проверки:

1. Проверьте состояние инсталляции:

   * На всех хостах платформы развёрнута ОС с корректно настроенным сетевым доступом:

      * Между хостами.
      * До DNS-серверов.
      * До NTP-серверов.
      * До AD/LDAP-серверов.
      * До SMTP-серверов.

   * Отсутствуют неисправности в оборудовании.

1. Выполните все пункты из чек-листа, приведённого в таблице 3.
1. Если какая-либо проверка не будет успешной, исправьте все возникшие ошибки перед продолжением установки {var(sys2)}. В противном случае правильная работа инсталлятора и/или {var(sys2)} не гарантируется.

<!--- // вроде подразумевался только этот чек-лист (а не все из паспорта проекта), #todo но чуть позже уточнить повторно -->

<!--- // (НКС) Тут более технический чек-лист — чтобы Инженер проверил параметры системы (роуты, доступы и прочее). В Паспорте более организационный - чтобы руководитель проверил Инженера (шаги разворота, бумажки и прочее). В целом они про одно и тоже, но под разным раскрытием. После правки коммент можно удалить -->

{caption(Таблица {counter(table)[id=numb_tab_install_check_lists]} — Чек-лист предстартовой проверки)[align=right;position=above;id=tab_install_check_lists;number={const(numb_tab_install_check_lists)}]}
[cols="^1,5,1,1,3,2,2,3", options="header"]
|===
|№
|Требование
|№ пункта Техпаспорта
|Статус
|Комментарий
|Проверяющая сторона
|Проверку выполнил
|Действия для проверки

|1
|Беспарольный SSH-доступ от деплой-ноды до всех серверов в `Management` сети предоставлен и протестирован
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|В случае отсутствия SSH-доступа до любого из серверов {var(sys2)} установка завершится с ошибкой
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|2
|Сетевая связность в сетях `Сeph External` от Compute-серверов до Ceph-узлов предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|3
|Сетевая связность между всеми серверами по сети `Management` предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|4
|Сетевая связность от всех серверов до DNS-сервера через сеть `Management` предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|5
|Сетевая связность от Compute-серверов до DNS-сервера через сеть `Cloud External` предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|6
|Сетевая связность от всех серверов до NTP сервера через сети `Management` предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|7
|Сетевая связность от Compute-серверов до NTP сервера через сети `Cloud External` предоставлена и протестирована
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|8
|Доменные имена занесены в DNS-записи и протестированы
|2.5b
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|9
|SSL сертификаты, RSA ключи и, опционально, CA получены
|3.1
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|10
|Скорость передачи данных между серверами протестирована и соответствует пропускной способности сети
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Проверка с помощью утилиты `iperf`
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|11
|MTU в различных сетях настроен корректно
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Проверка с помощью команды:

```console
$ ping -M do -s <MTU> -c1 <IP>
```
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|12
|На дисках серверов отсутствуют ошибки
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|13
|Доступ серверов к хранилищу S3 (при наличии) предоставлен и протестирован
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->

|14
|В чистой установке ОС нет ошибок сервисов, или они не влияют на установку и работу {var(sys2)}
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|Проверка с помощью команды:

```console
$ systemctl list-units --failed
```
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|===
{/caption}