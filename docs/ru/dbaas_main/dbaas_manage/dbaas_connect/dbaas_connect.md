# {heading(Подключение к БД из приложений)[id=dbaas_connect]}

1. Выполните подготовительные операции (подробнее — в разделе {linkto(../../../prerequisites#prerequisites_vkc_ui)[text=Подготовка к работе с Порталом самообслуживания]}).
1. Перейдите в раздел **Базы данных** → **Инстансы баз данных**.
1. В списке инстансов БД откройте настройки нужной БД, нажав на ее имя:

   * На вкладке **Информация** приведен внешний IP-адрес.
   * На вкладке **Пользователи** приведено название БД и имя ее пользователя.

<err>

Пароль пользователя БД задается при создании БД (подробнее — в разделе {linkto(../dbaas_create#dbaas_create_vkc_ui_instance)[text=%text]}). Возможность восстановления пароля не предусмотрена.

</err>

{ifdef(box)}
## {heading(PostgreSQL)[id=dbaas_connect_psql]}
{/ifdef}

{ifdef(pg)}
## {heading(PostgreSQL, Postgres Pro Standard, Postgres Pro Enterprise)[id=dbaas_connect_psql]}
{/ifdef}

### {heading(PHP)[id=dbaas_connect_php]}

```php
$conn = pg_connect("host=<IP> dbname=<DATABASE> user=<USERNAME> password=<PASSWORD>");
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Python)[id=dbaas_connect_python]}

```python
import psycopg2

conn = psycopg2.connect("host=<IP> dbname=<DATABASE> user=<USERNAME> password=<PASSWORD>")
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Ruby)[id=dbaas_connect_ruby]}

```ruby
require "postgres"

conn = PGconn.connect(:host => '<IP>', :dbname => '<DATABASE>', :user='<USERNAME>', :password => '<PASSWORD>')
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(JDBC)[id=dbaas_connect_jdbc]}

```java
Connection conn = DriverManager.getConnection("jdbc:postgresql://<IP>/<DATABASE>", "<USERNAME>", "<PASSWORD>");
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Node.js)[id=dbaas_connect_node]}

```js
var pg = require('pg');

var conn = new pg.Client("postgres://<USERNAME>:<PASSWORD>@<IP>/<DATABASE>");
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(ODBC)[id=dbaas_connect_odbc]}

```sh
Driver={PostgreSQL UNICODE}; Server="<IP>"; Port=5432; Database="<DATABASE>"; Uid="<USERNAME>"; Pwd="<PASSWORD>";
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Shell)[id=dbaas_connect_shell]}

```shell
psql -h <IP> -p 5432 -d <DATABASE> -U <USERNAME> -W
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.

## {heading(MySQL)[id=dbaas_connect_mysql]}

### {heading(PHP)[id=dbaas_connect_mysql_php]}

```php
$conn = mysqli_init();

mysqli_real_connect($conn, "<IP>", "<USERNAME>", "<PASSWORD>", "<DATABASE>", 3306);
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Python)[id=dbaas_connect_mysql_python]}

```python
import mysql.connector

conn = mysql.connector.connect(user="<USERNAME>", password="<PASSWORD>", host="<IP>", port=3306, database="<DATABASE>")
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Ruby)[id=dbaas_connect_mysql_ruby]}

```ruby
require "mysql2"

conn = Mysql2::Client.new(username: "<USERNAME>", password: "<PASSWORD>", database: "<DATABASE>", host: "<IP>", port: 3306)
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(JDBC)[id=dbaas_connect_mysql_jdbc]}

```java
Connection conn = DriverManager.getConnection("jdbc:mysql://<IP>:3306/<DATABASE>", "<USERNAME>", "<PASSWORD>");
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Node.js)[id=dbaas_connect_mysql_node]}

```js
var mysql = require('mysql')

var conn = mysql.createConnection({host: "<IP>", user: "<USERNAME>", password: "<PASSWORD>", database: "<DATABASE>", port: 3306});
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(ODBC)[id=dbaas_connect_mysql_odbc]}

```sh
DRIVER={MySQL ODBC 5.3 UNICODE Driver}; Server="<IP>"; Port=3306; Database="<DATABASE>"; Uid="<USERNAME>"; Pwd="<PASSWORD>";
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Shell)[id=dbaas_connect_mysql_shell]}

```shell
mysql -u <user> -h <IP> -P 3306 -D <DATABASE>
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.

## {heading(ClickHouse)[id=dbaas_connect_clickhouse]}

### {heading(PHP)[id=dbaas_connect_clickhouse_php]}

```php
composer require smi2/phpclickhouse

$config = [
    'host' => '<IP>',
    'port' => '8123',
    'username' => '<USERNAME>',
    'password' => '<PASSWORD>'
];
$db = new ClickHouseDB\Client($config);
$db->database('<DATABASE>');
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Python)[id=dbaas_connect_clickhouse_python]}

```python
from clickhouse_driver.connection import Connection

