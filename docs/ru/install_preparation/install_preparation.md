# {heading(Подготовка окружения)[id=install_preparation]}

<!--- //WARNING: Перед подготовкой окружения ознакомьтесь с материалами, описанными в разделе <<ta_teaching>>. -->

## {heading(Подготовка сетевого ландшафта)[id=install_preparation_network_landscape]}

Перед установкой {var(sys2)} необходимо создать сети с IP-адресами согласно паспорту проекта ({linkto(#tab_network_landscape)[text=таблица%number]}).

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
|DNS, NTP, LDAP/AD
|1500
|10 Гбит/с

|`Private API Loopbacks`
|Нет
|Нет
|1500
|10 Гбит/с

|`Public API Transport (Portal)`
|Пользователям, Администраторам
|Нет
|1500
|10 Гбит/с

|`Public API Loopbacks`
|Пользователям, Администраторам
|Нет
|1500
|10 Гбит/с

|`K8s Internal Pods`
|Нет
|Нет
|1450
|—

|`K8s Internal Servicess`
|Нет
|Нет
|1450
|—

|`Cloud External`
|Пользователям, Администраторам
|DNS, NTP, Public API Loopbacks, доверенные внутренние ресурсы. Опционально. Например, прокси-сервера, корпоративные репозитории, API-ресурсы и прочее.
|1500
|10 Гбит/с

|`Сeph External`
|Нет
|Нет
|9050
|10 Гбит/с

|`Сeph Internal`
|Нет
|Нет
|9050
|10 Гбит/с
|===
{/caption}

<warn>

Для сетей `K8s Internal Pods` и `K8s Internal Servicess` необходимо только зарезервировать IP-адреса.

</warn>

### {heading(Описание сетей)[id=install_preparation_network]}

`Management` — сеть для внутреннего взаимодействия компонентов {var(sys2)}. Подключается на каждом хосте инфраструктуры облака. Используется для работы администраторов и управления через веб-интерфейс и SSH. Служит для подключения к вспомогательным, сетевым сервисам (DNS, NTP, AD/LDAP и прочее), а также как next-hop для BGP-анонсов. Конечным пользователям доступ к этой сети не предоставляется.

`Private API Loopbacks` — сеть для доступа компонентов к API. Указывается три BGP IP. Не маршрутизируется в корпоративную сеть.

`Public API Transport` — транспортная сеть для Public API Loopbacks. Сеть для взаимодействия проекта {var(sys2)} с пользователем. Тут находится точка входа для пользователей (UI и API), через которую он управляет своим проектом. Для организации точки входа пользователей выделяются три BGP IP через сеть `Public API Loopbacks`.

`Public API Loopbacks` — сеть для доступа пользователей к порталу самообслуживания и API. Указывается три BGP IP.

`K8s Internal Pods/Services` — внутренняя сеть Kubernetes. Используется для назначения сетей для подов и сервисов кластера Kubernetes.

`Cloud External` — сеть для внешних интерфейсов ВМ (корпоративная сеть). Используется для взаимодействия пользователей со своими ВМ и подобными развёрнутыми ресурсами в {var(sys3)}. К сети необходим доступ базовым, корпоративным, сетевым ресурсам (DNS, NTP, прокси-сервера, репозитории и прочее).

`Сeph External` — сеть для доступа к данным СХД/Ceph. Высокопроизводительная сеть для взаимодействия серверов `Controllers` и `Compute` с серверами `Storage` — то есть через данную сеть ВМ в Compute получают доступ к виртуальным дискам на `Storage`. Именно из-за объёма информации данная сеть вынесена в отдельную, в ней добавлена скорость и увеличен MTU.

`Сeph Internal` — кластерная сеть Ceph. Используется для синхронизации распределенных данных кластера Ceph между собой. Имеет высокие требования к стабильности и времени отклика, поэтому для обеспечения большей надёжности вынесена в отдельную сеть.

### {heading(Сетевая составляющая каждой роли)[id=install_preparation_network_role]}

* Deploy:

   * `Management`.

* Controlplane:

   * `Management`.
   * `Management` (дополнительная).
   * `Private API Loopbacks`.
   * `Public API Transport (Portal)`.
   * `Public API Loopbacks`.
   * `Kubernetes Internal Pods`
   * `Kubernetes Internal Services`
   * `Cloud External`.
   * `Ceph External`.

* Network:

   * `Management`.
   * `Cloud External`.

* Compute:

   * `Management`.
   * `Cloud External`.
   * `Ceph External`.

* Compute High IOPS:

   * `Management`.
   * `Cloud External`.
   * `Ceph External`.

* Ceph:

   * `Management`.
   * `Ceph External`.
   * `Ceph Internal`.

* Route Server (RS):

   * `Management`.

* Logging/Monitoring:

   * `Management`.

### {heading(Сетевые доступы)[id=install_preparation_network_accesses]}

Обеспечьте доступ из сети `Management` до следующих сервисов:

* DNS.
* AD/LDAP.
* NTP.
* SMTP.

Обеспечьте доступ из сети `Cloud External` в сеть `Public API Loopbacks` по следующим портам:

* `80`.
* `443`.
{ifdef(box)}
* `5010`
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
|1×Xeon Gold
|2×480ГБ SSD + 2×1ТБ SSD
|2×10Гб/с LACP

|Compute node High IOPS
|Физический
|1
|128
|2×Xeon E5-2620v2
|2×480ГБ SSD + 2×Single 960GB NVME
|6×10Гб/с LACP
|===
{/caption}

<warn>

Для работы без серверов `Route Server` сконфигурируйте сетевые BGP-коммутаторы. На них настройте BGP-соседство, чтобы был разрешён приём BGP-анонсов для сетевых префиксов и номеров AS, поступающих с адресов `Controller`.

</warn>

## {heading(Установка и настройка ОС)[id=install_preparation_os]}

Установите РЕД ОС 7.3c на все хосты через `IPMI` или `PXE` и настройте сетевые интерфейсы, исходя из списка раздела {linkto(#install_preparation_network_role)[text=%text]}. На каждом хосте должен быть только один основной шлюз из сети `Management` (кроме хостов `Controlplane`, в которых основной шлюз из сети Public API Transport (Portal)).

<err>

Все интерфейсы, на которые подана одна и та же сеть, должны иметь одинаковые имена. Например, если на сервере `cpn001` на интерфейс `eth0` подана сеть `Management`, то и на всех серверах сеть `Management` должна быть подана на интерфейс `eth0`.

</err>

<err>

Далее в примерах и конфигурациях указаны физические сетевые интерфейсы вида `ethX`. В инсталляциях рекомендуется использовать агрегирование каналов (`bond`) и разделение сетевых интерфейсов по разным VLAN через Trunk. Итоговый вид интерфейсов — `bond0.<VLAN-ID>` (например, `bond0.4002`, `bond0.4003`, …).

</err>

### {heading(Имена хостов)[id=install_preparation_name_host]}

Имена хостов, на которых производится установка, будут использоваться в качестве DNS-имен этих хостов. Имена должны соответствовать следующим требованиям:

* Содержат не более 63-х символов.
* Содержат только строчные буквы, цифры, '-' и '.'.
* Начинаются с буквы или цифры.
* Заканчиваются буквой или цифрой.

{caption(Пример на первом узле Controlplane)[align=left;position=above]}
```bash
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

Сеть настраивается средствами пакета network-scripts для ОС Linux согласно **Паспорту проекта**.

<err>

Сервисы `NetworkManager` и `systemd-networkd` не поддерживаются {var(sys5)} и будут отключены в процессе установки. Чтобы не потерять сетевую доступность во время установки {var(sys2)}, заранее остановите и выгрузите сервисы.

</err>

### {heading(Рекомендации по разбивке дисков)[id=install_preparation_disk]}

Необходимо обеспечить отказоустойчивость диска с ОС при помощи RAID1 или LVM mirror учитывая следующие рекомендации:

* На диске создается 1 раздел с максимально доступным объёмом, монтируется в /.
* Swap отключен.

## {heading(Отключение SELinux)[id=install_preparation_selinux]}

Необходимо отключить SELinux на всех серверах. Для этого откройте файл конфигурации SELinux для редактирования и задайте параметру `SELINUX` значение `disabled`:

```bash
$ sudo vi /etc/selinux/config
...
SELINUX=disabled
...
```
Перезапустите ОС командой `sudo reboot` и дождитесь загрузки ОС для продолжения установки.

## {heading(Отключение firewalld)[id=install_preparation_firewalld]}

Необходимо отключить firewalld, так как он приводит к конфликтам с `iptables`. Для этого сначала необходимо остановить firewalld, а затем отключить:

```bash
$ sudo systemctl disable --now firewalld
```

## {heading(Создание учётной записи)[id=superadmin_creating]}

<info>

Для установки {var(sys2)} через Ansible на всех хостах создайте пользователя с правами беспарольного `sudo`.

</info>

Выполните следующие действия (на примере пользователя `redos`):

1. Создайте нового пользователя:

   ```bash
   $ sudo useradd redos -c "Ansible User" --create-home
   ```

1. Задайте сложный пароль:

   ```bash
   $ sudo passwd redos
   ```

1. Настройте возможность выполнения команд через `sudo` без пароля:

   ```bash
   $ sudo bash -c 'echo "redos ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers.d/91-redos-user'
   $ sudo chmod 400 /etc/sudoers.d/91-redos-user
   ```

Произведите указанные шаги на всех нодах {var(sys2)}.

## {heading(Создание учётной записи)[id=install_preparation_account_node]}

1. Настройте беспарольный доступ для выбранного пользователя с помощью SSH-ключа с деплой-ноды на все серверы {var(sys2)}:

   ```bash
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

   ```bash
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

```bash
$ echo $LANG
en_US.UTF-8
```

Если ответ отличается от `en_US.UTF-8`, измените их на необходимые:

```bash
$ echo $LANG
ru_RU.utf-8
$ export LANG=en_US.utf-8
```

<info>

При подключении по SSH региональные настройки рабочей станции администратора наследуются на сервер. Учитывайте это при работе с деплой-нодой.

</info>

```bash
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

## {heading(Рекомендации для автоматической установки ОС)[id=install_preparation_recommendations]}

Для автоматической установки ОС можете использовать следующую конфигурацию Kickstart.

{caption(Пример конфигурации для автоматической установки ОС)[align=left;position=above]}
```bash
install

url --url=http://your_provision_server/cblr/links/redos-MUROM-7.3-20230724.0/

lang en_US.UTF-8
keyboard us
timezone --utc Europe/Moscow
eula --agreed
skipx
text
reboot

rootpw XXyour_root_passwordXX

firewall --disabled
selinux --disabled
authconfig --enableshadow --passalgo=sha512 --enableldap --enableldapauth --enableldaptls --enablecache --kickstart
network --hostname=XXchangemeXX.private.infra.devmail.ru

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

1. Выполните все пункты из чек-листа, приведенного в {linkto(#tab_install_check_lists)[text=таблице %number]}.
1. Если какая-либо проверка не будет успешной, исправьте все возникшие ошибки перед продолжением установки {var(sys2)}. В противном случае правильная работа инсталлятора и/или {var(sys2)} не гарантируется.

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
|Сетевая связность в сетях `Сeph External` от Compute-серверов до Ceph-нод предоставлена и протестирована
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

  ```bash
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

  ```bash
  $ systemctl list-units --failed
  ```
|Исполнитель
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|<!--- В ТАБЛИЦЕ НЕ РАБОТАЮТ ПУСТЫЕ ЯЧЕЙКИ  --->
|===
{/caption}