import { HistoricalData } from '../types';

export const historicalData: HistoricalData = {
  periods: [
    {
      id: 1,
      startYear: 2015,
      endYear: 2022,
      category: 'Наука',
      events: [
        {
          year: 2015,
          description: '13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды',
        },
        {
          year: 2016,
          description: 'Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик, получившую обозначение GN-z11',
        },
        {
          year: 2017,
          description: 'Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi',
        },
        {
          year: 2018,
          description: 'Запуск космического телескопа «Джеймс Уэбб» для изучения далёких галактик',
        },
        {
          year: 2019,
          description: 'Первая фотография чёрной дыры, полученная Event Horizon Telescope',
        },
        {
          year: 2020,
          description: 'Разработка вакцин от COVID-19 в рекордно короткие сроки',
        },
      ],
    },
    {
      id: 2,
      startYear: 1999,
      endYear: 2004,
      category: 'Кино',
      events: [
        {
          year: 1999,
          description: 'Премьера фильма «Матрица», ставшего культовым в жанре научной фантастики',
        },
        {
          year: 2000,
          description: 'Выход фильма «Гладиатор», получившего 5 премий «Оскар»',
        },
        {
          year: 2001,
          description: 'Начало эпопеи «Властелин колец» с выходом «Братства кольца»',
        },
        {
          year: 2002,
          description: 'Премьера первого фильма о Гарри Поттере',
        },
        {
          year: 2003,
          description: 'Выход третьей части «Властелина колец» — «Возвращение короля»',
        },
      ],
    },
    {
      id: 3,
      startYear: 2005,
      endYear: 2012,
      category: 'Технологии',
      events: [
        {
          year: 2005,
          description: 'Основание YouTube — видеохостинга, изменившего интернет',
        },
        {
          year: 2007,
          description: 'Презентация первого iPhone, революция в мобильных технологиях',
        },
        {
          year: 2008,
          description: 'Запуск App Store с 500 приложениями',
        },
        {
          year: 2010,
          description: 'Выход первого iPad, создание нового рынка планшетов',
        },
        {
          year: 2012,
          description: 'Instagram достиг 100 миллионов пользователей',
        },
      ],
    },
    {
      id: 4,
      startYear: 1980,
      endYear: 1990,
      category: 'Музыка',
      events: [
        {
          year: 1980,
          description: 'Выход альбома «Back in Black» группы AC/DC',
        },
        {
          year: 1982,
          description: 'Релиз альбома «Thriller» Майкла Джексона',
        },
        {
          year: 1985,
          description: 'Концерт Live Aid для помощи голодающим в Эфиопии',
        },
        {
          year: 1987,
          description: 'Выход альбома «Bad» Майкла Джексона',
        },
        {
          year: 1989,
          description: 'Начало карьеры группы Nirvana',
        },
      ],
    },
    {
      id: 5,
      startYear: 2013,
      endYear: 2018,
      category: 'Космос',
      events: [
        {
          year: 2013,
          description: 'Запуск марсохода Curiosity на поверхность Марса',
        },
        {
          year: 2014,
          description: 'Первая посадка зонда на комету 67P/Чурюмова — Герасименко',
        },
        {
          year: 2015,
          description: 'Пролёт аппарата New Horizons мимо Плутона',
        },
        {
          year: 2016,
          description: 'Запуск спутника ExoMars для поиска жизни на Марсе',
        },
        {
          year: 2018,
          description: 'Запуск ракеты Falcon Heavy компании SpaceX',
        },
      ],
    },
    {
      id: 6,
      startYear: 1991,
      endYear: 1998,
      category: 'Спорт',
      events: [
        {
          year: 1991,
          description: 'Начало карьеры баскетболиста Майкла Джордана в NBA',
        },
        {
          year: 1992,
          description: 'Олимпийские игры в Барселоне',
        },
        {
          year: 1994,
          description: 'Чемпионат мира по футболу в США',
        },
        {
          year: 1996,
          description: 'Олимпийские игры в Атланте',
        },
        {
          year: 1998,
          description: 'Чемпионат мира по футболу во Франции',
        },
      ],
    },
  ],
};
