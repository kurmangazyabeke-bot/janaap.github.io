// IT Learning Platform - Global Application State & Logic (3 Courses & 5 Stages Restructured)

// --- INITIALIZE DEFAULT DATA ---
const DEFAULT_COURSES = [
    { id: 'python', title: 'Python Разработка', icon: '🐍', desc: 'Изучите основы программирования на Python: от переменных до создания финального мини-проекта.', lessonsCount: 5 },
    { id: 'cisco', title: 'Cisco Packet Tracer', icon: '🌐', desc: 'Проектирование и моделирование сетей. Настройка IP-адресации, роутеров и создание работающей сети.', lessonsCount: 5 },
    { id: 'arvr', title: 'Технологии AR/VR', icon: '🕶️', desc: 'Мир дополненной и виртуальной реальности. Изучите устройства, 3D-сцены и соберите финальный проект.', lessonsCount: 5 }
];

const DEFAULT_LESSONS = [
    // === COURSE: PYTHON ===
    {
        id: 'py_1',
        courseId: 'python',
        stage: 1,
        title: 'Этап 1. Введение: print, input, переменные',
        readTime: '8 мин',
        content: `
            <h2>Основы Python</h2>
            <p>Ввод и вывод данных — это базовые операции любой программы. На этом этапе мы разберем переменные, а также встроенные функции <code>print()</code> и <code>input()</code>.</p>
            
            <h3>Функция print()</h3>
            <p>Используется для вывода информации на экран. Вы можете передавать ей строки, числа и значения переменных.</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>print("Привет, мир!")
print(2026)
print("Результат:", 5 + 5)</pre>
            </div>
            
            <h3>Функция input()</h3>
            <p>Позволяет считывать данные, введенные пользователем с клавиатуры. Возвращает всегда текстовую строку (тип <code>str</code>).</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>name = input("Введите ваше имя: ")
print("Привет,", name)</pre>
            </div>
            
            <h3>Переменные</h3>
            <p>В Python нет необходимости явно указывать тип переменной (динамическая типизация). Переменная создается при присвоении значения.</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>age = 17          # Целое число (int)
height = 1.75     # Дробное число (float)
city = "Москва"   # Строка (str)</pre>
            </div>
        `,
        quiz: {
            question: 'Какая функция используется для считывания данных, вводимых пользователем с клавиатуры?',
            options: ['print()', 'read()', 'input()', 'get()'],
            answerIndex: 2
        }
    },
    {
        id: 'py_2',
        courseId: 'python',
        stage: 2,
        title: 'Этап 2. Условия: if, else, elif',
        readTime: '10 мин',
        content: `
            <h2>Конструкции ветвления в Python</h2>
            <p>Условный оператор позволяет выполнять различные блоки кода в зависимости от истинности определенных условий.</p>
            
            <h3>Синтаксис if, elif, else</h3>
            <p>В Python блоки кода выделяются <strong>отступами</strong> (обычно 4 пробела), а условия заканчиваются двоеточием <code>:</code>.</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>score = int(input("Введите ваш балл: "))

if score >= 90:
    print("Отлично!")
elif score >= 70:
    print("Хорошо!")
elif score >= 50:
    print("Удовлетворительно.")
else:
    print("Попробуйте еще раз.")</pre>
            </div>
            
            <h3>Операторы сравнения и логики</h3>
            <ul>
                <li><code>==</code> (равенство), <code>!=</code> (неравенство)</li>
                <li><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></li>
                <li>Логические связки: <code>and</code> (И), <code>or</code> (ИЛИ), <code>not</code> (НЕ)</li>
            </ul>
        `,
        quiz: {
            question: 'Как правильно пишется оператор "иначе-если" в синтаксисе Python?',
            options: ['else if', 'elseif', 'elif', 'elsif'],
            answerIndex: 2
        }
    },
    {
        id: 'py_3',
        courseId: 'python',
        stage: 3,
        title: 'Этап 3. Циклы: for, while',
        readTime: '12 мин',
        content: `
            <h2>Повторение кода: Циклы</h2>
            <p>Циклы необходимы, когда требуется выполнить одну и ту же последовательность действий многократно.</p>
            
            <h3>Цикл for</h3>
            <p>Обычно используется для перебора элементов последовательности или работы в числовом диапазоне с помощью <code>range()</code>.</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre># Выведет числа от 0 до 4
for i in range(5):
    print("Счетчик равен:", i)</pre>
            </div>
            
            <h3>Цикл while</h3>
            <p>Выполняет блок кода до тех пор, пока условие остается истинным (True).</p>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>count = 1
while count <= 3:
    print("Шаг №", count)
    count += 1</pre>
            </div>
        `,
        quiz: {
            question: 'Какое значение переменной count завершит выполнение цикла "while count < 5:"?',
            options: ['4', '0', '5', '3'],
            answerIndex: 2
        }
    },
    {
        id: 'py_4',
        courseId: 'python',
        stage: 4,
        title: 'Этап 4. Списки',
        readTime: '11 мин',
        content: `
            <h2>Списки (List) в Python</h2>
            <p>Список — это упорядоченная, изменяемая коллекция элементов, которая может содержать данные любых типов. Элементы списка записываются в квадратных скобках <code>[]</code>.</p>
            
            <h3>Создание и базовые операции</h3>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>fruits = ["яблоко", "банан", "апельсин"]
print(fruits[0]) # Выведет: яблоко (индексация начинается с 0)</pre>
            </div>
            
            <h3>Методы работы со списками</h3>
            <ul>
                <li><code>append(item)</code> — добавляет элемент в конец списка.</li>
                <li><code>remove(item)</code> — удаляет первое вхождение элемента из списка.</li>
                <li><code>len(list)</code> — возвращает длину (количество элементов) списка.</li>
            </ul>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>numbers = [10, 20]
numbers.append(30)
print(len(numbers)) # Выведет: 3</pre>
            </div>
        `,
        quiz: {
            question: 'Какой метод добавляет элемент в конец списка?',
            options: ['add()', 'push()', 'insert()', 'append()'],
            answerIndex: 3
        }
    },
    {
        id: 'py_5',
        courseId: 'python',
        stage: 5,
        title: 'Этап 5. Финальный мини-проект',
        readTime: '15 мин',
        content: `
            <h2>Создание текстового калькулятора</h2>
            <p>Поздравляем! Вы добрались до финала курса Python. В качестве итогового задания мы соберем калькулятор, который запрашивает у пользователя два числа, знак операции и выводит результат.</p>
            
            <h3>Полный код проекта:</h3>
            <div class="code-block-wrapper">
                <span class="code-lang-label">python</span>
                <pre>num1 = float(input("Введите первое число: "))
operation = input("Введите операцию (+, -, *, /): ")
num2 = float(input("Введите второе число: "))

if operation == '+':
    result = num1 + num2
elif operation == '-':
    result = num1 - num2
elif operation == '*':
    result = num1 * num2
elif operation == '/':
    if num2 != 0:
        result = num1 / num2
    else:
        result = "Ошибка: деление на ноль!"
else:
    result = "Неверная операция"

print("Результат:", result)</pre>
            </div>
            <p>Проанализируйте код выше. Он использует все изученные навыки: ввод-вывод данных, преобразование типов, условные конструкции и математические операции.</p>
        `,
        quiz: {
            question: 'Зачем в финальном коде калькулятора проверяется условие "if num2 != 0:" при операции деления?',
            options: ['Чтобы избежать ошибки деления на ноль', 'Чтобы округлить результат', 'Для проверки, что число целое', 'Это не обязательно'],
            answerIndex: 0
        }
    },

    // === COURSE: CISCO PACKET TRACER ===
    {
        id: 'cisco_1',
        courseId: 'cisco',
        stage: 1,
        title: 'Этап 1. Основы сетей: роутер, хаб, свитч, сервер, компьютер',
        readTime: '12 мин',
        content: `
            <h2>Сетевое оборудование в Cisco Packet Tracer</h2>
            <p>Компьютерная сеть состоит из конечных узлов и промежуточных устройств, обеспечивающих связь. Давайте разберем основные элементы:</p>
            
            <h3>1. Компьютер (PC) / Конечные устройства</h3>
            <p>Источники и получатели информации в сети (ПК, ноутбуки, принтеры, смартфоны).</p>
            
            <h3>2. Хаб (Концентратор)</h3>
            <p>Устаревшее устройство физического уровня. Получает данные на один порт и дублирует их на ВСЕ остальные порты. Неэффективен, создает коллизии.</p>
            
            <h3>3. Свитч (Коммутатор)</h3>
            <p>Интеллектуальное устройство канального уровня (L2). Анализирует MAC-адреса и пересылает данные строго получателю, предотвращая лишний трафик.</p>
            
            <h3>4. Роутер (Маршрутизатор)</h3>
            <p>Устройство сетевого уровня (L3). Соединяет разные сети и определяет наилучший маршрут доставки пакетов на основе IP-адресов.</p>
            
            <h3>5. Сервер</h3>
            <p>Мощный компьютер, предоставляющий определенные службы клиентам (веб-страницы, базы данных, IP-адреса).</p>
        `,
        quiz: {
            question: 'Какое устройство пересылает кадры данных только конкретному получателю на основе таблицы MAC-адресов?',
            options: ['Хаб (Концентратор)', 'Свитч (Коммутатор)', 'Повторитель', 'Кабель'],
            answerIndex: 1
        }
    },
    {
        id: 'cisco_2',
        courseId: 'cisco',
        stage: 2,
        title: 'Этап 2. IP-адресация: IP, шлюз, DNS, локальная сеть',
        readTime: '10 мин',
        content: `
            <h2>Основы адресации в сетях</h2>
            <p>Чтобы устройства могли обмениваться сообщениями, каждое из них должно обладать уникальным адресом.</p>
            
            <h3>IP-адрес</h3>
            <p>Уникальный числовой идентификатор устройства в сети. Самый популярный стандарт — IPv4 (например, <code>192.168.1.5</code>).</p>
            
            <h3>Маска подсети (Subnet Mask)</h3>
            <p>Определяет, какая часть IP-адреса относится к адресу сети, а какая — к адресу самого узла (например, маска <code>255.255.255.0</code> означает, что первые три октета — адрес сети).</p>
            
            <h3>Основной шлюз (Default Gateway)</h3>
            <p>IP-адрес роутера, к которому компьютер обращается, если ему нужно отправить пакет за пределы своей локальной сети (в Интернет).</p>
            
            <h3>DNS-сервер</h3>
            <p>Сервер, который преобразует понятные человеку доменные имена (yandex.ru) в числовые IP-адреса.</p>
        `,
        quiz: {
            question: 'Куда компьютер отправляет пакеты, если адрес назначения находится вне его локальной сети?',
            options: ['На DNS-сервер', 'На основной шлюз (Default Gateway)', 'На коммутатор', 'На веб-сервер'],
            answerIndex: 1
        }
    },
    {
        id: 'cisco_3',
        courseId: 'cisco',
        stage: 3,
        title: 'Этап 3. Настройка роутера в CLI',
        readTime: '13 мин',
        content: `
            <h2>Конфигурирование маршрутизаторов Cisco</h2>
            <p>Роутеры Cisco настраиваются через интерфейс командной строки (CLI). Рассмотрим базовые команды для активации интерфейса и назначения IP.</p>
            
            <h3>Алгоритм настройки интерфейса:</h3>
            <ol>
                <li>Вход в привилегированный режим: <code>enable</code></li>
                <li>Вход в режим конфигурации: <code>configure terminal</code></li>
                <li>Выбор интерфейса: <code>interface GigabitEthernet0/0</code></li>
                <li>Назначение IP и маски: <code>ip address 192.168.1.1 255.255.255.0</code></li>
                <li>Включение порта (по умолчанию они выключены): <code>no shutdown</code></li>
            </ol>
            
            <div class="code-block-wrapper">
                <span class="code-lang-label">Cisco CLI</span>
                <pre>Router> enable
Router# configure terminal
Router(config)# interface GigabitEthernet 0/0
Router(config-if)# ip address 192.168.1.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# end
Router# write memory  (сохранить настройки)</pre>
            </div>
        `,
        quiz: {
            question: 'Какая команда используется в настройках интерфейса Cisco CLI для его включения (активации)?',
            options: ['enable port', 'no shutdown', 'startup', 'interface up'],
            answerIndex: 1
        }
    },
    {
        id: 'cisco_4',
        courseId: 'cisco',
        stage: 4,
        title: 'Этап 4. Серверы и службы: DHCP, DNS, Web Server',
        readTime: '11 мин',
        content: `
            <h2>Сетевые службы</h2>
            <p>В Cisco Packet Tracer вы можете настроить виртуальный сервер для развертывания ключевых сетевых служб.</p>
            
            <h3>DHCP (Dynamic Host Configuration Protocol)</h3>
            <p>Автоматически раздает IP-адреса, маски и шлюзы всем новым компьютерам в локальной сети, избавляя администратора от ручной настройки.</p>
            
            <h3>DNS (Domain Name System)</h3>
            <p>Сопоставляет текстовые доменные имена с IP-адресами. В настройках службы DNS на сервере создается запись, например: <code>www.itlearn.local</code> -> <code>192.168.1.100</code>.</p>
            
            <h3>HTTP / Web Server</h3>
            <p>Сервер, хранящий HTML-страницы. Вкладка **Services -> HTTP** позволяет отредактировать файл index.html. Если с ПК ввести в браузере IP-адрес сервера, откроется эта страница.</p>
        `,
        quiz: {
            question: 'Какая служба отвечает за автоматическую выдачу IP-адресов компьютерам в локальной сети?',
            options: ['DNS', 'HTTP', 'DHCP', 'FTP'],
            answerIndex: 2
        }
    },
    {
        id: 'cisco_5',
        courseId: 'cisco',
        stage: 5,
        title: 'Этап 5. Финальный проект: собрать простую сеть',
        readTime: '15 мин',
        content: `
            <h2>Сборка и проверка сети под ключ</h2>
            <p>Итоговое задание для закрепления навыков проектирования сетей.</p>
            
            <h3>Архитектура сети:</h3>
            <ul>
                <li>Разместите на рабочей области: <strong>1 роутер 2911</strong>, <strong>1 свитч 2960</strong>, <strong>2 компьютера (PC)</strong> и <strong>1 сервер</strong>.</li>
                <li>Соедините компьютеры и сервер со свитчем, а свитч подключите к порту GigabitEthernet0/0 роутера.</li>
                <li>Настройте порт роутера: IP <code>192.168.10.1</code>, маска <code>255.255.255.0</code>. Выполните команду <code>no shutdown</code>.</li>
                <li>Настройте на сервере службу DHCP (укажите пул адресов, шлюз <code>192.168.10.1</code>). Включите службу.</li>
                <li>Перейдите на ПК0 и ПК1, переключите настройки IP с Static на DHCP. Убедитесь, что они получили адреса вида <code>192.168.10.X</code>.</li>
                <li>Выполните пинг с ПК0 на ПК1 и на роутер. Сеть успешно спроектирована и функционирует!</li>
            </ul>
        `,
        quiz: {
            question: 'Какой IP-адрес шлюза по умолчанию (Default Gateway) должны получить компьютеры в собранном финальном проекте?',
            options: ['192.168.10.1', '192.168.10.100', '255.255.255.0', '192.168.1.1'],
            answerIndex: 0
        }
    },

    // === COURSE: AR/VR ===
    {
        id: 'arvr_1',
        courseId: 'arvr',
        stage: 1,
        title: 'Этап 1. Что такое AR и VR',
        readTime: '8 мин',
        content: `
            <h2>Погружение в иммерсивные технологии</h2>
            <p>Современные технологии стирают грань между цифровым и физическим миром. Давайте дадим им четкие определения.</p>
            
            <h3>VR (Virtual Reality — Виртуальная реальность)</h3>
            <p>Технология, создающая искусственный мир, полностью изолирующий пользователя от физической реальности. Восприятие происходит через шлемы (VR-гарнитуры), отслеживающие движения головы и рук.</p>
            
            <h3>AR (Augmented Reality — Дополненная реальность)</h3>
            <p>Технология, которая накладывает виртуальные объекты (3D-модели, текст, интерфейсы) на реальное окружение через экран смартфона или специальные прозрачные очки.</p>
            
            <h3>Главное отличие:</h3>
            <p>VR создает полностью новый цифровой мир, а AR дополняет физический мир виртуальными деталями.</p>
        `,
        quiz: {
            question: 'Какая технология полностью блокирует реальный мир для погружения в цифровую среду?',
            options: ['Дополненная реальность (AR)', 'Виртуальная реальность (VR)', 'Смешанная реальность (MR)', '3D Кинематограф'],
            answerIndex: 1
        }
    },
    {
        id: 'arvr_2',
        courseId: 'arvr',
        stage: 2,
        title: 'Этап 2. Устройства VR',
        readTime: '10 мин',
        content: `
            <h2>Современные гарнитуры и оборудование</h2>
            <p>Для взаимодействия с виртуальным пространством используются различные типы шлемов и контроллеров.</p>
            
            <h3>Основные категории VR-устройств:</h3>
            <ul>
                <li><strong>Автономные (Stand-alone) шлемы:</strong> содержат собственный процессор, аккумулятор и память. Не требуют подключения к ПК (например, Meta Quest, Pico 4). Это самый популярный формат.</li>
                <li><strong>Проводные (PC VR) шлемы:</strong> подключаются кабелем к мощному компьютеру. Обеспечивают наилучшее качество графики за счет ресурсов ПК (например, HTC Vive Pro, Valve Index).</li>
            </ul>
            
            <h3>Системы отслеживания (Tracking)</h3>
            <p>Гарнитуры используют датчики и внешние или встроенные камеры (Inside-out tracking) для отслеживания положения в пространстве по 6 степеням свободы (6 DOF) — перемещение вперед/назад, влево/вправо, вверх/вниз и повороты головы.</p>
        `,
        quiz: {
            question: 'Как называются VR-шлемы, не требующие подключения к ПК для своей работы?',
            options: ['Проводные', 'Аналоговые', 'Автономные (Stand-alone)', 'Стриминговые'],
            answerIndex: 2
        }
    },
    {
        id: 'arvr_3',
        courseId: 'arvr',
        stage: 3,
        title: 'Этап 3. Где используется AR/VR',
        readTime: '9 мин',
        content: `
            <h2>Сферы применения иммерсивных технологий</h2>
            <p>Вопреки расхожему мнению, AR/VR — это не только видеоигры. Технологии активно развиваются во многих индустриях:</p>
            
            <h3>Медицина</h3>
            <p>Симуляция хирургических операций для студентов-медиков. Врачи могут попрактиковаться на детальной 3D-модели органа перед настоящим вмешательством.</p>
            
            <h3>Промышленность и инженерия</h3>
            <p>Конструирование автомобилей и самолетов. Инженеры создают виртуальные прототипы и тестируют их аэродинамику или эргономику.</p>
            
            <h3>Образование</h3>
            <p>Виртуальные экскурсии в космос, исторические эпохи или внутрь молекулы на уроках химии.</p>
            
            <h3>Архитектура</h3>
            <p>Виртуальные туры по проектируемым жилым комплексам еще до начала строительства.</p>
        `,
        quiz: {
            question: 'В какой сфере AR/VR помогает проводить виртуальные тренировки сложнейших операций без риска для здоровья пациентов?',
            options: ['В ритейле', 'В медицине', 'В развлекательных аттракционах', 'В логистике'],
            answerIndex: 1
        }
    },
    {
        id: 'arvr_4',
        courseId: 'arvr',
        stage: 4,
        title: 'Этап 4. Основы 3D-сцен',
        readTime: '12 мин',
        content: `
            <h2>Построение трехмерных миров</h2>
            <p>Любая VR-сцена создается в игровом движке (например, Unity или Unreal Engine). Рассмотрим основные понятия 3D-пространства:</p>
            
            <h3>Координатная сетка</h3>
            <p>Положение объектов задается тремя координатами: <strong>X</strong> (ширина), <strong>Y</strong> (высота), <strong>Z</strong> (глубина).</p>
            
            <h3>Игровые объекты (GameObjects)</h3>
            <p>Элементы сцены. Это могут быть 3D-модели, источники света, камеры или звуковые точки.</p>
            
            <h3>Компоненты (Components)</h3>
            <p>Определяют поведение объектов. Например:</p>
            <ul>
                <li><strong>Transform:</strong> позиция, вращение и масштаб.</li>
                <li><strong>Mesh Filter & Renderer:</strong> внешний вид 3D модели.</li>
                <li><strong>Collider:</strong> физические границы объекта для обработки столкновений.</li>
                <li><strong>Rigidbody:</strong> наделяет объект физикой (гравитация, масса).</li>
            </ul>
        `,
        quiz: {
            question: 'Какой компонент в игровом движке Unity отвечает за воздействие физики (гравитации) на 3D-объект?',
            options: ['Transform', 'Collider', 'Rigidbody', 'Mesh Renderer'],
            answerIndex: 2
        }
    },
    {
        id: 'arvr_5',
        courseId: 'arvr',
        stage: 5,
        title: 'Этап 5. Финальный проект',
        readTime: '15 мин',
        content: `
            <h2>Создание интерактивной комнаты в Unity</h2>
            <p>Вы завершаете курс AR/VR! Ваша финальная задача — спроектировать сцену, где пользователь сможет брать виртуальные предметы руками.</p>
            
            <h3>Пошаговый план разработки проекта:</h3>
            <ol>
                <li>Создайте новый 3D-проект в Unity. Импортируйте пакеты <strong>XR Plugin Management</strong> и <strong>XR Interaction Toolkit</strong>.</li>
                <li>Добавьте на сцену плоский пол (Plane) и наложите на него текстуру дерева или бетона.</li>
                <li>Удалите стандартную камеру (Main Camera). Вместо нее добавьте объект <strong>XR Origin (Action-based)</strong> из меню XR. Он создаст шлем и контроллеры рук с настроенным вводом.</li>
                <li>Создайте 3D стол (Cube) и положите на него мяч (Sphere).</li>
                <li>Добавьте к мячу компоненты <code>Rigidbody</code> и <code>XR Grab Interactable</code>. Это автоматически позволит физике управлять мячом, а контроллерам — брать его при нажатии триггера.</li>
                <li>Запустите режим тестирования. Вы можете осматривать комнату и брать предметы со стола!</li>
            </ol>
        `,
        quiz: {
            question: 'Какую библиотеку/пакет нужно импортировать в Unity для быстрого создания интерактивных VR-объектов (контроллеры, захват предметов)?',
            options: ['Vuforia SDK', 'TextMeshPro', 'XR Interaction Toolkit', 'ProBuilder'],
            answerIndex: 2
        }
    }
];

