import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Скачать',
  lead: 'MediaDeck распространяется бесплатно. Доступны версия из Microsoft Store и портативная версия (zip) с одинаковыми возможностями.',
  latest: (version, date) => `Последняя версия ${version} (опубликована ${date})`,
  changelog: 'История изменений',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Рекомендуется',
  storeButton: 'Скачать в Microsoft Store',
  storePoints: [
    'Установите из магазина и сразу начинайте работу',
    'Обновления приходят через Store и уведомления внутри приложения',
    'Удаление выполняется через «Параметры» Windows > «Приложения»',
  ],
  portableTitle: 'Портативная версия (zip)',
  portableX64: 'Скачать для x64',
  portableArm64: 'Скачать для ARM64',
  archHint:
    'Для большинства ПК подходит версия x64. Для компьютеров с процессорами ARM (например, Snapdragon) выберите ARM64.',
  portablePoints: [
    'Установка не требуется: распакуйте zip-архив и запустите MediaDeck.exe',
    'При выходе новой версии приложение уведомит вас и обновится самостоятельно',
    'Ключ запуска --base позволяет указать, где хранить библиотеку (параметры, базу данных и эскизы)',
  ],
  smartScreenTitle: 'Если появилось окно «Система Windows защитила ваш компьютер»',
  smartScreenBody:
    'Портативная версия не имеет цифровой подписи кода, поэтому при первом запуске Microsoft Defender SmartScreen может показать предупреждение.',
  smartScreenSteps: ['Нажмите «Подробнее»', 'Нажмите «Выполнить в любом случае»'],
  requirementsTitle: 'Системные требования',
  requirements: [
    { label: 'ОС', value: 'Windows 10 версии 1809 и новее / Windows 11' },
    { label: 'Процессор', value: 'x64 или ARM64' },
    { label: 'Языки', value: '11 языков (выбор в приложении или язык системы)' },
    { label: 'Стоимость', value: 'Бесплатно (открытый исходный код GNU GPL v3.0)' },
  ],
  sourceTitle: 'Исходный код',
  sourceBody:
    'Исходный код размещен на GitHub. Код каждого выпуска доступен по соответствующему тегу.',
  sourceLink: 'Репозиторий на GitHub',
  olderLink: 'Предыдущие выпуски',
}

export default download
