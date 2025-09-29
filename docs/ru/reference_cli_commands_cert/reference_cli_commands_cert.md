# {appendix-heading(CLI-команды {var(sys2_go)})[id=reference_cli_commands_cert;position=prefix]}

Для управления {var(sys5_go)} с помощью OpenStack CLI выполните подготовительные операции из раздела {linkto(../prerequisites#prerequisites_openstack_cli)[text=%text]}, и выполните команды, приведенные ниже.

## {appendix-heading(Встроенная справка по командам)[id=cli_help;position=prefix]}

```console
# openstack help <КОМАНДА>
```

Здесь `<КОМАНДА>` — команда, по которой необходимо получить справку.

## {appendix-heading(Список доступных команд)[id=cli_command_list;position=prefix]}

```console
# openstack [--version] [-v | -q] [--log-file LOG_FILE] [-h] [--debug]
            [--os-cloud <cloud-config-name>]
            [--os-region-name <auth-region-name>]
            [--os-cacert <ca-bundle-file>] [--os-cert <certificate-file>]
            [--os-key <key-file>] [--verify | --insecure]
            [--os-default-domain <auth-domain>]
            [--os-interface <interface>]
            [--os-service-provider <service_provider>]
            [--os-remote-project-name <remote_project_name> | --os-remote-project-id <remote_project_id>]
            [--os-remote-project-domain-name <remote_project_domain_name> | --os-remote-project-domain-id <remote_project_domain_id>]
            [--timing] [--os-beta-command] [--os-profile hmac-key]
            [--os-compute-api-version <compute-api-version>]
            [--os-identity-api-version <identity-api-version>]
            [--os-image-api-version <image-api-version>]
            [--os-network-api-version <network-api-version>]
            [--os-object-api-version <object-api-version>]
            [--os-volume-api-version <volume-api-version>]
            [--os-key-manager-api-version <key-manager-api-version>]
            [--os-dns-api-version <dns-api-version>]
            [--os-auth-type <auth-type>] [--os-auth-url <auth-auth-url>]
            [--os-system-scope <auth-system-scope>]
            [--os-domain-id <auth-domain-id>]
            [--os-domain-name <auth-domain-name>]
            [--os-project-id <auth-project-id>]
            [--os-project-name <auth-project-name>]
            [--os-project-domain-id <auth-project-domain-id>]
            [--os-project-domain-name <auth-project-domain-name>]
            [--os-trust-id <auth-trust-id>] [--os-user-id <auth-user-id>]
            [--os-username <auth-username>]
            [--os-user-domain-id <auth-user-domain-id>]
            [--os-user-domain-name <auth-user-domain-name>]
            [--os-passcode <auth-passcode>]
            [--os-password <auth-password>]
            [--os-identity-provider <auth-identity-provider>]
            [--os-protocol <auth-protocol>]
            [--os-identity-provider-url <auth-identity-provider-url>]
            [--os-service-provider-endpoint <auth-service-provider-endpoint>]
            [--os-service-provider-entity-id <auth-service-provider-entity-id>]
            [--os-token <auth-token>] [--os-endpoint <auth-endpoint>]
            [--os-auth-methods <auth-auth-methods>]
            [--os-default-domain-id <auth-default-domain-id>]
            [--os-default-domain-name <auth-default-domain-name>]
            [--os-client-id <auth-client-id>]
            [--os-client-secret <auth-client-secret>]
            [--os-openid-scope <auth-openid-scope>]
            [--os-access-token-endpoint <auth-access-token-endpoint>]
            [--os-discovery-endpoint <auth-discovery-endpoint>]
            [--os-access-token-type <auth-access-token-type>]
            [--os-access-token <auth-access-token>]
            [--os-redirect-uri <auth-redirect-uri>]
            [--os-code <auth-code>]
            [--os-consumer-key <auth-consumer-key>]
            [--os-consumer-secret <auth-consumer-secret>]
            [--os-access-key <auth-access-key>]
            [--os-access-secret <auth-access-secret>]
            [--os-application-credential-secret <auth-application-credential-secret>]
            [--os-application-credential-id <auth-application-credential-id>]
            [--os-application-credential-name <auth-application-credential-name>]
```

## {appendix-heading(Интерфейс командной строки для OpenStack API)[id=cli_command_api;position=prefix]}

### {appendix-heading(Опциональные аргументы)[id=cli_command_api_optionals_arg;position=prefix]}

```console
  --version             показывает версию программы и завершает выполнение
  -v, --verbose         Увеличивает подробность вывода. Можно повторять.
  -q, --quiet           Подавляет вывод, кроме предупреждений и ошибок.
  --log-file LOG_FILE   Указывает файл для записи логов. По умолчанию выключено.
  -h, --help            Показывает сообщение справки и завершает выполнение.
  --debug               Показывает трассировки ошибок.
  --os-cloud <cloud-config-name>
                        Имя облака в clouds.yaml (переменная окружения: OS_CLOUD)
  --os-region-name <auth-region-name>
                        Имя региона для аутентификации (переменная окружения: OS_REGION_NAME)
  --os-cacert <ca-bundle-file>
                        Файл с CA сертификатом (переменная окружения: OS_CACERT)
  --os-cert <certificate-file>
                        Файл с клиентским сертификатом (переменная окружения: OS_CERT)
  --os-key <key-file>   Файл с ключом клиентского сертификата (переменная окружения: OS_KEY)
  --verify              Проверять сертификат сервера (по умолчанию)
  --insecure            Отключает проверку сертификата сервера
  --os-default-domain <auth-domain>
                        Идентификатор домена по умолчанию, default=default. (переменная окружения: OS_DEFAULT_DOMAIN)
  --os-interface <interface>
                        Выбор типа интерфейса. Допустимые типы интерфейсов: [admin, public, internal]. по умолчанию=public,
                        (переменная окружения: OS_INTERFACE)
  --os-service-provider <service_provider>
                        Аутентификация и выполнение команды на провайдере услуг с использованием Keystone-to-Keystone федерации.
                        Необходимо также указать опцию удаленного проекта
  --os-remote-project-name <remote_project_name>
                        Имя проекта при аутентификации у провайдера услуг с использованием Keystone-to-Keystone федерации.
  --os-remote-project-id <remote_project_id>
                        Идентификатор домена проекта при аутентификации у провайдера услуг с использованием Keystone-to-Keystone федерации.
  --os-remote-project-domain-name <remote_project_domain_name>
                        Имя домена проекта при аутентификации у провайдера услуг с использованием Keystone-to-Keystone федерации.
  --os-remote-project-domain-id <remote_project_domain_id>
                        Domain ID of the project when authenticating to a
                        service provider if using Keystone-to-Keystone
                        federation.
  --timing              Печать информации о времени вызовов API
  --os-beta-command     Включает бета-команды, которые могут изменяться
  --os-profile hmac-key
                        HMAC ключ для шифрования данных профилирования контекста
  --os-compute-api-version <compute-api-version>
                        Версия API модуля вычислений, по умолчанию=2.1 (переменная окружения: OS_COMPUTE_API_VERSION)
  --os-identity-api-version <identity-api-version>
                        Версия API модуля идентификации, по умолчанию=3 (переменная окружения: OS_IDENTITY_API_VERSION)
  --os-image-api-version <image-api-version>
                        Версия 	API изображений, по умолчанию=2 (переменная окружения: OS_IMAGE_API_VERSION)
  --os-network-api-version <network-api-version>
                        Версия API  сетей, по умолчанию=2.0 (переменная окружения: OS_NETWORK_API_VERSION)
  --os-object-api-version <object-api-version>
                        Версия API   объектов, по умолчанию=1 (переменная окружения: OS_OBJECT_API_VERSION)
  --os-volume-api-version <volume-api-version>
                        Версия API томов, по умолчанию=3 (переменная окружения: OS_VOLUME_API_VERSION)
  --os-key-manager-api-version <key-manager-api-version>
                        Версия API Barbican, по умолчанию=1 (переменная окружения: OS_KEY_MANAGER_API_VERSION)
  --os-dns-api-version <dns-api-version>
                        Версия API DNS, по умолчанию=2 (переменная окружения: OS_DNS_API_VERSION)
  --os-auth-type <auth-type>
                        Выбор типа аутентификации. Доступные типы: v3totp, v1password, v3adfspassword,
                        v3password, v3token, none, v3multifactor, token, admin_token, http_basic, v2token,
                        v3oidcpassword, v3oidcaccesstoken, v3oidcauthcode, password, v2password, v3oauth1, v3applicationcredential,
                        v3samlpassword, v3oidcclientcredentials, v3tokenlessauth. По умолчанию: выбран на
                        основе --os-username/--os-token (переменная окружения: OS_AUTH_TYPE)
  --os-auth-url <auth-auth-url>
                        С v3totp: URL для аутентификации
                        С v1password: URL для аутентификации С v3adfspassword: URL для аутентификации С v3password: URL для аутентификации С v3token:
                        URL для аутентификации С v3multifactor: URL для аутентификации С token: URL для аутентификации С v2token:
                        URL для аутентификации С v3oidcpassword: URL для аутентификации С v3oidcaccesstoken: URL для аутентификации
                        С v3oidcauthcode: URL для аутентификации С паролем:
                        URL для аутентификации С v2password: URL для аутентификации С v3oauth1: URL для аутентификации
                        С v3applicationcredential: URL для аутентификации
                        С v3samlpassword: URL для аутентификации
                        С v3oidcclientcredentials: URL для аутентификации
                        С v3tokenlessauth: URL для аутентификации (переменная окружения: OS_AUTH_URL)
  --os-system-scope <auth-system-scope>
                        С v3totp: Область применения для операций системы
                        С v3adfspassword: Область применения для операций системы
                        С v3password: Область применения для операций системы С v3token:
                        Область применения для операций системы С v3multifactor:Область применения для операций системы С token:
                        Область применения для операций системы С v3oidcpassword: Область применения для операций системы С  v3oidcaccesstoken:
                        Область применения для операций системы С v3oidcauthcode: Область применения для операций системы С password:
                         Область применения для операций системы С  v3applicationcredential: Область применения для операций системы С  v3samlpassword:
                        Область применения для операций системы С v3oidcclientcredentials: Область применения для операций системы
                        (переменная окружения: OS_SYSTEM_SCOPE)
  --os-domain-id <auth-domain-id>
                        С v3totp: Идентификатор домена для аутентификации
                        С v3adfspassword: Идентификатор домена для аутентификации С v3password:
                        Идентификатор домена для аутентификации  С v3token: Идентификатор домена для аутентификации С v3multifactor:
                        Идентификатор домена для аутентификации
                        С token: Идентификатор домена для аутентификации С  v3oidcpassword:
                        Идентификатор домена для аутентификации С v3oidcaccesstoken: Идентификатор домена для аутентификации С v3oidcauthcode:
                        Идентификатор домена для аутентификации С password: Идентификатор домена для аутентификации
                        С v3applicationcredential: Идентификатор домена для аутентификации
                        С 3samlpassword: Идентификатор домена для аутентификации
                        С v3oidcclientcredentials: Идентификатор домена для аутентификации
                        С v3tokenlessauth: Идентификатор домена для аутентификации (переменная окружения: OS_DOMAIN_ID)
  --os-domain-name <auth-domain-name>
                        С v3totp: Имя домена для  аутентификации
                        C v3adfspassword: Имя домена для  аутентификации
                        C v3password: Имя домена для  аутентификации C v3token:
                        Имя домена для  аутентификации C v3multifactor: Имя домена для  аутентификации с token:
                        Имя домена для  аутентификации C v3oidcpassword: Имя домена для  аутентификации
                        C v3oidcaccesstoken: Имя домена для  аутентификации
                        C v3oidcauthcode:Имя домена для  аутентификации C password:
                        Имя домена для  аутентификации C v3applicationcredential:
                        Имя домена для  аутентификации C v3samlpassword:Имя домена для  аутентификации C  v3oidcclientcredentials:
                        Имя домена для  аутентификации C  v3tokenlessauth:Имя домена для  аутентификации  (переменная окружения: OS_DOMAIN_NAME)
  --os-project-id <auth-project-id>
                        С v3totp: Идентификатор  проекта для аутентификации
                        C v3adfspassword: Идентификатор  проекта для аутентификации
                        C v3password: Идентификатор  проекта для аутентификации C  v3token:
                        Идентификатор  проекта для аутентификации C  v3multifactor:
                        Идентификатор  проекта для аутентификации C token: Идентификатор  проекта для аутентификации
                        C v3oidcpassword: Идентификатор  проекта для аутентификации
                        C v3oidcaccesstoken: Идентификатор  проекта для аутентификации
                        C v3oidcauthcode: Идентификатор  проекта для аутентификации C  password:
                        Идентификатор  проекта для аутентификации C  v3applicationcredential:
                        Идентификатор  проекта для аутентификации C  v3samlpassword:
                        Идентификатор  проекта для аутентификации C v3oidcclientcredentials:
                        Идентификатор  проекта для аутентификации C v3tokenlessauth:
                        Идентификатор  проекта для аутентификации  (переменная окружения: OS_PROJECT_ID)
  --os-project-name <auth-project-name>
                        С v3totp: Имя проекта для аутентификации C  v1password:
                        Переключить аккаунт для  использования C v3adfspassword: Имя проекта для аутентификации с=C v3password:
                        Имя проекта для аутентификации C  v3token: Имя проекта для аутентификации
                        Cv3multifactor: Имя проекта для аутентификации C token:
                        Имя проекта для аутентификации C  v3oidcpassword:
                        Имя проекта для аутентификации C v3oidcaccesstoken:
                        Имя проекта для аутентификации C v3oidcauthcode:
                        Имя проекта для аутентификации C password: Имя проекта для аутентификации
                        C v3applicationcredential: Имя проекта для аутентификации
                        C v3samlpassword: Имя проекта для аутентификации
                        C v3oidcclientcredentials: Имя проекта для аутентификации
                        C v3tokenlessauth: Имя проекта для аутентификации  (переменная окружения: OS_PROJECT_NAME)
  --os-project-domain-id <auth-project-domain-id>
                        С v3totp: Идентификатор домена, содержащего проект для аутентификации
                        C v3adfspassword: Идентификатор домена, содержащего проект для аутентификации
                        C v3password: Идентификатор домена, содержащего проект для аутентификации C  v3token:
                        Идентификатор домена, содержащего проект для аутентификации C  v3multifactor:
                        Идентификатор домена, содержащего проект для аутентификации C  token: Domain ID
                        Идентификатор домена, содержащего проект для аутентификации C v3oidcpassword:
                        Идентификатор домена, содержащего проект для аутентификации C  v3oidcaccesstoken:
                        Идентификатор домена, содержащего проект для аутентификации  C v3oidcauthcode: Идентификатор домена,
                        содержащего проект для аутентификации C  password:
                        Идентификатор домена, содержащего проект для аутентификации C v3applicationcredential:
                        Идентификатор домена, содержащего проект для аутентификации C v3samlpassword:
                        Идентификатор домена, содержащего проект для аутентификации C  v3oidcclientcredentials:
                        Идентификатор домена, содержащего проект для аутентификации C v3tokenlessauth:
                        Идентификатор домена, содержащего проект для аутентификации (переменная окружения: OS_PROJECT_DOMAIN_ID)
  --os-project-domain-name <auth-project-domain-name>
                        С v3totp:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3adfspassword:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3password:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3token:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3multifactor:  Имя домена, содержащего проект для различных методов аутентификации
                        C token:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3oidcpassword:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3oidcaccesstoken:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3oidcauthcode:  Имя домена, содержащего проект для различных методов аутентификации
                        C password:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3applicationcredential:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3samlpassword:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3oidcclientcredentials:  Имя домена, содержащего проект для различных методов аутентификации
                        C v3tokenlessauth:  Имя домена, содержащего проект для различных методов аутентификации
                        (переменная окружения: OS_PROJECT_DOMAIN_NAME)
  --os-trust-id <auth-trust-id>
                        С v3totp: Идентификатор Trust C v3adfspassword:
                        Идентификатор Trust cCv3password: Идентификатор Trust  C v3token:
                        Идентификатор Trust  C v3multifactor: Идентификатор Trust C  token:
                        Идентификатор Trust C v2token:Идентификатор Trust  C v3oidcpassword:
                        Идентификатор Trust  C v3oidcaccesstoken: Идентификатор Trust C v3oidcauthcode:
                        Идентификатор Trust  C password:
                        Идентификатор Trust C v3applicationcredential: Идентификатор Trust
                        C v3samlpassword: Идентификатор Trust C v3oidcclientcredentials:
                        Идентификатор Trust (переменная окружения: OS_TRUST_ID)
  --os-user-id <auth-user-id>
                        C v3totp:  Идентификатор  пользователя C v3password: Идентификатор  пользователя
                        C password: Идентификатор  пользователя  C v2password: Идентификатор  пользователя  для входа
                        C v3applicationcredential: Идентификатор  пользователя (переменная окружения: OS_USER_ID)
  --os-username <auth-username>
                        С v3totp: Имя пользователя  C v1password:Имя пользователя
                        пользователя  для входа C v3adfspassword:  Имя пользователя
                        C v3password:  Имя пользователя сttp_basic: Имя пользователя
                        C v3oidcpassword:  Имя пользователя  C password: Имя пользователя
                        C v2password: :Имя пользователя  для входа
                        C v3applicationcredential: Имя пользователя C v3samlpassword:
                        Имя пользователя(переменная окружения: OS_USERNAME)
  --os-user-domain-id <auth-user-domain-id>
                        С v3totp:  Идентификатор  домена пользователя C 3password:
                        Идентификатор  домена пользователя C password:
                        Идентификатор  домена пользователя  C v3applicationcredential:
                        Идентификатор  домена пользователя (переменная окружения: OS_USER_DOMAIN_ID)
  --os-user-domain-name <auth-user-domain-name>
                        С v3totp: Имя домена пользователя C v3password:
                        Имя домена пользователя C  password:
                        Имя домена пользователя  C v3applicationcredential:
                        Имя домена пользователя (переменная окружения: OS_USER_DOMAIN_NAME)
  --os-passcode <auth-passcode>
                        С v3totp: TOTP код пользователя (переменная окружения: OS_PASSCODE)
  --os-password <auth-password>
                        С v1password:  Пароль для использования С v3adfspassword:
                        Пароль С  v3password: Пароль пользователя
                        С http_basic: Пароль пользователя  С v3oidcpassword:
                        Пароль С password: Пароль пользователя
                        С v2password: Пароль для использования С v3samlpassword:
                        Пароль (переменная окружения: OS_PASSWORD)
  --os-identity-provider <auth-identity-provider>
                        С v3adfspassword:  Имя провайдера идентификации
                        С v3oidcpassword: Имя провайдера идентификации
                        С v3oidcaccesstoken: Имя провайдера идентификации
                        С v3oidcauthcode: Имя провайдера идентификации
                        С v3samlpassword: Имя провайдера идентификации
                        С v3oidcclientcredentials: Имя провайдера идентификации
                       (переменная окружения: OS_IDENTITY_PROVIDER)
  --os-protocol <auth-protocol>
                        С v3adfspassword: Protocol for federated plugin
                        С v3oidcpassword: Протокол для федеративного плагина
                        С v3oidcaccesstoken: Протокол для федеративного плагина
                        С v3oidcauthcode: Протокол для федеративного плагина
                        С v3samlpassword: Протокол для федеративного плагина
                        С v3oidcclientcredentials: Протокол для федеративного плагина (переменная окружения: OS_PROTOCOL)
  --os-identity-provider-url <auth-identity-provider-url>
                        С v3adfspassword: URL провайдера идентификации для SAML аутентификации
                        С v3samlpassword: URL провайдера идентификации для SAML аутентификации
                        (переменная окружения: OS_IDENTITY_PROVIDER_URL)
  --os-service-provider-endpoint <auth-service-provider-endpoint>
                        С v3adfspassword: Конечная точка провайдера услуг (переменная окружения: OS_SERVICE_PROVIDER_ENDPOINT)
  --os-service-provider-entity-id <auth-service-provider-entity-id>
                        С v3adfspassword: Идентификатор SAML сущности провайдера услуг
                        (переменная окружения: OS_SERVICE_PROVIDER_ENTITY_ID)
  --os-token <auth-token>
                        С v3token: Токен для аутентификации С token:
                        Токен для аутентификации С admin_token: токен, который будет всегда использоваться
                        С v2token: Token (переменная окружения: OS_TOKEN)
  --os-endpoint <auth-endpoint>
                        Без ничего: Конечная точка, которая всегда будет использоваться
                        С admin_token: Конечная точка, которая всегда будет использоваться
                        С http_basic: Конечная точка, которая всегда будет использоваться
                        (переменная окружения: OS_ENDPOINT)
  --os-auth-methods <auth-auth-methods>
                        С v3multifactor: Методы для аутентификации.
                        (переменная окружения: OS_AUTH_METHODS)
  --os-default-domain-id <auth-default-domain-id>
                        С token: Необязательный идентификатор домена для использования с параметрами  v3 и v2.
                        Он будет использоваться как для пользователя, так и для
                        домена проекта в v3 и игнорируется при аутентификации в v2.
                        С password: Необязательный идентификатор домена для использования с параметрами  v3 и v2.
                        Он будет использоваться как для пользователя, так и для
                        домена проекта в v3 и игнорируется при аутентификации в v2.
                        (переменная окружения: OS_DEFAULT_DOMAIN_ID)
  --os-default-domain-name <auth-default-domain-name>
                        С token: Необязательное доменное имя для использования с API v3
                        и параметрами v2. Оно будет использоваться как для пользовательского
                        и домена проекта в v3 и игнорироваться в v2
                        authentication.
                        С password: Необязательное доменное имя для использования с API v3
                        и параметрами v2. Оно будет использоваться как для пользовательского
                        и домена проекта в v3 и игнорироваться в v2 (переменная окружения: OS_DEFAULT_DOMAIN_NAME)
  --os-client-id <auth-client-id>
                        С v3oidcpassword: Идентификатор клиента OAuth 2.0
                        С v3oidcauthcode: Идентификатор клиента OAuth 2.0
                        С v3oidcclientcredentials: OAuth 2.0 Client ID (переменная окружения: OS_CLIENT_ID)
  --os-client-secret <auth-client-secret>
                        С v3oidcpassword: Секрет для клиента OAuth 2.0
                        С v3oidcauthcode: Секрет для клиента OAuth 2.0
                        С v3oidcclientcredentials: OAuth 2.0 Client Secret (переменная окружения: OS_CLIENT_SECRET)
  --os-openid-scope <auth-openid-scope>
                        С v3oidcpassword: Область действия OpenID Connect, которая
                        запрашивается у сервера авторизации. Обратите внимание, что в
                        спецификация OpenID Connect гласит, что «openid» должен
                        всегда указываться. С v3oidcauthcode: Область действия OpenID Connect, которая
                        запрашивается у сервера авторизации. Обратите внимание, что в
                        спецификация OpenID Connect гласит, что «openid» должен
                        всегда указываться.
                        С v3oidcclientcredentials:Область действия OpenID Connect, которая
                        запрашивается у сервера авторизации. Обратите внимание, что в
                        спецификация OpenID Connect гласит, что «openid» должен
                        всегда указываться.  (переменная окружения: OS_OPENID_SCOPE)
  --os-access-token-endpoint <auth-access-token-endpoint>
                        Сv3oidcpassword: Конечная точка токена провайдера OpenID Connect.
                        Обратите внимание, что если передается документ обнаружения
                        этот параметр будет переопределять конечную точку, предоставленную
                        сервером в документе обнаружения.
                        С v3oidcauthcode: Конечная точка токена провайдера OpenID Connect.
                        Обратите внимание, что если передается документ обнаружения
                        этот параметр будет переопределять конечную точку, предоставленную
                        сервером в документе обнаружения.
                        С v3oidcclientcredentials: Конечная точка токена провайдера OpenID Connect.
                        Обратите внимание, что если передается документ обнаружения
                        этот параметр будет переопределять конечную точку, предоставленную
                        сервером в документе обнаружения.  (переменная окружения: OS_ACCESS_TOKEN_ENDPOINT)
  --os-discovery-endpoint <auth-discovery-endpoint>
                        C 3oidcpassword: URL документа обнаружения OpenID Connect
                        URL. Документ обнаружения будет использоваться для получения
                        значения токена доступа конечной точки  и
                        конечной точки аутентификации. Этот URL должен выглядеть следующим образом
                        https://idp.example.org/.well-known/openid-
                        configuration C v3oidcauthcode: URL документа обнаружения OpenID Connect
                        URL. Документ обнаружения будет использоваться для получения
                        значения токена доступа конечной точки  и
                        конечной точки аутентификации. Этот URL должен выглядеть следующим образом
                        https://idp.example.org/.well-known/openid-
                        configuration  C v3oidcclientcredentials: URL документа обнаружения OpenID Connect
                        URL. Документ обнаружения будет использоваться для получения
                        значения токена доступа конечной точки  и
                        конечной точки аутентификации. Этот URL должен выглядеть следующим образом
                        https://idp.example.org/.well-known/openid-
                        configuration  (переменная окружения:
                        OS_DISCOVERY_ENDPOINT)
  --os-access-token-type <auth-access-token-type>
                        С v3oidcpassword:  Сервер авторизации OAuth 2.0
                        Тип токена Introspection, используется для принятия решения о том, какой
                        тип токена будет использоваться при обработке токена
                        интроспекции. Допустимыми значениями являются: «access_token» или
                       «id_token» С v3oidcauthcode: Сервер авторизации OAuth 2.0
                        Тип токена Introspection, используется для принятия решения о том, какой
                        тип токена будет использоваться при обработке токена
                        интроспекции. Допустимыми значениями являются: «access_token» или
                        «id_token» С
                        v3oidcclientcredentials:  Сервер авторизации OAuth 2.0
                        Тип токена Introspection, используется для принятия решения о том, какой
                        тип токена будет использоваться при обработке токена
                        интроспекции. Допустимыми значениями являются: «access_token» или
                        «id_token» (переменная окружения:OS_ACCESS_TOKEN_TYPE)
  --os-access-token <auth-access-token>
                        С v3oidcaccesstoken: Токен доступа OAuth 2.0  (переменная окружения:
                        OS_ACCESS_TOKEN)
  --os-redirect-uri <auth-redirect-uri>
                        С v3oidcauthcode: URL переадресации OpenID Connect (переменная окружения:
                        OS_REDIRECT_URI)
  --os-code <auth-code>
                        С v3oidcauthcode: Код авторизации OAuth 2.0
                        (переменная окружения: OS_CODE)
  --os-consumer-key <auth-consumer-key>
                        With v3oauth1: Идентификатор/ключ потребителя OAuth (переменная окружения:
                        OS_CONSUMER_KEY)
  --os-consumer-secret <auth-consumer-secret>
                        With v3oauth1: Секрет потребителя OAuthOAuth (переменная окружения:
                        OS_CONSUMER_SECRET)
  --os-access-key <auth-access-key>
                        With v3oauth1: Ключ доступа потребителя OAuthOAuth  (переменная окружения:OS_ACCESS_KEY)
  --os-access-secret <auth-access-secret>
                        With v3oauth1:  Секрет доступа потребителя (переменная окружения:
                        OS_ACCESS_SECRET)
  --os-application-credential-secret <auth-application-credential-secret>
                        С v3applicationcredential:  секрет авторизации учетных данных приложения
                        (переменная окружения: OS_APPLICATION_CREDENTIAL_SECRET)
  --os-application-credential-id <auth-application-credential-id>
                        С v3applicationcredential: идентификатор учетных данных приложения
                        (переменная окружения: OS_APPLICATION_CREDENTIAL_ID)
  --os-application-credential-name <auth-application-credential-name>
                        С v3applicationcredential: Имя учетных данных приложения (переменная окружения: OS_APPLICATION_CREDENTIAL_NAME)
```

### {appendix-heading(Команды)[id=cli_command;position=prefix]}

* `access rule delete` — Удалить правило(а) доступа.
* `access rule list` — Показать список правил доступа.
* `access rule show` — Показать детали правила доступа.
* `access token create` — Создать токен доступа.
* `acl delete` — Удалить ACL (Access Control List) — список разрешений на действия для секрета или контейнера, идентифицированного по его `href` (python-barbicanclient).
* `acl get` — Получить ACL (Access Control List) — список разрешений на действия для секрета или контейнера, указав его `href` (python-barbicanclient).
* `acl submit` — Отправить ACL (Access Control List) — список разрешений на действия на секрет или контейнер, идентифицированный по его `href` (python-barbicanclient).
* `acl user add` — Добавить пользователей ACL (Access Control List) — список разрешений на действия в секрет или контейнер, идентифицированный по его `href` (python-barbicanclient).
* `acl user remove` — Удалить пользователей ACL(Access Control List) — список разрешений на действия из секрета или контейнера, идентифицированного по его `href` (python-barbicanclient).
* `address group delete` — Удалить группу(ы) адресов.
* `address group list` — Показать список групп адресов.
* `address group set` — Задать свойства группы адресов.
* `address group show` — Показать детали группы адресов.
* `address group unset` — Сбросить свойства группы адресов.
* `address scope create` — Создать новый адресный диапазон.
* `address scope delete` — Удалить адресный диапазон(ы).
* `address scope list` — Показать список адресных диапазонов.
* `address scope set` — Задать свойства адресного диапазона.
* `address scope show` — Показать детали адресного диапазона.
* `aggregate add host` — Добавить хост в агрегат.
* `aggregate cache image` — Запросить кеширование изображения для агрегата.
* `aggregate create` — Создать новый агрегат.
* `aggregate delete` — Удалить существующий(ие) агрегат(ы).
* `aggregate list` — Показать все агрегаты.
* `aggregate remove host` — Удалить хост из агрегата.
* `aggregate set` — Задать свойства агрегата.
* `aggregate show` — Показать детали агрегата.
* `aggregate unset` — Сбросить свойства агрегата.
* `application credential create` — Создать новые учетные данные приложения.
* `application credential delete` — Удалить учетные данные приложения.
* `application credential list` — Показать список учетных данных приложения.
* `application credential show` — Показать детали учетных данных приложения.
* `availability zone list` — Показать зоны доступности и их статус.
* `bgpvpn create` — Создать ресурс BGP VPN (python-neutronclient).
* `bgpvpn delete` — Удалить ресурс(ы) BGP VPN (python-neutronclient).
* `bgpvpn list` — Показать список ресурсов BGP VPN (python-neutronclient).
* `bgpvpn network association Создать` — Создать ассоциацию сети BGP VPN (python-neutronclient).
* `bgpvpn network association delete` — Удалить ассоциацию(и) сети BGP VPN для заданного BGP VPN (python-neutronclient)
* `bgpvpn network association list` — Показать список ассоциаций сетей для заданного BGP VPN (python-neutronclient)
* `bgpvpn network association show` — Показать информацию о заданной ассоциации сети BGP VPN (python-neutronclient)
* `bgpvpn router association create` — Создать ассоциацию маршрутизатора BGP VPN (python-neutronclient).
* `bgpvpn router association delete` — Удалить ассоциацию(и) маршрутизатора BGP VPN для заданного BGP VPN (python-neutronclient)
* `bgpvpn router association list` — Показать список ассоциаций маршрутизаторов для заданного BGP VPN (python-neutronclient)
* `bgpvpn router association show` — Показать информацию о заданной ассоциации маршрутизатора BGP VPN (python-neutronclient)
* `bgpvpn set` — Задать свойства BGP VPN (python-neutronclient).
* `bgpvpn show` — Показать информацию о заданном BGP VPN (python-neutronclient).
* `bgpvpn unset` — Сбросить свойства BGP VPN (python-neutronclient).
* `ca list` — Показать список CA (python-barbicanclient).
* `catalog list` — Показать список сервисов в каталоге сервисов.
* `catalog show` — Показать детали каталога сервисов.
* `command list` — Показать список распознанных команд по группам.
* `complete` — Вывести команду завершения bash (cliff).
* `compute agent create` — Создать агент вычислений.
* `compute agent delete` — Удалить агент(ы) вычислений.
* `compute agent list` — Показать список агентов вычислений.
* `compute agent set` — Задать свойства агента вычислений.
* `compute service delete` — Удалить сервис(ы) вычислений.
* `compute service list` — Показать список сервисов вычислений. Использование `--os-compute-api-version 2.53` или выше вернет идентификатор в виде значения UUID, которое можно использовать для уникальной идентификации сервиса в многоячеечном развертывании.
* `compute service set` — Задать свойства сервиса вычислений.
* `consistency group add volume` — Добавить том(а) в группу согласованности.
* `consistency group create` — Создать новую группу согласованности.
* `consistency group delete` — Удалить группу(ы) согласованности.
* `consistency group list` — Показать список групп согласованности.
* `consistency group remove volume` — Удалить том(а) из группы согласованности.
* `consistency group set` — Задать свойства группы согласованности.
* `consistency group show` — Показать детали группы согласованности.
* `consistency group snapshot create` — Создать новый моментальный снимок группы согласованности.
* `consistency group snapshot delete` — Удалить моментальный(ые) снимок(и) группы согласованности.
* `consistency group snapshot list` — Показать список моментальных снимков группы согласованности.
* `consistency group snapshot show` — Показать детали моментального снимка группы согласованности.
* `console log show` — Показать вывод консоли сервера.
* `console url show` — Показать URL удаленной консоли сервера.
* `consumer create` — Создать нового потребителя.
* `consumer delete` — Удалить потребителя(ей).
* `consumer list` — Показать список потребителей.
* `consumer set` — Задать свойства потребителя.
* `consumer show` — Показать детали потребителя.
* `container create` — Создать новый контейнер.
* `container delete` — Удалить контейнер.
* `container list` — Показать список контейнеров.
* `container save` — Сохранить содержимое контейнера локально.
* `container set` — Задать свойства контейнера.
* `container show` — Показать детали контейнера.
* `container unset` — Сбросить свойства контейнера.
* `credential create` — Создать новые учетные данные.
* `credential delete` — Удалить учетные данные.
* `credential list` — Показать список учетных данных.
* `credential set` — Задать свойства учетных данных.
* `credential show` — Показать детали учетных данных.
* `dns quota list` — Показать список квот (python-designateclient).
* `dns quota reset` — Сбросить квоты (python-designateclient).
* `dns quota set` — Задать квоты (python-designateclient).
* `dns service list` — Показать список статусов сервисов (python-designateclient).
* `dns service show` — Показать детали статуса сервиса (python-designateclient).
* `domain create` — Создать новый домен.
* `domain delete` — Удалить домен(ы).
* `domain list` — Показать список доменов.
* `domain set` — Задать свойства домена.
* `domain show` — Показать детали домена.
* `ec2 credentials create` — Создать учетные данные EC2.
* `ec2 credentials delete` — Удалить учетные данные EC2.
* `ec2 credentials list` — Показать список учетных данных EC2.
* `ec2 credentials show` — Показать детали учетных данных EC2.
* `endpoint add project` — Ассоциировать проект с конечной точкой.
* `endpoint create` — Создать новую конечную точку.
* `endpoint delete` — Удалить конечную точку(и).
* `endpoint group add project` — Добавить проект в группу конечных точек.
* `endpoint group create` — Создать новую группу конечных точек.
* `endpoint group delete` — Удалить группу конечных точек.
* `endpoint group list` — Показать список групп конечных точек.
* `endpoint group remove project` — Удалить проект из группы конечных точек.
* `endpoint group set` — Задать свойства группы конечных точек.
* `endpoint group show` — Показать детали группы конечных точек.
* `endpoint list` — Показать список конечных точек.
* `endpoint remove project` — Удалить проект из конечной точки.
* `endpoint set` — Задать свойства конечной точки.
* `endpoint show` — Показать детали конечной точки.
* `extension list` — Показать список расширений API.
* `extension show` — Показать расширения API.
* `federation domain list` — Показать список доступных доменов.
* `federation project list` — Показать список доступных проектов.
* `federation protocol create` — Создать новый протокол федерации.
* `federation protocol delete` — Удалить протокол федерации.
* `federation protocol list` — Показать список протоколов федерации.
* `federation protocol set` — Установить свойства протокола федерации.
* `federation protocol show` — Показать детали протокола федерации.
* `firewall group create` — Создать новую группу межсетевого экрана (python-neutronclient).
* `firewall group delete` — Удалить группу(ы) межсетевого экрана (python-neutronclient).
* `firewall group list` — Показать список групп межсетевого экрана (python-neutronclient).
* `firewall group policy add rule` — Добавить правило в заданную политику межсетевого экрана (python-neutronclient).
* `firewall group policy create` — Создать новую политику межсетевого экрана (python-neutronclient).
* `firewall group policy delete` — Удалить политику(и) межсетевого экрана* (python-neutronclient).
* `firewall group policy list` — Показать список политик межсетевого экрана firewall policies (python-neutronclient).
* `firewall group policy remove rule` — Удалить правило из заданной политики межсетевого экрана (python-neutronclient).
* `firewall group policy set` — Задать свойства политики межсетевого экрана (python-neutronclient).
* `firewall group policy show` — Показать детали политики межсетевого экрана (python-neutronclient).
* `firewall group policy unset` — Сбросить свойства политики межсетевого экрана (python-neutronclient).
* `firewall group rule create` — Создать новое правило межсетевого экрана (python-neutronclient).
* `firewall group rule delete` — Удалить правило(а) межсетевого экрана (python-neutronclient).
* `firewall group rule list` — Показать список правил межсетевого экрана, которые принадлежат данному тенанту (python-neutronclient).
* `firewall group rule set` — Задать группы межсетевого экрана правила межсетевого экрана (python-neutronclient).
* `firewall group rule show` — Показать детали правила межсетевого экрана (python-neutronclient).
* `firewall group rule unset` — Сбросить свойства правила межсетевого экрана* (python-neutronclient).
* `firewall group set` — Задать свойства группы межсетевого экрана (python-neutronclient).
* `firewall group show` — Показать детали группы межсетевого экрана (python-neutronclient).
* `firewall group unset` — Сбросить свойства группы межсетевого экрана (python-neutronclient).
* `flavor create` — Создать новый шаблон конфигурации.
* `flavor delete` — Удалить шаблон(ы) конфигурации.
* `flavor list` — Показать список шаблонов конфигурации.
* `flavor set` — Задать свойства шаблона конфигурации.
* `flavor show` — Показать детали шаблона конфигурации.
* `flavor unset` — Сбросить свойства шаблона конфигурации.
* `floating ip create` — Создать новый плавающий IP-адрес.
* `floating ip delete` — Удалить плавающий IP-адрес.
* `floating ip list` — Показать список плавающих IP-адресов.
* `floating ip pool list` — Показать список пулов плавающих IP-адресов.
* `floating ip port forwarding create` — Создать переадресацию плавающих IP-адресов.
* `floating ip port forwarding delete` — Удалить переадресацию плавающих IP-адресов.
* `floating ip port forwarding list` — Показать список переадресации плавающих IP-адресов.
* `floating ip port forwarding set` — Задать свойства переадресации плавающих IP-адресов.
* `floating ip port forwarding show` — Показать детали переадресации плавающих IP-адресов.
* `floating ip set` — Задать свойства плавающего IP-адреса.
* `floating ip show` — Показать детали плавающего IP-адреса.
* `floating ip unset` — Сбросить свойства плавающего IP-адреса.
* `group add user` — Добавить пользователя в группу.
* `group contains user` — Проверить членство пользователя в группе.
* `group create` — Создать новую группу.
* `group delete` — Удалить группу(ы).
* `group list` — Показать список групп.
* `group remove user` — Удалить пользователя из группы.
* `group set` — Задать свойства группы.
* `group show` — Показать детали группы.
* `help` — Выдать подробную справку для другой команды(cliff).
* `host list` — Показать список хостов.
* `host set` — Задать свойства хостов.
* `host show` — Показать детали хоста.
* `hypervisor list` — Показать список гипервизоров.
* `hypervisor show` — Показать детали гипервизора.
* `hypervisor stats show` — Показать подробную статистику гипервизора.
* `identity provider create` — Создать нового провайдера идентификации.
* `identity provider delete` — Удалить провайдера(ов) идентификации.
* `identity provider list` — Показать список провайдеров идентификации.
* `identity provider set` — Задать свойства провайдера идентификации.
* `identity provider show` — Показать детали провайдера идентификации.
* `image add project` — Сопоставить проект с изображением.
* `image create` — Создать/загрузить новое образ.
* `image delete` — Удалить образ(ы).
* `image list` — Показать список доступных образов.
* `image member list` — Показать список элементов образа.
* `image remove project` — Отсоединить проект от образа.
* `image save` — Сохранить образ локально.
* `image set` — Задать свойства образа.
* `image show` — Показать детали образа.
* `image unset` — Сбросить теги и свойства образа.
* `implied role create` — Создать ассоциацию между предыдущими и подразумеваемыми ролями.
* `implied role delete` — Удалить ассоциацию между предыдущими и подразумеваемыми ролями.
* `implied role list` — Показать список подразумеваемых ролей.
* `ip availability list` — Показать список доступных сетевых IP-адресов.
* `ip availability show` — Показать детали — доступных сетевых IP-адресов.
* `keypair create` — Создать новый открытый или закрытый ключ для ssh-доступа к серверу.
* `keypair delete` — Удалить открытый или закрытый ключ(и).
* `keypair list` — Показать список отпечатков ключей.
* `keypair show` — Показать детали ключей.
* `limit create` — Установить ограничение.
* `limit delete` — Снять ограничение.
* `limit list` — Показать список ограничений.
* `limit set` — Обновить информацию об ограничении.
* `limit show` — Показать детали ограничения.
* `limits show` — Показать ограничения для вычислений и блочного хранилища.
* `mapping create` — Создать новый маппинг.
* `mapping delete` — Удалить маппинг(и).
* `mapping list` — Показать список маппингов.
* `mapping set` — Задать свойства маппинга.
* `mapping show` — Показать детали маппинга.
* `module list` — Показать список версий модулей.
* `network agent add network` — Добавить сеть к агенту.
* `network agent add router` — Добавить маршрутизатор к агенту.
* `network agent delete` — Удалить сетевой агент(ов).
* `network agent list` — Показать список сетевых агентов.
* `network agent remove network` — Удалить сеть из агента.
* `network agent remove router` — Удалить маршрутизатор из агента.
* `network agent set` — Задать свойства сетевого агента.
* `network agent show` — Показать детали сетевого агента.
* `network auto allocated topology create` — Создать автоматически выделяемую топологию для проекта.
* `network auto allocated topology delete` — Удалить автоматически выделяемую топологию для проекта.
* `network create` — Создать новую сеть.
* `network delete` — Удалить сеть(и).
* `network flavor add profile` — Добавить сервисный профиль к сетевому шаблону конфигурации.
* `network flavor create` — Создать новый сетевой шаблон конфигурации.
* `network flavor delete` — Удалить сетевой шаблон конфигурации.
* `network flavor list` — Показать список сетевых шаблонов конфигурации.
* `network flavor profile create` — Создать новый профиль сетевого шаблона конфигурации.
* `network flavor profile delete` — Удалить профиль сетевого шаблона конфигурации.
* `network flavor profile list` — Показать список профиля(ей) сетевого шаблона конфигурации.
* `network flavor profile set` — Задать свойства профиля сетевого шаблона конфигурации.
* `network flavor profile show` — Показать детали профиля сетевого шаблона конфигурации.
* `network flavor remove profile` — Удалить сервисный профиль из сетевого шаблона конфигурации.
* `network flavor set` — Задать свойства — сетевого шаблона конфигурации.
* `network flavor show` — Показать детали сетевого шаблона конфигурации.
* `network l3 conntrack helper` — Создать нового помощника отслеживания соединений для L3.
* `network l3 conntrack helper delete` — Удалить помощника отслеживания соединений для L3.
* `network l3 conntrack helper list` — Показать список помощников отслеживания соединений для L3.
* `network l3 conntrack helper set` — Задать свойства помощника отслеживания соединений для L3.
* `network l3 conntrack helper show` — Показать детали помощника отслеживания соединений для L3.
* `network list` — Показать список сетей.
* `network meter create` — Создать монитор активности сетевого соединения.
* `network meter delete` — Удалить монитор активности сетевого соединения.
* `network meter list` — Показать список мониторов активности сетевого соединения.
* `network meter rule create` — Создать новое правило монитора активности сетевого соединения.
* `network meter rule delete` — Удалить правило монитора(ов) активности сетевого соединения.
* `network meter rule list` — Показать список правил монитора активности сетевого соединения.
* `network meter rule show` — Показать детали правила монитора активности сетевого соединения.
* `network meter show` — Показать детали — монитора активности сетевого соединения.
* `network qos policy create` — Создать политику качества обслуживания (QoS).
* `network qos policy delete` — Удалить политику(и) качества обслуживания (QoS).
* `network qos policy list` — Показать список политик качества обслуживания (QoS).
* `network qos policy set` — Задать свойства политики качества обслуживания (QoS).
* `network qos policy show` — Показать детали политики качества обслуживания (QoS).
* `network qos rule create` — Создать новое сетевое правило для качества обслуживания (QoS).
* `network qos rule delete` — Удалить сетевое правило для качества обслуживания (QoS).
* `network qos rule list` — Показать список ролей сетевого правила для качества обслуживания (QoS).
* `network qos rule set` — Задать свойства — сетевого правила для качества обслуживания (QoS).
* `network qos rule show` — Показать детали сетевого правила для качества обслуживания (QoS).
* `network qos rule type list` — Показать список типов правил для качества обслуживания (QoS).
* `network qos rule type show` — Показать детали для поддерживаемых типов правил для качества обслуживания (QoS).
* `network rbac delete` — Удалить сетевую политику(и) RBAC.
* `network rbac list` — Показать список сетевых политик RBAC.
* `network rbac set` — Задать свойства сетевой политики RBAC.
* `network rbac show` — Показать детали сетевой политики RBAC.
* `network segment create` — Создать новый сегмент сети.
* `network segment delete` — Удалить сегмент(ы) сети.
* `network segment list` — Показать список сегментов сети.
* `network segment range create` — Создать новый диапазон сегмента сети.
* `network segment range delete` — Удалить диапазон(ы) сегмента сети.
* `network segment range list` — Показать список диапазонов сегмента сети.
* `network segment range set` — Задать свойства диапазона сегмента сети.
* `network segment range show` — Показать детали диапазона сегмента сети.
* `network segment set` — Задать свойства сегмента сети.
* `network segment show` — Показать детали сегмента сети.
* `network service provider list` — Показать список — сервисных провайдеров.
* `network set` — Задать свойства сети.
* `network show` — Показать детали сети.
* `network subport list` — Показать список всех субпортов для заданной сетевой магистрали (python-neutronclient).
* `network trunk create` — Создать сетевую магистраль для данного проекта (python-neutronclient).
* `network trunk delete` — Удалить сетевую магистраль для данного проекта (python-neutronclient).
* `network trunk list` — Показать список всех сетевых магистралей (python-neutronclient).
* `network trunk set` — Задать свойства сетевой магистрали (python-neutronclient).
* `network trunk show` — Показать детали по данной сетевой магистрали (python-neutronclient).
* `network trunk unset` — Отключить субпорты от заданной сетевой магистрали (python-neutronclient).
* `network unset` — Снять настройки свойств сети.
* `object create` — Загрузить объект в контейнер.
* `object delete` — Удалить объект из контейнера.
* `object list` — Показать список объектов.
* `object save` — Сохранить объект локально.
* `object set` — Задать свойства объекта.
* `object show` — Показать детали по объекту.
* `object store account set` — Задать свойства учетной записи.
* `object store account show` — Показать детали учетной записи.
* `object store account unset` — Снять настройки свойств учетной записи.
* `object unset` — Снять настройки — свойств объекта.
* `policy create` — Создать новую политику.
* `policy delete` — Удалить политику(и).
* `policy list` — Показать список политик.
* `policy set` — Задать свойства политик.
* `policy show` — Показать детали политики.
* `port create` — Создать новый порт.
* `port delete` — Удалить порт(ы).
* `port list` — Показать список портов.
* `port set` — Задать свойства порта.
* `port show` — Показать детали порта.
* `port unset` — Снять настройки свойств порта.
* `project cleanup` — Очистить ресурсы, связанные с проектом.
* `project create` — Создать новый проект.
* `project delete` — Удалить проект.
* `project list` — Показать список проектов.
* `project purge` — Очистить ресурсы, связанные с проектом.
* `project set` — Задать свойства проекта.
* `project show` — Показать детали проекта.
* `ptr record list` — Показать список PTR для плавающего IP-адреса (python-designateclient).
* `ptr record set` — Задать свойства PTR для плавающего IP-адреса (python-designateclient).
* `ptr record show` — Показать детали PTR для плавающего IP-адреса (python-designateclient).
* `ptr record unset` — Снять настройки PTR для плавающего IP-адреса (python-designateclient).
* `quota list` — Показать список квот для всех проектов с не установленными по умолчанию значениями квот или.вывести подробную информацию о квотах для запрашиваемого проекта.
* `quota set` — Задать свойства для проекта или класса.
* `quota show` — Показать квоты для проекта или класса. Установить `--os-compute-api-version 2.50` или выше, чтобы увидеть вывод to see `server-groups` и `server-group-members` для данного класса квот.
* `recordset create` — Создать новый набор записей (python-designateclient).
* `recordset delete` — Удалить набор записей (python-designateclient).
* `recordset list` — Показать список наборов записей (python-designateclient).
* `recordset set` — Задать свойства набора записей (python-designateclient).
* `recordset show` — Показать детали набора записей (python-designateclient).
* `region create` — Создать новый регион.
* `region delete` — Удалить регион(ы).
* `region list` — Показать список регионов.
* `region set` — Задать свойства региона.
* `region show` — Показать детали региона.
* `registered limit create` — Создать зарегистрированный лимит.
* `registered limit delete` — Удалить зарегистрированный лимит.
* `registered limit list` — Показать список зарегистрированных лимитов.
* `registered limit set` — Обновить информацию о зарегистрированном лимите.
* `registered limit show Показать детали` — зарегистрированного лимита.
* `request token authorize` — Авторизовать токен запроса.
* `request token create` — Создать токен запроса.
* `role add` — Добавить назначение роли пользователю или группе в системе, домене или проекте.
* `role assignment list` — Показать список назначений ролей.
* `role create` — Создать новую роль.
* `role delete` — Удалить роль(и).
* `role list` — Показать список ролей.
* `role remove` — Удалить назначение роли в системе, домене или проекте: пользователь/группа.
* `role set` — Задать свойства роли.
* `role show` — Показать детали роли.
* `router add port` — Добавить порт в маршрутизатор.
* `router add route` — Добавить дополнительные статические маршруты в таблицу маршрутизации маршрутизатора.
* `router add subnet` — Добавить подсеть к маршрутизатору.
* `router create` — Создать новый маршрутизатор.
* `router delete` — Удалить маршрутизатор(ы).
* `router list` — Показать список маршрутизаторов.
* `router remove port` — Удалить порт из маршрутизатора.
* `router remove route` — Удалить лишние статические маршруты из таблицы маршрутизации маршрутизатора.
* `router remove subnet` — Удалить подсеть из маршрутизатора.
* `router set` — Задать свойства маршрутизатора.
* `router show` — Показать детали маршрутизатора.
* `router unset` — Снять свойства маршрутизатора.
* `secret container create` — Сохранить контейнер в Barbican (python-barbicanclient).
* `secret container delete` — Удалить контейнер, указав его `href` (python-barbicanclient).
* `secret container get` — Получить контейнер, указав его URI (python-barbicanclient).
* `secret container list` — Показать список контейнеров (python-barbicanclient).
* `secret delete` — Удалить секрет, предоставив его URI (python-barbicanclient).
* `secret get` — Получить секрет, указав его URI (python-barbicanclient).
* `secret list` — Показать список секретов (python-barbicanclient).
* `secret order create` — Создать новую заявку (python-barbicanclient).
* `secret order delete` — Удалить заявку, указав ее `href` (python-barbicanclient).
* `secret order get` — Получить заявку, указав ее `href` (python-barbicanclient).
* `secret order list` — Показать список заявок (python-barbicanclient).
* `secret store` — Сохранить секрет в Barbican (python-barbicanclient).
* `secret update` — Обновить секрет без полезной нагрузки в Barbican (python-barbicanclient).
* `security group create` — Создать новую группу безопасности.
* `security group delete` — Удалить группу(ы) безопасности.
* `security group list` — Показать список групп безопасности.
* `security group rule create` — Создать новое правило группы безопасности.
* `security group rule delete` — Удалить правило(а) группы безопасности.
* `security group rule list` — Показать список правил группы безопасности.
* `security group rule show` — Показать детали правила группы безопасности.
* `security group set` — Задать свойства группы безопасности.
* `security group show` — Показать детали группы безопасности.
* `security group unset` — Снять свойства группы безопасности.
* `server add fixed ip` — Добавить фиксированный IP-адрес на сервер.
* `server add floating ip` — Добавить плавающий IP-адрес на сервер.
* `server add network` — Добавьте сеть к серверу.
* `server add port` — Добавьте порт к серверу.
* `server add security group` — Добавьте группу безопасности к серверу.
* `server add volume` — Добавить том на сервер. Установить `--os-compute-api-version 2.20` или выше, чтобы добавить том на сервер со статусом — `SHELVED` or `SHELVED_OFFLOADED`.
* `server backup create` — Создать образ резервной копии сервера.
* `server create` — Создать новый сервер.
* `server delete` — Удалить сервер(а).
* `server dump create` — Создать файл дампа на сервере(ах).
* `server evacuate` — Эвакуировать сервер на другой хост.
* `server event list` — Показать список последних событий сервера.
* `server event show` — Показать детали событий сервера.
* `server group create` — Создать новую группу серверов.
* `server group delete` — Удалить существующую группу(ы) серверов.
* `server group list` — Показать список всех групп серверов.
* `server group show` — Показать детали группы серверов.
* `server image create` — Создать новый образ диска сервере из существующего сервера.
* `server list` — Показать список серверов.
* `server lock` — Заблокировать сервер(ы). Пользователь, не являющийся администратором, не сможет выполнять действия.
* `server migrate` — Перенести сервер на другой хост.
* `server migrate confirm` — ОТМЕНЕНО: Подтвердить перенос сервера.
* `server migrate revert` — Отменить миграцию сервера.
* `server migration abort` — Отменить текущую миграцию в реальном времени.
* `server migration confirm` — Подтвердить миграцию сервера.
* `server migration force complete` — Принудительно завершить текущую миграцию в реальном времени.
* `server migration list` — Показать список миграций сервера.
* `server migration revert` — Отменить миграции сервера.
* `server migration show` — Показать миграцию для заданного сервера.
* `server pause` — Приостановить работу сервера(ов).
* `server reboot` — Осуществить жесткую или мягкую перезагрузку сервера.
* `server rebuild` — Восстановить сервер.
* `server remove fixed ip` — Удалить фиксированный IP-адрес с сервера.
* `server remove floating ip` — Удалить плавающий IP-адрес с сервера.
* `server remove network` — Удалить все сетевые порты с сервера.
* `server remove port` — Удалить порт с сервера.
* `server remove security group` — Удалить группу безопасности с сервера.
* `server remove volume` — Удалить том с сервера. Установите`--os-compute-api-version 2.20` или выше, чтобы удалить том с сервера со статусом`SHELVED` or `SHELVED_OFFLOADED`.
* `server rescue` — Перевести сервер в режим восстановления.
* `server resize` — Масштабировать сервер до нового шаблона конфигурации.
* `server resize confirm` — Подтвердить изменение размера сервера.
* `server resize revert` — Отменить изменения размера сервера.
* `server restore` — Восстановить сервер(ы).
* `server resume` — Возобновить работу сервера(ов).
* `server set` — Задать свойства — сервера.
* `server shelve` — Заморозить и, при необходимости, выгрузить сервер(ы).
* `server show` — Показать детали сервера. Установите `--os-compute-api-version 2.47` или выше, чтобы увидеть информацию о встроенном шаблоне конфигурации для сервера.
* `server ssh` — SSH к серверу.
* `server start` — Запустить сервер(ы).
* `server stop` — Остановить сервер(ы).
* `server suspend` — Приостановить сервер(ы).
* `server unlock` — Разблокировать сервер(ы).
* `server unpause` — Возобновить работу сервера(ов).
* `server unrescue` — Восстановить сервер из режима восстановления.
* `server unset` — Снять свойства и теги сервера.
* `server unshelve` — Разморозить сервер(ы).
* `server volume list` — Показать список всех томов, подключенных к серверу.
* `server volume update` — Обновить вложение тома на сервере.
* `service create` — Создать новый сервис.
* `service delete` — Удалить сервис(ы).
* `service list` — Показать список сервисов.
* `service provider create` — Создать нового провайдера сервисов.
* `service provider delete` — Удалить провайдера(ов) сервисов.
* `service provider list` — Показать список провайдеров сервисов.
* `service provider set` — Задать свойства провайдера сервисов.
* `service provider show` — Показать детали провайдера сервисов.
* `service set` — Задать свойства сервиса.
* `service show` — Показать детали сервиса.
* `subnet create` — Создать подсеть.
* `subnet delete` — Удалить подсеть(и).
* `subnet list` — Показать список подсетей.
* `subnet pool create` — Создать пул подсетей.
* `subnet pool delete` — Удалить пул подсети(ей).
* `subnet pool list` — Показать список пулов подсетей.
* `subnet pool set` — Задать свойства пулов подсетей.
* `subnet pool show` — Показать детали пулов подсетей.
* `subnet pool unset` — Снять свойства пулов подсетей.
* `subnet set` — Задать свойства подсети.
* `subnet show` — Показать детали подсети.
* `subnet unset` — Снять свойства подсети.
* `tld create` — Создать новый домен верхнего уровня (python-designateclient).
* `tld delete` — Удалить домен(ы) верхнего уровня (python-designateclient).
* `tld list` — Показать список доменов верхнего уровня (python-designateclient).
* `tld set` — Задать свойства домена верхнего уровня (python-designateclient).
* `tld show` — Показать детали домена верхнего уровня (python-designateclient).
* `token issue` — Выпустить новый токен.
* `token revoke` — Отозвать существующий токен.
* `trust create` — Создать новое доверие.
* `trust delete` — Удалить доверие(я).
* `trust list` — Показать список доверий.
* `trust show` —Показать детали доверия.
* `tsigkey create` — Создать новый ключ `tsig` (python-designateclient).
* `tsigkey delete` — Удалить ключ `tsig` (python-designateclient).
* `tsigkey list` — Показать список ключей `tsig` (python-designateclient).
* `tsigkey set` — Задать свойства — ключа `tsig` (python-designateclient).
* `tsigkey show` — Показать детали ключа `tsig` (python-designateclient).
* `usage list` — Показать список использования ресурсов по проектам.
* `usage show` — Показать использование ресурсов для одного проекта.
* `user create` — Создать нового пользователя.
* `user delete` — Удалить пользователя(ей).
* `user list` — Показать список пользователей.
* `user password set` — Изменить текущий пароль пользователя.
* `user set` — Задать свойства пользователя.
* `user show` — Показать детали пользователя.
* `versions show` — Показать доступные версии сервисов.
* `volume attachment complete` — Завершить вложение тома.
* `volume attachment create` — Создать вложение тома
* `volume attachment delete` — Удалить вложение тома.
* `volume attachment list` — Показать список всех вложений тома.
* `volume attachment set` — Обновить вложение тома.
* `volume attachment show` — Показать подробную информацию о вложении тома.
* `volume backup create` — Создать резервную копию нового тома.
* `volume backup delete` — Удалить резервную копию(и) тома.
* `volume backup list` — Показать список резервных копий тома.
* `volume backup record export` — Экспортировать сведения о резервном копировании тома. Резервная информация может быть импортирована в новый экземпляр службы для восстановления.
* `volume backup record import` — Импортировать сведения о резервном копировании тома. Экспортированные данные резервной копии содержат метаданные, необходимые для восстановления на новом или перестроенном экземпляре службы.
* `volume backup restore` — Восстановить резервную копию тома.
* `volume backup set` — Задать свойства резервной копии тома.
* `volume backup show` — Показать детали резервной копии тома.
* `volume backup unset` — Снять свойства резервной копии тома.
* `volume create` — Создать новый том.
* `volume delete` — Удалить том(а).
* `volume group create` — Создать группу томов.
* `volume group delete` — Удалить группу томов.
* `volume group failover` — Бесперебойная репликация для группы томов.
* `volume group list` — Показать список всех групп томов.
* `volume group set` — Обновить группу томов.
* `volume group show` — Показать подробную информацию о группе томов.
* `volume group snapshot create` — Создать моментальный снимок группы томов.
* `volume group snapshot delete` — Удалить моментальный снимок группы томов.
* `volume group snapshot list` — Показать список всех моментальных снимков группы томов.
* `volume group snapshot show` — Показать подробную информацию о моментальном снимке группы томов.
* `volume group type create` — Создать тип группы томов.
* `volume group type delete` — Удалить тип группы томов.
* `volume group type list` — Показать список всех типов групп томов.
* `volume group type set` — Обновить тип группы томов.
* `volume group type show` — Показать подробную информацию о типе группы томов.
* `volume host set` — Установить свойства хоста тома.
* `volume list` — Показать список томов.
* `volume message delete` — Удалить сообщение о сбое тома.
* `volume message list` — Показать список сообщений о сбоях тома.
* `volume message show` — Показать сообщение о сбое тома.
* `volume migrate` — Перенести том на новый хост.
* `volume qos associate` — Привязка спецификации качества сервиса (QoS) к типу тома.
* `volume qos create` — Создать новую спецификацию качества сервиса (QoS).
* `volume qos delete` — Удалить спецификацию качества сервиса (QoS).
* `volume qos disassociate` — Отключить спецификацию качества сервиса (QoS) от типа тома.
* `volume qos list` — Показать список спецификаций качества сервиса (QoS).
* `volume qos set` — Задать свойства спецификации качества сервиса (QoS).
* `volume qos show` — Показать детали спецификации качества сервиса (QoS).
* `volume qos unset` — Снять свойства спецификации качества сервиса (QoS).
* `volume service list` — Список сервисных команд.
* `volume service set` — Задать свойства сервисов тома.
* `volume set` — Задать свойства тома.
* `volume show` — Показать детали тома.
* `volume snapshot create` — Создать новый моментальный снимок тома.
* `volume snapshot delete` — Удалить моментальный снимок(ки) тома.
* `volume snapshot list` — Показать список — моментальных снимков.
* `volume snapshot set` — Задать свойства моментальных снимков тома.
* `volume snapshot show` — Показать детали моментального снимка тома.
* `volume snapshot unset` — Снять свойства — моментального снимка тома.
* `volume transfer request accept` — Принять запрос на передачу тома.
* `volume transfer request create` — Создать запрос на передачу тома.
* `volume transfer request delete` — Удалить запрос(ы) на передачу тома.
* `volume transfer request list` — Показать список всех запросов на передачу тома.
* `volume transfer request show` — Показать детали запроса на передачу тома.
* `volume type create` — Создать новый тип тома.
* `volume type delete` — Удалить тип(ы) тома.
* `volume type list` — Показать список типов тома.
* `volume type set` — Задать свойства типа тома.
* `volume type show` — Показать детали типа тома.
* `volume type unset` — Снять свойства типа тома.
* `volume unset` — Снять свойства тома.
* `zone abandon` — Покинуть зону (python-designateclient).
* `zone axfr` — Выполнить AXFR для зоны (python-designateclient).
* `zone blacklist create` — Создать новый черный список(python-designateclient).
* `zone blacklist delete` — Удалить черный список(python-designateclient).
* `zone blacklist list` — Показать список черных списков (python-designateclient).
* `zone blacklist set` — Задать свойства черного списка (python-designateclient).
* `zone blacklist show` — Показать детали черного списка(python-designateclient).
* `zone create` — Создать новую зону (python-designateclient).
* `zone delete` — Удалить зону (python-designateclient).
* `zone export create` — Экспортировать зону (python-designateclient).
* `zone export delete` — Удалить экспорт зоны (python-designateclient).
* `zone export list` — Показать список экспортов зоны (python-designateclient).
* `zone export show` — Показать детали экспорта зоны — (python-designateclient).
* `zone export showfile` — Показать файл зоны для экспорта зоны (python-designateclient).
* `zone import create` — Импортировать зону из файла в файловой системе (python-designateclient).
* `zone import delete` — Удалить импорт зоны (python-designateclient).
* `zone import list` — Показать список импортов зоны (python-designateclient).
* `zone import show` — Показать детали импорта зоны (python-designateclient).
* `zone list` — Показать список зон (python-designateclient).
* `zone set` — Задать свойства зон (python-designateclient).
* `zone show` — Показать детали зон (python-designateclient).
* `zone transfer accept list` — Список зон, в которые принимается перенос (python-designateclient).
* `zone transfer accept request` — Принять запрос на перенос зоны (python-designateclient).
* `zone transfer accept show` — Показать детали переноса зоны (python-designateclient).
* `zone transfer request create` — Создать новый запрос на перенос зоны (python-designateclient).
* `zone transfer request delete` — Удалить запрос на перенос зоны (python-designateclient).
* `zone transfer request list` — Список запросов на перенос зоны (python-designateclient).
* `zone transfer request set` — Задать свойства запроса на перенос зоны Transfer Request (python-designateclient)
* `zone transfer request show` — Показать детали запроса на перенос зоны(python-designateclient).