const DEFAULT_LEADERBOARD = [
    { name: 'Мария Петрова', progress: 100, score: 1500, avatar: 'МП' },
    { name: 'Дмитрий Сидоров', progress: 80, score: 1200, avatar: 'ДС' },
    { name: 'Алексей Иванов', progress: 0, score: 0, avatar: 'АИ', isCurrentUser: true }, // Syncs dynamically
    { name: 'Елена Смирнова', progress: 60, score: 900, avatar: 'ЕС' },
    { name: 'Иван Кузнецов', progress: 40, score: 600, avatar: 'ИК' }
];

const DEFAULT_FEEDBACK = [
    { name: 'Дмитрий Сидоров', date: '25.05.2026', text: 'Курс по Cisco Packet Tracer отличный. Шаг с настройкой CLI помог разобраться с консолью!' },
    { name: 'Мария Петрова', date: '24.05.2026', text: 'Очень понравился этап создания VR комнаты в движке Unity, все взлетело с первого раза.' }
];

// --- STORAGE MANAGER ---
const Storage = {
    get: (key, defaultValue) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error('Error reading localStorage', e);
            return defaultValue;
        }
    },
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing localStorage', e);
        }
    }
};

// --- INITIALIZE APPLICATION STATE ---
function initAppState() {
    // We overwrite existing data if courses count is old to prevent caching mismatched states
    const existingCourses = Storage.get('it_courses');
    if (!existingCourses || existingCourses.length !== 3 || existingCourses[0].lessonsCount !== 5) {
        localStorage.removeItem('it_courses');
        localStorage.removeItem('it_lessons');
        localStorage.removeItem('it_leaderboard');
        localStorage.removeItem('student_progress');
    }

    if (!localStorage.getItem('it_courses')) {
        Storage.set('it_courses', DEFAULT_COURSES);
    }
    if (!localStorage.getItem('it_lessons')) {
        Storage.set('it_lessons', DEFAULT_LESSONS);
    }
    if (!localStorage.getItem('it_leaderboard')) {
        Storage.set('it_leaderboard', DEFAULT_LEADERBOARD);
    }
    if (!localStorage.getItem('it_feedback')) {
        Storage.set('it_feedback', DEFAULT_FEEDBACK);
    }
    
    // Users database
    if (!localStorage.getItem('it_users')) {
        Storage.set('it_users', [
            { id: 'admin_1', login: 'admin', password: '123', name: 'Мұғалім (Әкімші)', role: 'teacher' },
            { id: 'user_1', login: 'student1', password: '123', name: 'Алексей Иванов', role: 'student' },
            { id: 'user_2', login: 'student2', password: '123', name: 'Мария Петрова', role: 'student' }
        ]);
    }
    
    // Default logged out state
    if (!localStorage.getItem('current_user')) {
        Storage.set('current_user', {
            id: null,
            name: 'Қонақ',
            role: 'guest',
            isLoggedIn: false
        });
    }
}

