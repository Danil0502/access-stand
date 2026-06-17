export type BreadcrumbValue = string | ((segment: string) => string);

export interface BreadcrumbConfig {
  [key: string]: BreadcrumbValue | BreadcrumbConfig;
}

export const breadcrumbTitles: BreadcrumbConfig = {
  'create-form': 'Создатель формы',
  'tasks': 'Мои заявки',
  'profile': {
    _: 'Профиль',
    settings: {
      '_': 'Настройки',
      'social-network': 'Социальные сети',
    },
  },
  'templates': {
    '_': 'Шаблоны',
    'kafka': 'Kafka',
    'dbo': 'DBO',
    'jaycopilot': 'JayCopilot',
    'omnitracker': 'Omnitracker',
    'access-mailer': 'Удаленный доступ к почте',
    'avia-dsp': 'Авиа ДСП',
    'vault': 'Vault',
    'yc-create-account': 'Yandex Cloud (доступ к фолдерам)',
    'git': 'Gitlab',
    'confluence': 'Confluence',
    'consultant': 'Консультант +',
    'grafana': 'Grafana',
    'portable-media': 'Запись на съемные носители',
    'opentext-sync': 'Доступ к OpenText',
    'hadoop': 'Hadoop',
    'fileshare': 'Корпоративный файлообменник',
    'kibana': 'Kibana',
    'yc-create-folder': 'Yandex Cloud (создание фолдеров)',
  },
  'okud': {
    _: 'ОКУД',
    scripts: 'Скрипты/автоматизация',
  },
  'services': {
    '_': 'Сервисы',
    'downtime': 'Технологические окна',
    'cmdb': 'Поиск по хостам',
    'password-recovery': 'Сброс паролей',
  },
  'approvals': 'Мои согласования',
  'admin': {
    _: 'Администрирование',
    tasks: 'Все заявки',
    settings: 'Настройки портала',
  },
  '[projectId]': (segment) => `Страница #${segment}`,
};
