# Rail Way — каркас проекта модуля 3

Проект по ТЗ «Railway Ticket Booking» из `lectures_video/module_3_React/Проект/Project M3-1.md`:
бронирование билетов на индийские поезда, React + TypeScript + Redux Toolkit + React Router.

Это **рабочий каркас**: весь сценарий проходится от главной до билета с QR. Стили — моя версия,
не пиксель-в-пиксель по Figma. Логика брони, подсчёт билла и навигация уже готовы — осталось
подогнать вид под макет и добавить то, что захочешь сверх ТЗ.

## Быстрый старт

```bash
cd railway-ticket
npm install        # уже установлено, но если переносишь папку — нужно
npm run dev        # http://localhost:5173
npm run build      # проверка типов + прод-сборка (проходит без ошибок)
```

## Что уже работает

Полный сценарий проверен в браузере, скриншоты — в `screenshots/`:

1. **Главная** — форма поиска, два селекта с 8990 станциями из API (React Query), дата, число пассажиров.
2. **`/search-results`** — шапка с выбранными городами и датой, три поезда, у каждого классы 3A/2A/1A
   со статусом AVL/WL, Tatkal и ценой. По ТЗ список статичный — от городов не зависит.
3. **`/review-booking`** — столько блоков пассажира, сколько выбрано на главной (Full Name, Phone, Email, Date of Birth); еда, промокод
   (новый заменяет старый), доп. багаж; `Bill details` пересчитывается на каждое действие.
4. **`/payment`** — сводка брони, три способа оплаты, кнопка Pay (заглушка вместо шлюза).
5. **`/success`** — билет с PNR, QR-кодом, пассажирами и суммой; «Book another ticket» сбрасывает
   бронь, «Download ticket (PDF)» открывает печать страницы.
6. **404** — на любой неизвестный адрес.

![Главная](screenshots/01-home.png)
![Результаты поиска](screenshots/02-search-results.png)
![Подтверждение брони](screenshots/03-review-booking.png)
![Билет](screenshots/05-success.png)

## Структура

```
src/
├── types/
│   ├── trainsTypes.ts      Train, TrainClass — один в один как в классе
│   ├── station.ts          Station (code, name) — из API
│   └── booking.ts          Passenger, Meal, Promo, BookingState + константы
├── api/
│   └── getStations.ts      fetch списка станций, все запросы отдельным файлом
├── store/
│   ├── store.ts            configureStore, ключи TrainsSearchResults, Booking, SearchCities
│   ├── hooks.ts            useAppDispatch / useAppSelector
│   ├── selectors.ts        selectBill — весь подсчёт суммы в одном месте
│   ├── data/
│   │   ├── trainsSearchResults.ts  три поезда из класса (22426, 22412, 12572)
│   │   └── offers.ts       еда и промокоды
│   └── slices/
│       ├── trainsSearchResults.ts
│       ├── searchCities.ts setFrom, setTo
│       └── booking.ts      setSearch, selectTrain, passengers, meal, baggage, promo
├── pages/                  Home, SearchResults, ReviewBooking, Payment, Success, NotFound
├── components/             Header, Footer, TicketSearchForm, TrainCard, TrainCardsContainer,
│                           ClassCard, ClassCardsContainer, SelectInput, FormInput, Button,
│                           PassengerInfoForm, ReviewBookingForm, BillDetails, OffersList,
│                           MealBlock, BaggageBlock
├── App.tsx                 роуты, lazy + Suspense, скролл наверх
└── main.tsx                Provider + BrowserRouter
```

## Что сделано «как учили» (на это смотрят на консультации)

- Типы вынесены отдельно от данных и слайсов — `src/types`.
- Данные лежат в `src/store/data`, а не внутри компонентов.
- Ключи в сторе длинные и однозначные: `TrainsSearchResults`, `Booking`.
- Пропсы типизированы через `interface Props`, у карточки класса — `Train` и `TrainClass`.
- Каждому компоненту свой CSS-модуль, ни одного глобального класса внутри компонентов.
- Картинок нет, поэтому правило «импортируй переменной» пока не на чем проверить — если добавишь
  иконку/фон, импортируй, а не пиши путь строкой в `src`.
- Страницы грузятся лениво (`React.lazy` + `Suspense`) — тема лекции 27.10.
- Переиспользуемые компоненты как в классе: `FormInput` (label + input, пропсы `description`, `type`, `name`, `placeholder`, `bgColor`), `Button` (пропсы `text`, `variant`, `width`, `height`), `SelectInput`, `PassengerInfoForm` (блок, не форма), `ReviewBookingForm` (вся внутренность страницы, страница только отдаёт `train` и `trainClass`).
- Станции берутся из API через React Query (`useQuery`, `queryKey: ['stations']`), список станций не дублируется в Redux — там только `from`/`to`. Ровно то, что делали 27.11.
- Сумма считается селектором, а не в компоненте.

## Что осталось тебе

- [ ] Подогнать вёрстку под Figma: шрифты, отступы, цвета, картинка фона на главной.
- [ ] Проверка формы: сейчас обязательные поля только у поиска, пассажиры проверяются на «имя и возраст не пустые».
      По-взрослому — `react-hook-form` (её тема впереди).
- [ ] Адаптив: базовые брейкпоинты есть (860/900/720 px), но по макету надо досмотреть мобильный вид.
- [ ] PDF-билет: сейчас `window.print()`. Настоящий файл — `jsPDF` или `html2canvas`.
- [ ] Сохранение брони в `localStorage` — «возможность для расширения» из ТЗ.
- [x] Список станций из API — сделано через React Query, как на консультации 27.11.
- [ ] Свои версии главной и `/search-results` — если на консультациях ты писал их сам, замени здешние
      на свои, чтобы код был твой.

## Материалы по проекту

ТЗ, консультации и код, который ментор кидала в Telegram, разобраны в `../summary_react/05_телеграм_материалы.md`.
API станций для продвинутого варианта из ТЗ (8990 станций) скачан в `../_telegram/stations_api.json`:
`https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/stations.json` — уже подключён в `src/api/getStations.ts`.

## Что нужно уметь объяснить

Каркас писал я, а не ты — на консультации ментор спросит «почему так», и вот что надо понимать,
а не просто иметь:

1. Почему `setSearch` создаёт пассажиров, а не главная страница (одно место правды о количестве).
2. Зачем `createSelector` в `selectors.ts` и что будет, если считать сумму прямо в `BillDetails`.
3. Почему новый промокод перезаписывает `discount`, а не прибавляется.
4. Зачем `Navigate`/проверка `if (!train)` на внутренних страницах — что будет при прямом заходе.
5. Почему `Train` в `types` отдельно от `store/data/trains.ts`.

Если на какой-то вопрос ответа нет — разбери файл построчно и перепиши под себя. Копипаста без
понимания на защите проекта видна сразу.