initAppState();

// --- STATE GETTERS & MUTATORS ---
const AppState = {
    getCourses: () => Storage.get('it_courses'),
    getLessons: () => Storage.get('it_lessons'),
    getFeedback: () => Storage.get('it_feedback'),
    getUsers: () => Storage.get('it_users', []),
    saveUsers: (users) => Storage.get('it_users', users),
    
    getLeaderboard: () => {
        const lb = Storage.get('it_leaderboard');
        const currentUser = AppState.getCurrentUser();
        // Dynamic update current user rank info
        return lb.map(item => {
            if (item.name === currentUser.name) {
                item.isCurrentUser = true;
                const completionRate = AppState.getOverallCompletionRate(currentUser.id);
                item.progress = Math.round(completionRate);
                const progress = AppState.getStudentProgress(currentUser.id);
                item.score = progress.totalPoints;
            } else {
                item.isCurrentUser = false;
            }
            return item;
        }).sort((a, b) => b.score - a.score);
    },
    
    getStudentProgress: (userId) => {
        const uid = userId || AppState.getCurrentUser().id;
        if (!uid) return { completedLessons: [], quizScores: {}, totalPoints: 0 };
        const key = `student_progress_${uid}`;
        let prog = Storage.get(key);
        if (!prog) {
            prog = { completedLessons: [], quizScores: {}, totalPoints: 0 };
            Storage.set(key, prog);
        }
        return prog;
    },
    
    saveStudentProgress: (userId, progress) => {
        Storage.set(`student_progress_${userId}`, progress);
    },

    getCurrentUser: () => Storage.get('current_user'),
    
    setCurrentUser: (user) => {
        Storage.set('current_user', user);
        window.dispatchEvent(new Event('authStateChanged'));
    },
    
    getOverallCompletionRate: (userId) => {
        const lessons = AppState.getLessons();
        const progress = AppState.getStudentProgress(userId);
        if (!lessons.length) return 0;
        return (progress.completedLessons.length / lessons.length) * 100;
    },
    
    getCourseCompletionRate: (courseId, userId) => {
        const lessons = AppState.getLessons().filter(l => l.courseId === courseId);
        const progress = AppState.getStudentProgress(userId);
        if (!lessons.length) return 0;
        const completedCount = lessons.filter(l => progress.completedLessons.includes(l.id)).length;
        return (completedCount / lessons.length) * 100;
    },

    submitFeedback: (name, text) => {
        const feedbacks = Storage.get('it_feedback');
        const now = new Date();
        const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
        feedbacks.unshift({ name, date: dateStr, text });
        Storage.set('it_feedback', feedbacks);
        showToast('Пікір сәтті жіберілді!', 'success');
    },
    
    completeLesson: (lessonId, quizScore = 100) => {
        const user = AppState.getCurrentUser();
        if (!user || !user.isLoggedIn) return false;
        
        const progress = AppState.getStudentProgress(user.id);
        if (!progress.completedLessons.includes(lessonId)) {
            progress.completedLessons.push(lessonId);
            progress.quizScores[lessonId] = quizScore;
            
            // 100 points per stage completion
            progress.totalPoints = progress.completedLessons.length * 100;
            AppState.saveStudentProgress(user.id, progress);
            
            showToast('Сабақ пен тапсырма орындалды! +100 ұпай.', 'success');
            
            // Sync with leaderboard
            const lb = Storage.get('it_leaderboard');
            let found = false;
            const updatedLb = lb.map(item => {
                if (item.name === user.name) {
                    item.score = progress.totalPoints;
                    item.progress = Math.round(AppState.getOverallCompletionRate(user.id));
                    found = true;
                }
                return item;
            });
            if (!found) {
                updatedLb.push({
                    name: user.name,
                    progress: Math.round(AppState.getOverallCompletionRate(user.id)),
                    score: progress.totalPoints,
                    avatar: user.name.substring(0,2).toUpperCase(),
                    isCurrentUser: true
                });
            }
            Storage.set('it_leaderboard', updatedLb);
            return true;
        }
        return false;
    },
    
    addLesson: (courseId, title, readTime, content, quizQuestion, quizOptions, quizAnswerIndex) => {
        const lessons = AppState.getLessons();
        
        // Find stage number: next stage after maximum existing stage in this course
        const courseLessons = lessons.filter(l => l.courseId === courseId);
        const nextStageNum = courseLessons.length + 1;
        
        const newId = `custom_${Date.now()}`;
        const newLesson = {
            id: newId,
            courseId,
            stage: nextStageNum,
            title: `Этап ${nextStageNum}. ${title}`,
            readTime,
            content,
            quiz: {
                question: quizQuestion,
                options: quizOptions,
                answerIndex: parseInt(quizAnswerIndex, 10)
            }
        };
        lessons.push(newLesson);
        Storage.set('it_lessons', lessons);
        
        // Update course counter
        const courses = AppState.getCourses();
        const updatedCourses = courses.map(c => {
            if (c.id === courseId) {
                c.lessonsCount = (c.lessonsCount || 0) + 1;
            }
            return c;
        });
        Storage.set('it_courses', updatedCourses);
        
        showToast('Сабақ кезеңі сәтті қосылды!', 'success');
        return true;
    }
};