conn = Connection('<IP>', port=8123, database='<DATABASE>', user='<USERNAME>', password='<PASSWORD>')
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Ruby)[id=dbaas_connect_clickhouse_ruby]}

```ruby
require "clickhouse"

conn = Clickhouse::Connection.new :url => 'http://<IP>:8123', :database => '<DATABASE>', :username='<USERNAME>', :password => '<PASSWORD>')
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(JDBC)[id=dbaas_connect_clickhouse_jdbc]}

```java
import ru.yandex.clickhouse.ClickHouseDataSource;
import ru.yandex.clickhouse.settings.ClickHouseProperties;

ClickHouseProperties properties = new ClickHouseProperties().withCredentials(<USERNAME>, <PASSWORD>);
ClickHouseDataSource ds = new ClickHouseDataSource(String.format("jdbc:clickhouse://%s:%s/%s", <IP>, port, <DATABASE>), properties);
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Node.js)[id=dbaas_connect_clickhouse_node]}

```js
const { ClickHouse } = require('clickhouse');

const clickhouse = new ClickHouse({
 url: 'http://<IP>',
 port: 8123,
 database: '<DATABASE>',
 basicAuth: {
        username: '<USERNAME>',
        password: '<PASSWORD>',
    }
});
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(ODBC)[id=dbaas_connect_clickhouse_odbc]}

```sh
Driver={<PATH_OF_CLICKHOUSE_ODBC_SO>}; Server="<IP>"; Port=8123; Database="<DATABASE>"; Uid="<USERNAME>"; Pwd="<PASSWORD>";
```
Здесь:

* `<PATH_OF_CLICKHOUSE_ODBC_SO>` — путь до ODBC-драйвера ClickHouse.
* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Shell)[id=dbaas_connect_clickhouse_shell]}

```shell
clickhouse-client --host <IP> --database <DATABASE> --port 9000 --user <USERNAME> --ask-password
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.

## {heading(MongoDB)[id=dbaas_connect_mongodb]}

### {heading(PHP)[id=dbaas_connect_mongodb_php]}

```php
$manager = new MongoDB\Driver\Manager("mongodb://<IP>/<DATABASE>", array("username" => <USERNAME>, "password" => <PASSWORD>);
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Python)[id=dbaas_connect_mongodb_python]}

```python
from pymongo import MongoClient

client = MongoClient("mongodb://<USERNAME>:<PASSWORD>@<IP>")

db = client.<DATABASE>
```
Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(JDBC)[id=dbaas_connect_mongodb_jdbc]}

```java
MongoCredential credential = MongoCredential.createCredential(<USERNAME>, dbname, <PASSWORD>.toCharArray());

MongoClient mongoClient = new MongoClient(new ServerAddress(<IP>), Arrays.asList(credential));

MongoDatabase db = mongoClient.getDatabase(<DATABASE>);
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Node.js)[id=dbaas_connect_mongodb_node]}

```js
var MongoClient = require('mongodb').MongoClient;

++++
<!--- // Connect to the db -->
++++
MongoClient.connect("mongodb://<USERNAME>:<PASSWORD>@<IP>/<DATABASE>", function(err, db) {
    if(!err) {
        console.log("You are connected!");
    };
    db.close();
});
```

Здесь:

* `<IP>` — внутренний IP-адрес.
* `<DATABASE>` — название БД.
* `<USERNAME>` — имя пользователя БД.
* `<PASSWORD>` — пароль пользователя БД.

### {heading(Shell)[id=dbaas_connect_mongodb_shell]}

```shell
mongo --host <IP>:27017
```

Здесь `<IP>` — внутренний IP-адрес.

## {heading(Redis)[id=dbaas_connect_redis]}

### {heading(PHP)[id=dbaas_connect_redis_php]}

```php
require 'Predis/Autoloader.php';

Predis\Autoloader::register();

$client = new Predis\Client('tcp://<IP>:6379');
```
Здесь `<IP>` — внутренний IP-адрес.

### {heading(Python)[id=dbaas_connect_redis_python]}

```python
import redis

conn = redis.Redis(host='<IP>', port=6379, db=0)
```
Здесь `<IP>` — внутренний IP-адрес.

### {heading(Ruby)[id=dbaas_connect_redis_ruby]}

```ruby
require "redis"

conn = Redis.new(host: "<IP>", port: 6379, db: 0)
```

Здесь `<IP>` — внутренний IP-адрес.

### {heading(Node.js)[id=dbaas_connect_redis_node]}

```js
var redis = require("redis"),

client = redis.createClient(6379, "<IP>");
```
Здесь `<IP>` — внутренний IP-адрес.

### {heading(Java)[id=dbaas_connect_redis_java]}

```java
import redis.clients.jedis.Jedis;

Jedis jedis = new Jedis("<IP>");
```
Здесь `<IP>` — внутренний IP-адрес.

### {heading(Shell)[id=dbaas_connect_redis_shell]}

```shell
redis-cli -h <IP> -p 6379
```
Здесь `<IP>` — внутренний IP-адрес.
