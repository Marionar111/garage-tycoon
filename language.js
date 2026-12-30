'use strict';
// Translate visible text nodes, never HTML or player input. Longer phrases take priority.
const lexicon=`
Швейная машинка|Sewing machine
Катушки|Spools
Обрезки ткани|Fabric scraps
Сломанный табурет|Broken stool
Лопнувший мяч|Flat ball
Старая гантель|Dumbbell
Рулон мата|Rolled mat
Фишки|Cones
Кинескоп|CRT monitor
Системник|PC case
Клавиатура|Keyboard
Бухта кабеля|Cable coil
Снег · поток|Snow · arrivals
Очистка|Clearing

Камера|Camera
Камеру|Camera
Чаты|Chats
Фотоальбом|Photo album

Последние операции|Recent transactions
Нет операций|No transactions
Задолженности нет|Nothing due
Установить 7 батутов|Install 7 trampolines
Включено в аренду|Included in rent
установить батуты|install trampolines
Зал готов · открой запись на занятие|Gym ready · start sign-ups
убери мусор по жёлтым меткам|clear the yellow markers
Чисто! Открой ПК-клуб в телефоне|All clear! Open the PC club app
Чисто! Установи батуты на Складе|All clear! Install the trampolines in Storage
Чисто! Купи стол на Складе|All clear! Buy the table in Storage
Буран · сильный ветер и снег|Blizzard · high winds and snow
Буран стих · очисти тротуар у своих боксов|Storm over · clear the sidewalk outside your garages
Тротуар расчищен|Sidewalk cleared
Очистить снег|Shovel snow
Сугробы|Snowdrifts
по 3 броска|3 shots each
Играть в 33|Play 33
Сначала закончи матч 33|Finish the match first
слева от мойки|left of the car wash
по три броска|three shots each
Ничья · ставка возвращена|Draw · stake returned
Победа|Win
Поражение|Loss
ставка|stake
выигрыш|payout
возврат|refund

Телевизор|TV
Приставка с экраном|Console with screen
за каждое авто|per car
за гостя|per guest
Из них за ТВ и приставку|Including TV and console
Приставка|Console
ТВ|TV
включено|included
Руслан|Ruslan
Ася|Asya
Кирилл|Kirill
Дина|Dina
Антон|Anton
Карина|Karina
Марат|Marat
Вика|Vika
Двор|Yard
Соседи|Neighbours
ГСК|Co-op
ДЕТЕЙЛИНГ ОТКРЫТ|DETAILING OPEN
Первый клиент|First customer
Фары тряпкой протёр. Теперь у меня два матовых солнца. Спасай!|Wiped my headlights. Now I have two foggy suns. Help!
Проведи по каждой фаре пальцем.|Swipe over each headlight.
Кликни в игру для обзора. Наведи прицел на фару и удерживай левую кнопку мыши или E.|Click to look around. Aim at a headlight and hold LMB or E.
Подсветка покажет, где ещё поработать.|The guide marks unfinished areas.
Отполировать фары|Polish headlights
Вместо этого помыть всю машину|Wash the entire car instead
Записан|Booked
Следом нужна пена|Next wash needs foam
Записать следующего|Book next car
Запись принята · машина приедет, как только освободится бокс|Booked · the car will come as soon as the garage clears
Зажми ЛКМ|Hold LMB
Админ|Admin
Инвентарь|Inventory
Заперто|Locked
Премии и подарки|Gifts and bonuses
+800 ₽ за маникюр|+₽800 per manicure
Супер Мега|Super Mega
Виктор|Victor
Помощь Виктору|Help for Victor
Чемодан Виктора|Victor’s briefcase
Тайник|Lockbox
Дядя Миша · первый заказ|Uncle Misha · first job
Выбрать работу|Choose service
После первого заказа загляни в Чаты. Вывески теперь на Складе. Инвентарь открывается клавишей I или кнопкой с коробкой.|Check Chats after your first job. Signs are in Supplies. Press I or tap the box to open your inventory.
Пока клиент выезжает, запиши следующую машину у ворот. Она приедет без лишнего ожидания.|Book the next car while the current one is leaving to skip the wait.
Первая реклама|First ad
Турбо|Turbo
Метлу нашёл, спасибо. Скинь фотку бокса, покажу мужикам, куда теперь ездить за чистыми фарами.|Found the broom, thanks. Send a photo so I can tell the guys where to get their lights polished.
Сосед уже спрашивал, почём аренда. Сказал, что место занято.|My neighbour asked about rent. Told him the place is taken.
Обслужи первую машину|Finish a car
Санёк|Alex
Три точки|Three spots
Овертайм|Overtime
Кольцо я подкрутил. Теперь, если промажешь, на него уже не свалишь. Забьёшь со всех трёх меток?|I fixed the rim. No more excuses! Can you score from all three spots?
Ладно, мяч твой. А время я запомнил. Реванш завтра?|Fine, keep the ball. I know your time. Rematch tomorrow?
Забей с трёх меток|Score from three spots
Машины района|Local rides
Реснички|Lashes
Ищу свою первую машину для выставки у ТЭЦ. Розовую. С ресничками. Смотри номера, таких у нас тринадцать. Машин, не ресничек.|Looking for my first car for the show. Pink. Eyelashes. Check the plates. Thirteen cars, not eyelashes.
Вот она! На выставку поедем последними, а то все сразу разойдутся.|There it is! Save the best for last at the show.
Собери разные модели|Collect distinct models
Цвет заката|Sunset shades
Сакура|Blossom
Видел горы на стене у ПВЗ? Хочу такие же цвета на ногтях. Образец оставила на столе в салоне.|See the mountains by the pickup point? I want those colours on my nails. The pattern is on the salon table.
Мой первый маникюр с видом на горы. И всё это в гаражах!|My first manicure with a mountain view. In a garage!
Повтори рисунок на обеих руках|Match the design on both hands
Зоя Петровна|Ms Zoya
Ритм сорок плюс|Rhythm 40+
Диско|Disco
Тренер, без поблажек. Сначала фото у ёлки, потом покажешь, как попасть в бит хотя бы восемь раз за занятие.|No excuses, coach. Take a photo of the tree and hit eight beats in a class.
На бис! Я уже позвала половину подъезда. Вторая половина тоже идёт.|Encore! Half my building is coming. The other half is on their way too.
Попади в ритм за одно занятие|Hit beats in one class
Тимур|Tim
Последний автобус|Last bus
Пиксель|Pixel
Парни приехали на двенадцатом и опять пропустили остановку. Сфоткай им вывеску и проведи три сеанса в клубе.|The guys missed the number 12 stop again. Send them a picture of the sign and run three sessions.
На обратный автобус тоже опоздали. Бронируй ещё три места.|Missed the bus home too. Book us three more seats.
Заверши сеансы в ПК-клубе|Finish PC club sessions
Машины|Cars
Гости лаунжа|Lounge guests
Сеансы в клубе|Club sessions
Занятие в зале|Jumping class
Любые заказы|Any jobs
Попадания в кольцо|Baskets
Бросок с 6 м|Score from 6 m
Разные снимки|Distinct photos
Раунд|Round
Задание дня выполнено. Забери премию в телефоне.|Daily task complete. Collect your bonus on the phone.
Премии двора|Yard bonuses
Открыта вывеска|Sign unlocked
Следуй за мятной меткой на карте|Follow the mint marker on the map
Возьми мяч слева от мойки. Бросай с подсвеченной метки.|Take the ball left of the wash. Shoot from the lit spot.
со всех меток по порядку|score from each spot in order
Метка|Spot
Старт с первого броска|First shot starts timer
Новый рекорд|New best
Образец|Pattern
В точку! Как на образце.|Just like the sample!
Родные ворота|Home base
На тротуаре перед боксом 01|Pavement in front of unit 01
Кольцо со двора|Hoop dreams
На площадке слева от мойки|Court left of the wash
Тёплый север|Warm north
Слева на площадке, у ТЭЦ|Left side of the court by the plant
Закат у ПВЗ|Sunset mural
Через переход, между ПВЗ и аркой|Across the street between pickup and the passage
ДВОР  12|YARD  12
За 1 час мы сжигаем 60 минут|We burn 60 minutes in 1 hour
ПАРК   /   КАТОК|PARK   /   RINK
ДО ВСТРЕЧИ!|SEE YOU SOON!
КАТОК|ICE RINK
Вход свободный|Free admission
ГОРЯЧЕЕ КАКАО|HOT COCOA
Ёлка на районе|Holiday tree
Рядом с залом 03, лицом к ёлке|By gym 03 facing the tree
Двенадцатый|Number twelve
У входа в ПК-клуб, лицом к остановке|Outside the PC club facing the bus stop
Сначала закончи текущее действие|Finish your current action first
Выйти|Exit
К выходу|To the exit
К метке|To the marker
Повернуться к метке|Face marker
Ты на месте · поймай объект в кадр|In position · frame the subject
Навести камеру|Aim camera
В кадре|Framed
Снять|Shoot
Не удалось сохранить снимок|Could not save photo
Фото доступно до закрытия страницы. Скачай его из альбома.|Temporary storage only. Download from the album.
Фото со двора|Neighbourhood photos
Фотоальбом|Album
Наш|Our
Вывеска обновлена|Sign updated
Истории и фотоальбом|Stories and photos
Альбом|Album
Вывеска|Sign
Задание дня|Daily task
Выполнено|Complete
Новые задания в полночь по игровым часам.|New tasks at midnight in game.
или|or
Забрать|Collect
Просьбы соседей|Local requests
Прогресс сохраняется сам. За каждую историю ты получишь новую вывеску.|Progress is automatic. Each story unlocks a sign.
Номера машин|Plates
По очереди забей с трёх светящихся кругов. Отсчёт начинается с первого броска.|Score from all three glowing circles in order. The first shot starts the clock.
Личный рекорд|Best time
Продолжить|Continue
Завершить попытку|End run
Сыграть снова|Play again
Начать|Start
Сначала открой маникюр в боксе №2.|Open the nail salon in unit 2 first.
Сначала арендуй зал для джампинга.|Rent the trampoline gym first.
Сначала открой ПК-клуб.|Open the PC club first.
Повтори цвета образца слева направо. Номера на лаках подскажут порядок.|Match the sample from left to right using the numbers on the polish.
Лучший результат|Best score
Сними|Photograph
Посмотреть фото|View photo
Включить камеру|Open camera
Снять метку|Unpin
Отметить цель на карте|Pin on map
Твоя вывеска|Your sign
Награда за историю|Story reward
К вывескам|See signs
Открытки района|Local postcards
Выбери место и дойди до мятной метки. Лучший кадр можно повесить на стену напротив площадки.|Pick a view and walk to the mint marker. Put your favourite photo on the wall across from the court.
На стенде напротив площадки|On display across from the court
На стенд во дворе|Feature on wall
Скачать фото|Download photo
Переснять|Retake
Снимки хранятся только в этом браузере. Повторный кадр заменит предыдущий.|Photos are stored in this browser only. Retaking replaces the previous shot.
Установить|Install
Твоё название|Your garage name
По умолчанию|Default
Нажми на открытый стиль, чтобы применить название. Пустое поле оставит название стиля.|Tap an unlocked style to apply. Leave the field blank for the original name.
Помоги соседям и получи первый стиль. Тогда же сможешь дать боксу своё имя.|Help a neighbour to unlock a style and name your garage.
Вернуть заводскую|Restore original
Все истории пройдены! Радужная подсветка включится с любой твоей вывеской.|All stories complete! Every custom sign now has rainbow lights.
Пройди все шесть историй, чтобы включить радужную подсветку гаража.|Finish all six stories for rainbow garage lights.
Вывеска бокса|Garage sign
Саня предлагает 3–10 л пены в чатах. Ответь ему, чтобы получить доставку.|Sanya offers 3–10 L of foam in Chats. Reply to get a delivery.
Курьер привёз 5 л пены · запас пополнен|Courier delivered 5 L of foam · restocked
От перехода иди направо во двор 05. Забери коробку и установи у ворот своего бокса.|Turn right after the crossing into yard 05. Pick up your parcel and install it at your door.
во двор|into the yard
пункт выдачи ЗОНЗОН|ZonZon pickup
Переход → ПВЗ 05|Crossing → Pickup 05
ТЭЦ|CHP
ПВЗ 05 · переход 12|Pickup 05 · crossing 12
ДЕПО|DEPOT
После джампинга арендуй бокс №4 в Объявах. Купи ПК и запускай сеансы в приложении клуба или найми администратора.|After opening the gym, rent unit 4 in Listings. Buy a PC and start sessions in the club app or hire a manager.
ПК-клуб|PC club
ПК-КЛУБ|PC CLUB
Сначала арендуй бокс №4 в Объявах|Rent unit 4 in Listings first
Администратор ПК-клуба|PC club manager
Сам запускает каждый сеанс.|Starts every session automatically.
Нанять администратора|Hire manager
Администратор в штате|Manager hired
Объявы → бокс №4 · ПК-клуб|Listings → unit 4 · PC club
ПК-клуб открыт · купи первый компьютер|PC club open · buy your first PC
купи первый компьютер|buy your first PC
ПЕНА  /  5 Л|FOAM  /  5 L
БЕСПЛАТНО|FREE
Снять бокс №4|Rent unit 4
Два зала · 126 м²|Two rooms · 126 m²
Сначала открой джампинг.|Open the gym first.
гость ждёт запуска|guest waiting to start
Ждёт запуска|Waiting
Идёт с улицы|Arriving
Идёт к месту|Taking a seat
Уходит|Leaving
пустой зал|empty room
Начать сеанс|Start session
Управление клубом|Manage club
В игре · выручка клуба|Playing · club sales
В телефоне время на паузе. Закрой его, чтобы пришли гости.|Time is paused. Close the phone to let guests arrive.
Компьютер №|Computer #
купи четыре ПК для открытия зала|buy four PCs to unlock
два компьютера|two PCs
Зона PS5|PS5 area
Автомат с едой|Snack machine
Автомат ·|Snacks ·
за каждый сеанс|per session
за сеанс|per session
сеанс|session
нужна замена техники|replace broken equipment
Нужна замена|Broken
Заменить ·|Replace ·
Мышь|Mouse
Клавиатура|Keyboard
Монитор|Monitor
заверши оснащение|finish outfitting the club
Оформление применено|Decor applied
Оба стиля сразу|Both styles instantly
Оформление гаражей|Garage decor
Улучшения|Upgrades
ВЫДАЧА|PICKUP
ПВЗ 05 · ваши заказы прибыли|Pickup 05 · your orders arrived
ЗОНЗОН · ваши заказы прибыли в ПВЗ 05. Доставка доступна в приложении.|ZonZon · Orders ready at pickup 05. Delivery is available in the app.
ПВЗ 05 · самовывоз или доставка в ЗОНЗОН|Pickup 05 · collect or book ZonZon delivery
Курьер · установка через 10 с игры|Courier · installed in 10 s of play
До гаража с установкой · 10 с|Garage delivery and setup · 10 s
Заказать доставку|Book delivery
Самовывоз · маршрут|Pickup directions
Доставка доступна после прибытия в ПВЗ.|Book delivery once your items reach pickup.
Отпусти в зелёной зоне|Release in the green zone
Удерживай для броска|Hold to shoot
Удерживай E|Hold E
Отойди от кольца|Step back from the hoop
Недолёт|Too short
Перелёт|Too far
Курьер · установка через 25 с игры|Courier · installation in 25 s of play
Установка через 25 с игры. Доставка включена в цену.|Installed in 25 s of play. Price includes delivery.
Курьер|Courier
ПВЗ · бесплатно|Free pickup
Снегопад|Heavy snow
Лёгкий снег|Light snow
ЗОНЗОН · заказы идут 25 секунд игрового времени. Дождись уведомления. Забери коробку в ПВЗ 05 или закажи доставку внизу ЗОНЗОН.|ZonZon takes 25 seconds of play. Wait for the notice, then collect at 05 or book delivery at the bottom of ZonZon.
На Складе доступны три набора отделки. Для финала полностью оснасти ПК-клуб, установи все 14 улучшений и проведи три оплаченных занятия. После награды игра продолжается.|Three decor packs are available in Storage. Fully equip the PC club, install all 14 upgrades and run three paid classes to finish. Play continues after the reward.
Баскетбол слева от мойки. Возьми мяч, зажми E или кнопку броска и отпусти в зелёной зоне.|Basketball is left of the car wash. Take the ball, hold E or the shot button and release in the green zone.
ПВЗ|Pickup
ЗОНЗОН · выдача через 25 с игры|ZonZon · ready in 25 game seconds
ЗОНЗОН · забери заказ в ПВЗ 05|ZonZon · collect at pickup 05
ЗОНЗОН · ПВЗ во дворе 05 за переходом|ZonZon · pickup 05 across the road
ЗОНЗОН · установи у ворот|ZonZon · install at gate
Диско-шар|Disco ball
Стойка инструментов|Tool rack
Мастер работает на 15% быстрее|15% faster detailing staff
Гримёрное зеркало|Vanity mirror
за маникюр|per manicure
за занятие|per class
Заказать|Order
Нести в бокс|Take to unit
В пути|In transit
В ПВЗ|At pickup
Установить|Install
Сначала отнеси коробку в гараж|Deliver your box first
пока нет заказов|no orders yet
Забрать заказ|Collect order
пройди во двор|enter the courtyard
К переходу|To the crossing
Премия за прохождение|Completion bonus
Поздравляем, магнат!|Congratulations, tycoon!
Все четыре бокса открыты, клуб оснащён, занятия проведены. Теперь можно играть в свободном режиме.|All four units are open, the club is equipped and classes are complete. Enjoy free play!
Баскетбол|Basketball
Продолжить игру|Continue playing
Мои заказы|My orders
доставка за 25 с игры|ready in 25 game seconds
Забери в ПВЗ и установи у ворот.|Collect at pickup 05 and install at your gate.
Попадание!|Basket!
Бросок|In flight
Наведи прицел на кольцо · бросай в зелёной зоне|Aim at the rim · shoot in the green zone
Бросить|Shoot
Прицелиться|Aim
Взять мяч|Take ball
Сесть за стол|Sit at the desk
Лера|Lera
Оля|Olya
Алина|Alina
Маша|Masha
Соня|Sonya
Лак|Nail polish
Веди кистью по ногтю от основания к кончику|Brush each nail from base to tip
Гаражный джаз|Garage jazz
Снег за окном|Winter bells
Дождь по крыше|Rain on the roof
Электропиано и бас|Electric piano and bass
Колокольчики и мягкие аккорды|Chimes and soft chords
Тихий дождь без музыки|Soft rain without music
Фоновый звук|Background audio
Начислить|Add
Тестовое пополнение|Test credit
В коробке 5 л пены для мойки|5 L of detailing foam in the box
Вернись к воротам 01 и прими доставку|Go to gate 01 and complete delivery

Найм · теперь доступен детейлер|Hiring · detailer unlocked
открыт доступ к боксу №|unlocked unit #
Цель района выполнена · золотая вывеска!|District goal complete · gold sign unlocked!
Для мойки нужно 2,4 л пены|You need 2.4 L of foam for a wash
Личный перерыв · подойди к правой стене|Personal break · walk to the right wall
Карта района|District map
Синяя точка · ты здесь|Blue dot · you are here
Бета-банк|Legacy bank
Пока тихо.|All quiet.

Ржавый Болт|Rusty Bolt
ГСК|Co-op
ГАРАЖНЫЙ|GARAGE
МАГНАТ|TYCOON
Полгода на складе. В кармане 50 000 ₽. Оставь 22 000 ₽ на оборудование. Ищи гараж до 20 тысяч, напиши владельцу и убери хлам.|Six months of warehouse shifts saved you 50,000 ₽. Keep 22,000 ₽ for equipment. Find a garage under 20,000 ₽, message the owner and clean it up.
Как тебя зовут?|What’s your name?
Введите имя|Enter your name
Начать поиск помещения|Find a garage
Игрок|Player
Евро-бокс с подъёмником, 60 м²|Modern unit with a lift, 60 m²
Свежий ремонт, отопление, охрана.|Refurbished, heated and secure.
Артур Геннадьевич|Artur G.
Здравствуйте! Меня зовут|Hello! My name is
готов снять ваш бокс 60 м², деньги на руках, хочу открыть детейлинг.|I’d like to rent your 60 m² garage for a detailing shop. I have cash ready.
Добрый день. Пацанам без опыта и ИП не сдаю — ушатаете новый ремонт за неделю.|No experience or business license? You’ll wreck the place in a week. Pass.
Тёплый гараж на 2 машины, 80 м²|Heated two-car garage, 80 m²
Вода, 380В, высокие ворота.|Water, 380 V power and tall doors.
Виктор|Victor
Приветствую! Это|Hi! It’s
Гараж ещё свободен? Заеду сегодня, оплачу сразу!|Still available? I can move in and pay today!
Уже задаток внесли под кузовной сервис. Неактуально.|A body shop already put down a deposit. Sorry.
Капитальный бокс у ТЦ, 70 м²|Garage near the mall, 70 m²
Первая линия, высокий трафик.|Busy street frontage.
Олег Борисыч|Oleg B.
Добрый день!|Hi there!
беспокоит. Интересует аренда вашего бокса 70 м² под автоуслуги.|here. I’m interested in your 70 m² garage for auto services.
Сдаю строго под чистый склад по безналу. Автомойки не интересуют.|Dry storage only. Bank transfers only. No car washes.
Гараж в ГСК «Ржавый Болт», 35 м²|Rusty Bolt garage, 35 m²
Разовый платёж. Требует уборки.|One-time fee. Needs cleaning.
Домой можно уехать с остановки напротив ПК-клуба. У двери квартиры нажми E, чтобы вернуться. Вещи для дома ищи в ZonZon, награды — в Достижениях.|Head home from the bus stop across from the PC club. Press E at your front door to return. Find furniture in ZonZon and rewards in Achievements.
Достижения|Achievements
Прогресс и награды|Progress and rewards
С установкой · 10 с|With installation · 10s
Дядя Миша|Uncle Misha
Дядь Миш, привет! Я|Hi Uncle Misha! I’m
готов снять ваш гараж за 15 000 ₽. Сам всё отмою и приберу!|I’ll take it for 15,000 ₽ and clean it myself!
О, деловой подход|That’s the spirit
Забирай, если паутины не боишься. Ключи у сторожа!|If you don’t mind cobwebs, it’s yours! Get the keys from the guard.
Метлу верни сторожу.|Return the broom to the guard.
Не хватает|You need another
/мес|/month
Все|All
По цене|By price
До 20 тыс.|Under 20k
Свободен|Available
Отказ|Declined
Написать|Message
Снять за|Rent for
к объявлениям|back to listings
Отправить сообщение|Send message
Статистика|Stats
Банк|Bank
Склад|Supplies
Найм|Hiring
МКарты|Maps
ЗОНЗОН|ZonZon
Налог|Tax
Объявы|Listings
Помощь|Help
Настройки|Settings
Уведомления|Notifications
заказов|jobs
Ясно|Clear
Дождь|Rain
Удалить прогресс и начать заново?|Delete your progress and restart?
Начать заново|Start over
Язык / Language|Language
Графика|Graphics
Низкая|Low
Средняя|Medium
Высокая|High
На слабых устройствах отключи тени низким качеством.|Choose Low to disable shadows on slower devices.
Музыка|Music
Горячая клавиша|Shortcut
Как играть|How to play
Выкл.|Off
Вкл.|On
Мойка ВД, пеногенератор и пылесос|Pressure washer, foam cannon and vacuum
Детейлинг открыт! Принимай первую машину.|Detailing is open! Take your first car.
Маникюрный стол и УФ-лампа|Nail desk and UV lamp
Маникюр открыт слева в боксе №2.|The nail salon is open on the left in unit 2.
Открыть кальянную справа|Open the lounge on the right
Пикми-зал в сборе!|Pick Me Studio is complete!
Две зоны · под салон и лаунж|Two spaces for nails and a lounge
Спортивный зал · 7 батутов|Fitness studio with 7 trampolines
Арендовано|Rented
Свободно|Available
Позже|Locked
пример обстановки|sample interior
Снять бокс №|Rent unit #
Бокс №|Unit #
Бокс 0|Unit 0
бокс №|unit #
твой! Купи стол на Складе.|is yours! Buy a desk in Supplies.
открыт! Набери группу на джампинг.|is open! Recruit a jump class.
Сначала открой детейлинг|Open the detailing shop first
Сначала открой кальянную|Open the lounge first
разовый платёж. На фото пример обстановки.|one-time fee. Photos show sample interiors.
Выполни заказы|Jobs required
Сначала убери весь хлам в гараже.|Clean up all the junk in the garage first.
Аренда гаражей|Rent garages
Всё открыто!|Everything unlocked!
Пена|Foam
Лаки|Polish
Миксы и угли|Blends and coals
Миксы|Blends
Расширение|Expansion
Расходники|Consumables
Недостаточно денег|Insufficient funds
Налог оплачен|Tax paid
Команда гаража|Garage team
СОТРУДНИКИ|TEAM
в штате|on staff
В штате|Hired
ИП|IP
ИЛ|IL
АР|AR
Илья · детейлер|Ilya · detailer
Уровень|Level
скорость|speed
Выполняет все заказы. Доля мастера 28%.|Handles every job for a 28% cut.
Нанять мойщика|Hire detailer
Обучить|Train
скорости|speed
Высший уровень|Max level
Ирина · маникюр|Irina · nails
За работу мастера ты получаешь|Your share per job is
Нанять мастера маникюра|Hire nail technician
Артур · кальянщик|Artur · lounge
Нанять кальянщика|Hire lounge attendant
В телефоне игровое время на паузе.|The phone pauses game time.
РЕЙТИНГ|RATING
Чем выше рейтинг, тем быстрее приходят гости.|Higher ratings attract customers faster.
Отзывы|Reviews
Пока отзывов нет.|No reviews yet.
ВЫРУЧКА|REVENUE
Средний чек|Average sale
Покупки и аренда|Purchases and rent
Налоги|Taxes
Итого|Net
Проценты по закрытым кредитам|Interest on closed loans
Рекорд дня|Best day
Без тела кредита|Excludes loan principal
до обновления выполнено заказов|jobs before update
Операции|Activity
Товары для гаража|Garage goods
Сначала арендуй этот бокс в «Объявах».|Rent this unit in Listings first.
Мебель и свет|Furniture and lighting
Отделка|Finishes
Мягкая обивка|Soft upholstery
Три полки|Three shelves
Дуб и сталь|Oak and steel
Три секции|Three sections
Установлено|Installed
Установлен|Installed
Купить диван|Buy sofa
Купить неон|Buy neon
Купить|Buy
Диван|Sofa
Меньше жалоб|Fewer complaints
Неон|Neon
за авто|per car
СЧЁТ|BILL
К оплате|Amount due
Уплачено|Paid
Сегодня заработано|Earned today
В полночь · 8% выручки за день|Midnight · 8% of daily sales
Прогноз|Estimate
начислено|billed
Автооплата|Auto pay
Оплатить|Pay
Банкротство|Bankruptcy
Срок кредита истёк. На счёте|Your loan came due. Balance
долг|debt
Выполнено заказов|Completed jobs
УБОРКА · 5 ИЗ 5|CLEANUP · 5 OF 5
Открыть детейлинг|Open detailing shop
Осталось купить оборудование через приложение «Склад».|Buy your equipment in Supplies to get started.
Открыть Склад|Open Supplies
Детейлинг открыт!|Detailing shop open!
Прими клиента у ворот. На телефоне проводи пальцем по машине. Обойди кузов, нанеси пену и смой её водой. Крыша видна сбоку. На компьютере используй E и левую кнопку мыши. Esc вернёт курсор.|Take a job at the gate. Walk around the car, apply foam and rinse it off. Reach the roof from the side. Swipe over the car on touchscreens. On desktop use E and the left mouse button. Esc releases the pointer.
В гараж|Enter garage
ОТЧЁТЫ|REPORTS
Доходы от заказов и расходы|Job revenue and expenses
Рабочий экран телефона|Home screen
ФИНАНСЫ|FINANCE
Кредиты и погашение|Loans and payments
Игра и устройство|Game and device
Аренда|Rent
Гаражи и переписка|Garages and messages
ИНВЕНТАРЬ|INVENTORY
Оборудование и расходники|Equipment and supplies
КОМАНДА|TEAM
Сотрудники для твоего гаража|Staff for your garage
КАРТА И ОТЗЫВЫ|MAP AND REVIEWS
Выбери место для маршрута|Pick a destination
МАРКЕТПЛЕЙС|MARKETPLACE
Улучшения для бокса|Garage upgrades
ИГРОВЫЕ ПЛАТЕЖИ|PAYMENTS
Начисления за время работы|Your sales tax
Мой гараж|My garage
Сложить|Fold
Развернуть|Unfold
К экрану|To screen
Повернуть|Flip
К объявлениям|Back to listings
Домой|Home
Убрать телефон|Put phone away
Статус и управление справа|Status and controls
Объявления|Listings
Любой вариант доступен сразу. Выбери гараж и напиши владельцу.|Choose any garage and message its owner.
«Хочу как у начальницы, только дороже». Выбери лак и покрась все пять ногтей.|“Like my boss’s, only more expensive.” Choose a polish and paint all five nails.
Высушить под УФ-лампой|Cure under UV lamp
Ногти огонь. Пока сушила, мне ещё и фары протёрли.|Love the nails. They even cleaned my headlights while I waited.
Переложи три уголька щипцами на чашу.|Use the tongs to put three coals on the bowl.
На чаше|On the bowl
Уголь|Coal
Прогрев · цель|Heat · target
Раздуть угли|Fan coals
Перегрев! Сброс до 25%|Too hot! Back to 25%
Подать гостю|Serve guest
Микс шикарный. Аромат шин в подарок.|Great blend. Free tire aroma.
Вкус перепутали!|Wrong flavor!
Раскурить|Warm up
Отойти|Step away
Ледяной Арбуз + Мята|Iced Watermelon + Mint
Хочу что-то свежее|Something fresh, please
Манго-Маракуйя|Mango Passionfruit
Сделайте тропический микс|Make me a tropical mix
Ягодный Пунш с холодком|Chilled Berry Punch
Хотим густой Ягодный Пунш с холодком|We’d like a rich Chilled Berry Punch
Цитрусовый Фреш|Fresh Citrus
Забейте бодрящий Цитрусовый Фреш|I’ll take a refreshing Fresh Citrus
Детейлинг|Detailing
Пикми-зал|Pick Me Studio
Джампинг|Jumping
Маникюр|Nails
Кальянная|Lounge
СДАЮ  •  ДЯДЯ МИША|TO LET  •  UNCLE MISHA
Старая паутина|Cobwebs
Канистра масла|Oil can
Куча хлама|Junk pile
Лысая покрышка|Bald tire
Ржавые банки|Rusty cans
Сохранение недоступно|Unable to save
День|Day
Ночь|Night
Утро|Morning
Вечер|Evening
Достать телефон|Open phone
Телефон|Phone
А диван где?|Where’s the sofa?
Новый отзыв в МКартах|New Maps review
Мастер сделал отличный маникюр.|Great nail service.
Микс приготовили вовремя!|Blend ready on time!
пришёл гость|a guest arrived
Убрать|Clean up
Ближе всего|Nearest
В гараже чисто|Garage is clean
делится остатками|has spare supplies
Забрать 3 л пены|Take 3 L of foam
Забрать 2 л пены|Take 2 L of foam
Следующий клиент через|Next customer in
пена|foam
Принять клиента|Take job
Клиент едет по улице|Customer approaching
Клиент паркуется|Customer parking
Водитель идёт к машине|Driver returning
Выезд на дорогу|Merging
Клиент уезжает|Customer leaving
Машина заезжает|Car pulling in
Водитель выходит|Driver getting out
Водитель садится|Driver getting in
Нет пены|Out of foam
Заказать на Складе|Order supplies
Гость отдыхает|Guest relaxing
Гость идёт к дивану|Guest walking to sofa
Зайди в зал · маникюр слева, кальянная справа|Go inside · nails left, lounge right
бронь через|booking in
Ждём гостя|Waiting for guest
Маникюрный стол|Nail desk
фруктовые миксы|fruit blends
Обслужить гостя|Serve guest
Пополните запасы|Restock supplies
Ходить|Move
ЛКМ|LMB
Инструмент|Tool
Действие|Action
Курсор|Pointer
Клик|Click
Обзор|Look
Пробел|Space
Прыжок|Jump
Пальцем|Swipe
Проведи пальцем|Swipe
обойди авто|walk around car
мастер работает|staff working
Тонировка|Window tinting
Разгладь плёнку|Smooth the tint film
60 заказов · золотая вывеска!|60 orders · golden sign!
Свободная игра · побей рекорд дня|Free play · beat your daily record
Круговая мойка|Full wash
Полировка фар|Headlight polish
Чистка дисков|Wheel cleaning
Мойка и фары|Wash and lights
Чистка стёкол|Window cleaning
Комплекс|Full service
левый борт|left side
правый борт|right side
колесо|wheel
окно|window
капот|hood
лобовое стекло|windshield
крыша|roof
багажник|trunk
бампер|bumper
правая фара|right headlight
левая фара|left headlight
Нанеси пену|Apply foam
Смой водой|Rinse
Полируй фары|Polish headlights
Очисти диски|Clean wheels
Вымой стёкла|Wash windows
Теперь хоть на выставку!|Showroom ready!
ВАЗ|VAZ
Шестёрка|Six
Лада|Lada
Нива|Niva
Четырка|Fourteen
ГАЗ|GAZ
Волга|Volga
Ларгус|Largus
Москвич|Moskvich
Девятка|Nine
Четвёрка|Four
ТРЕНЕР|COACH
Открыта запись · ждём шесть участниц|Registration open · waiting for six participants
Звук недоступен · следи за ритмом на экране|Audio unavailable · follow the beat on screen
В такт!|On beat!
Мимо|Miss
Следующая запись через|Next registration in
Группа 40+|Class 40+
6 мест|6 places
Открыть запись|Start signups
Сбор группы|Joining
из 6|of 6
Группа расходится|Class leaving
Встань на жёлтый батут тренера у входа|Stand on the yellow coach trampoline by the door
Все в сборе · AERO · 100 ударов/мин|Class ready · AERO · 100 BPM
Включить музыку|Start music
В такт|On beat
Нажми при совпадении|Tap on the beat
Пробел на метке|Space on the beat
Прыгнуть|Jump
можно открыть запись|signups available
Все шесть участниц в зале. Пора включать музыку!|All six are here. Start the music!
попаданий в ритм. Ещё один трек!|beats hit. One more track!
нужно хотя бы 4.|at least 4 needed.
Готовься|Get ready
Прыгай в зоне|Jump in the zone
Маникюрный стол Lumi Pro|Lumi Pro nail station
Стеллаж лаков|Polish rack
Скамья для отдыха|Rest bench
Шкафчики|Lockers
Клетчатый финиш|Checkered flag
Гоночный красный|Racing red
Сакура|Cherry blossom
Северное сияние|Northern lights
Солнечный зал|Sun studio
Клубная ночь|Club night
или|or
Оба стиля|Both styles
Без отделки|No finish
ДВОР|YARD
ПОСЫЛКИ|PARCELS
ШИНОМОНТАЖ|TIRE SHOP
МОТОКЛУБ|MOTO CLUB
Перерыв в лаунже|Lounge break
Нет миксов|No blends
Лаунж · личный перерыв · 1 микс|Lounge · take a break · 1 blend
Покурить кальян|Smoke hookah
Посылка|Parcel
Доставка в бокс №1 · +5 л пены|Deliver to unit #1 · +5 L foam
Доставка · +5 л пены|Delivery · +5 L foam
вернись к боксу №1|return to unit #1
приходи завтра|come back tomorrow
Забрать посылку|Pick up parcel
Переход|Crossing
иди прямо|go straight
Подожди, пока проедут машины|Wait for traffic
Боксы и переход|Garages and crossing
Снегопад · +25% за детейлинг|Heavy snow · +25% for detailing
Лёгкий снег · обычные тарифы|Light snow · normal rates
Музыка включена|Music on
Музыка выключена|Music off
Кредит|Loan
получено|received
Платёж по кредиту|Loan payment
Кредит погашен|Loan paid off
осталось|remaining
Доступный баланс|Available balance
К погашению|Outstanding
До списания|Time to debit
В срок банк спишет остаток. Если денег не хватит, бизнес обанкротится и игра закончится.|The bank collects the balance automatically at the deadline. Insufficient funds mean bankruptcy and game over.
Погасить полностью|Pay in full
Внести 5 000 ₽|Pay 5,000 ₽
Новый кредит доступен после погашения текущего.|Repay your current loan before taking out another.
Кредит на развитие|Business loan
3 игровых дня · переплата 12% за весь срок|3 game days · 12% total interest
Вернуть|Repay
Условия кредита|Loan terms
Подтвердить кредит|Confirm loan
Отмена|Cancel
Доставка · отнеси коробку к воротам бокса №1|Delivery · take box to unit #1 gate
Уборка|Cleanup
подойди к жёлтым меткам|walk to yellow markers
оборудование|equipment
прими первую машину у ворот|take first job at gate
Цель района|District goal
Все боксы открыты · побей рекорд дня|All units open · beat your best day
Текущая цель|Current goal
Напиши владельцу в Объявах. На первый взнос и оборудование понадобится 37 000 ₽. Ищи бокс до 20 тысяч.|Message an owner in Listings. Rent and equipment cost 37,000 ₽. Look for a unit under 20k.
Войди в первый бокс. Подойди к каждой жёлтой метке и нажми E или кнопку действия.|Enter the first unit. Go to each yellow marker and press E or the action button.
Купи оборудование на Складе. Принимай машины у ворот первого бокса.|Buy equipment in Supplies. Take jobs at the first gate.
Держи ЛКМ на пятнах или веди пальцем по машине. Обойди кузов. Крыша видна сбоку. На полную мойку нужно 2,4 л пены.|Hold LMB over stains or swipe the car. Walk around it and reach the roof from the side. A full wash uses 2.4 L of foam.
После трёх заказов можно нанять мойщика. После семи арендуй второй бокс в Объявах. Сначала открой маникюр, затем кальянную.|Hire a detailer after three jobs. After seven, rent unit 2 in Listings. Open nails first, then the lounge.
После 30 заказов арендуй зал и открой запись. На жёлтом батуте прыгай в такт. Нужно 4 попадания из 16.|After 30 jobs rent the gym and open signups. Jump on beat on the yellow trampoline. Hit 4 of 16 beats.
В полночь приходит налог 8%. Кредит возвращается автоматически через три игровых дня. Нехватка денег в этот момент означает проигрыш.|Tax is 8% at midnight. Loans are collected automatically after three game days. If you’re short then, the game ends.
На телефоне веди пальцем слева для движения, справа для обзора.|On mobile move on the left and look around on the right.
Слева движение · жест по экрану для обзора|Move on the left · swipe to look
Открыть телефон|Open phone
`.trim().split('\n').filter(Boolean).map(line=>line.split('|'));
const translations=new Map(lexicon.map(([k,v])=>[k.toLowerCase(),v]));
const phrases=new RegExp('(?<![а-яё])(?:'+[...translations.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![а-яё])','gi');
function tr(value){
 if(s.lang!=='en'||!value||!/[а-яё]/i.test(value))return value;
 return value.replace(phrases,m=>{
  const translated=translations.get(m.toLowerCase());
  return m===m.toUpperCase()?translated.toUpperCase():translated
 }).replace(/(\d) л(?![а-я])/g,'$1 L').replace(/(\d) м(?![а-я])/g,'$1 m').replace(/(\d) с(?![а-я])/g,'$1 s').replace(/(\d) д /g,'$1 d ').replace(/Д(?=\d)/g,'D')
}
function translateControls(){
 const phone=$('touchPhone');
 if(phone?.lastChild)phone.lastChild.textContent=tr('Телефон');
 phone?.setAttribute('aria-label',tr('Открыть телефон'));
 $('freeHop')?.setAttribute('aria-label',tr('Прыжок'))
}
function localizeSheet(){
 if(!document.createTreeWalker)return;
 const it=document.createTreeWalker(sheet,4);
 while(it.nextNode()){
  const node=it.currentNode;
  if(node.parentElement?.hasAttribute('data-player')||node.nodeValue.includes('BOLT • ')||node.nodeValue==='Русский')continue;
  node.nodeValue=tr(node.nodeValue)
 }
 for(const item of [sheet,...sheet.querySelectorAll('[title],[placeholder],[aria-label],[alt]')]){
  for(const a of ['title','placeholder','aria-label','alt'])if(item.hasAttribute(a))item.setAttribute(a,tr(item.getAttribute(a)))
 }
}