// --- DYNAMIC NOTIFICATIONS (TOASTS) ---
function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'danger') icon = '❌';
    
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// --- UTILITIES FOR DOM / THEME ---
document.addEventListener('DOMContentLoaded', () => {
    // Theme setup
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleUI(savedTheme);
    
    // Theme toggle button
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleUI(newTheme);
            showToast(`${newTheme === 'dark' ? 'Қараңғы' : 'Жарық'} тақырып қосылды`);
        });
    }

    // Hamburger menu setup
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        // Create backdrop if it doesn't exist
        let backdrop = document.getElementById('mobile-backdrop');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.id = 'mobile-backdrop';
            backdrop.className = 'mobile-backdrop';
            document.body.appendChild(backdrop);
        }

        const openMenu = () => {
            hamburger.classList.add('active');
            navLinks.classList.add('mobile-active');
            backdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeMenu = () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('mobile-active');
            backdrop.classList.remove('active');
            document.body.style.overflow = '';
        };

        hamburger.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        backdrop.addEventListener('click', closeMenu);

        // Close on nav link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
    
    // Auth Check
    updateAuthUI();
    window.addEventListener('authStateChanged', updateAuthUI);
});

function updateThemeToggleUI(theme) {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;
    
    if (theme === 'dark') {
        themeBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.32 11.32l.707.707M12 7a5 5 0 100 10 5 5 0 000-10z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    } else {
        themeBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    }
}

