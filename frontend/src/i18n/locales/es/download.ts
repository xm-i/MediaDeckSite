import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Descargar',
  lead: 'MediaDeck es gratuito. Está disponible en Microsoft Store y como versión portátil (zip), con las mismas funciones.',
  latest: (version, date) => `Última versión ${version} (publicada el ${date})`,
  changelog: 'Historial de cambios',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Recomendado',
  storeButton: 'Obtener en Microsoft Store',
  storePoints: [
    'Instálela desde la Store y empiece a usarla de inmediato',
    'Las actualizaciones llegan desde la Store y desde el aviso integrado',
    'Se desinstala desde «Configuración» > «Aplicaciones» en Windows',
  ],
  portableTitle: 'Versión portátil (zip)',
  portableX64: 'Descargar para x64',
  portableArm64: 'Descargar para ARM64',
  archHint:
    'La mayoría de los PC necesitan la versión x64. Elija ARM64 para equipos con procesador ARM, como Snapdragon.',
  portablePoints: [
    'No requiere instalación. Extraiga el zip y ejecute MediaDeck.exe',
    'Cuando hay una nueva versión, la aplicación avisa y se actualiza sola',
    'Iníciela con la opción --base para elegir dónde guardar la biblioteca (configuración, base de datos y miniaturas)',
  ],
  smartScreenTitle: 'Si aparece «Windows protegió su PC»',
  smartScreenBody:
    'Como la versión portátil no tiene firma de código, Microsoft Defender SmartScreen puede mostrar una advertencia la primera vez que se ejecuta.',
  smartScreenSteps: ['Haga clic en «Más información»', 'Haga clic en «Ejecutar de todas formas»'],
  requirementsTitle: 'Requisitos del sistema',
  requirements: [
    { label: 'SO', value: 'Windows 10 versión 1809 o posterior / Windows 11' },
    { label: 'CPU', value: 'x64 o ARM64' },
    { label: 'Idiomas', value: '11 idiomas (cambio en la aplicación o según el sistema)' },
    { label: 'Precio', value: 'Gratis (código abierto bajo GNU GPL v3.0)' },
  ],
  sourceTitle: 'Código fuente',
  sourceBody:
    'El código fuente está publicado en GitHub. El código de cada versión puede obtenerse desde su etiqueta de lanzamiento.',
  sourceLink: 'Repositorio en GitHub',
  olderLink: 'Versiones anteriores',
}

export default download