function updateAuthUI() {
    const user = AppState.getCurrentUser();
    const loginNavBtn = document.getElementById('login-nav-btn');
    const studentCabinetBtn = document.getElementById('student-cabinet-btn');
    const bnavLogin = document.getElementById('bnav-login');
    const bnavLoginLabel = document.getElementById('bnav-login-label');
    
    if (user.isLoggedIn) {
        if (loginNavBtn) {
            loginNavBtn.innerHTML = `Шығу (${user.name})`;
            loginNavBtn.onclick = () => {
                AppState.setCurrentUser({ ...user, isLoggedIn: false });
                showToast('Сіз жүйеден шықтыңыз');
                setTimeout(() => window.location.href = 'index.html', 800);
            };
        }
        if (studentCabinetBtn) studentCabinetBtn.style.display = 'inline-flex';

        // Bottom nav: show logged-in state
        if (bnavLogin) {
            bnavLogin.classList.add('logged-in');
            bnavLogin.onclick = () => {
                AppState.setCurrentUser({ ...user, isLoggedIn: false });
                showToast('Сіз жүйеден шықтыңыз');
                setTimeout(() => window.location.href = 'index.html', 800);
            };
        }
        if (bnavLoginLabel) bnavLoginLabel.textContent = user.name.split(' ')[0];
    } else {
        if (loginNavBtn) {
            loginNavBtn.innerHTML = 'Кіру';
            loginNavBtn.onclick = () => openAuthModal();
        }
        if (studentCabinetBtn) studentCabinetBtn.style.display = 'none';

        // Bottom nav: show login
        if (bnavLogin) {
            bnavLogin.classList.remove('logged-in');
            bnavLogin.onclick = () => openAuthModal();
        }
        if (bnavLoginLabel) bnavLoginLabel.textContent = 'Кіру';
    }
}

function openAuthModal() {
    let modal = document.getElementById('auth-modal');
    if (!modal) {
        createAuthModalDOM();
        modal = document.getElementById('auth-modal');
    }
    modal.classList.add('active');
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
}

function createAuthModalDOM() {
    const modalDiv = document.createElement('div');
    modalDiv.id = 'auth-modal';
    modalDiv.className = 'modal-overlay';
    modalDiv.innerHTML = `
        <div class="modal-box">
            <button class="modal-close" onclick="closeAuthModal()">&times;</button>
            <h3 class="modal-title">Платформаға кіру</h3>
            <p class="modal-desc">Өз аккаунтыңызбен кіріңіз. Демо-рұқсаттар: (admin/123, student1/123)</p>
            <form id="auth-form" onsubmit="handleAuthSubmit(event)">
                <div class="form-group">
                    <label class="form-label" for="auth-login">Логин</label>
                    <input class="form-input" type="text" id="auth-login" placeholder="student1" required>
                </div>
                <div class="form-group">
                    <label class="form-label" for="auth-password">Құпиясөз</label>
                    <input class="form-input" type="password" id="auth-password" placeholder="123" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%; margin-top: 10px;">Кіру</button>
            </form>
        </div>
    `;
    document.body.appendChild(modalDiv);
}

function handleAuthSubmit(event) {
    event.preventDefault();
    const login = document.getElementById('auth-login').value;
    const pass = document.getElementById('auth-password').value;
    
    const users = AppState.getUsers();
    const user = users.find(u => u.login === login && u.password === pass);
    
    if (user) {
        AppState.setCurrentUser({
            id: user.id,
            name: user.name,
            role: user.role,
            isLoggedIn: true
        });
        showToast('Сәтті кіру!', 'success');
        closeAuthModal();
        if (user.role === 'teacher') {
            setTimeout(() => window.location.href = 'admin.html', 1000);
        } else {
            setTimeout(() => window.location.href = 'dashboard.html', 1000);
        }
    } else {
        showToast('Қате логин немесе құпиясөз', 'danger');
    }
}
function loginAsStudent(id) {
    const users = AppState.getUsers();
    const user = users.find(u => u.id === id);
    if (user) {
        AppState.setCurrentUser({
            id: user.id,
            name: user.name,
            role: user.role,
            isLoggedIn: true
        });
        showToast('Сәтті кіру!', 'success');
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
    }
}
