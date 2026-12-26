import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Preguntas frecuentes',
  lead: 'Respuestas a las dudas más habituales antes de instalar MediaDeck y al empezar a usarlo.',
  more: 'Si su pregunta no aparece aquí, envíela desde la página de comentarios o en GitHub Issues.',
  downloadLink: 'Descargar',
  feedbackLink: 'Comentarios',
  groups: [
    {
      title: 'Instalación',
      items: [
        {
          id: 'free',
          q: '¿Es realmente gratis? ¿Tiene anuncios?',
          a: [
            'Sí, es totalmente gratis, sin anuncios ni planes de pago. El código fuente se publica bajo la licencia GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: '¿Qué diferencia hay entre la versión de Microsoft Store y la portátil (zip)?',
          a: [
            'Tienen las mismas funciones. La versión de la Store se instala desde ella y la portátil solo requiere extraer el zip. Ambas se actualizan desde la propia aplicación. Si tiene dudas, le recomendamos la versión de Microsoft Store.',
          ],
        },
        {
          id: 'smartscreen',
          q: 'Al iniciar la versión portátil aparece «Windows protegió su PC»',
          a: [
            'Como la versión portátil no tiene firma de código, SmartScreen puede mostrar una advertencia la primera vez. Haga clic en «Más información» y luego en «Ejecutar de todas formas». Si prefiere evitar este aviso, use la versión de Microsoft Store.',
          ],
        },
        {
          id: 'requirements',
          q: '¿Cuáles son los requisitos del sistema?',
          a: ['Windows 10 versión 1809 o posterior, o Windows 11 (x64 o ARM64).'],
        },
      ],
    },
    {
      title: 'Archivos y biblioteca',
      items: [
        {
          id: 'files-stay',
          q: '¿Se mueven, copian o suben mis archivos?',
          a: [
            'No. MediaDeck solo lee los archivos de las carpetas que usted registra. La biblioteca (base de datos y miniaturas) también permanece en su PC y nunca se envía fuera.',
            'Los archivos solo se modifican cuando usted les cambia el nombre, los mueve o los envía a la papelera de reciclaje desde la aplicación.',
          ],
        },
        {
          id: 'library-location',
          q: '¿Dónde se guarda la biblioteca?',
          a: [
            'Puede abrirla desde «Abrir carpeta de datos» en Configuración > «Entorno» > «Datos». La versión portátil la guarda de forma predeterminada en %AppData%\\MediaDeck y la versión de Microsoft Store usa la carpeta de datos de la aplicación de la Store. En la versión portátil, puede indicar otra ubicación con la opción --base para guardar allí la configuración, la base de datos y las miniaturas (por ejemplo: MediaDeck.exe --base C:\\MediaDeckData).',
          ],
        },
        {
          id: 'backup',
          q: '¿Cómo hago una copia de seguridad de la biblioteca?',
          a: [
            'Si solo necesita hacer una copia de seguridad o restaurar la base de datos (etiquetas, clasificaciones, álbumes, etc.), utilice «Menu» → «Mantenimiento» con MediaDeck abierto.',
            'Para hacer una copia completa que incluya la configuración y las miniaturas, cierre MediaDeck y copie toda la carpeta donde se guarda la biblioteca. La aplicación también crea una copia automática de la base de datos antes de cambiar su estructura al actualizar y antes de restaurar.',
          ],
        },
        {
          id: 'delete',
          q: '¿Cuál es la diferencia entre «Quitar de la biblioteca» y «Mover a la papelera de reciclaje»?',
          a: [
            '«Quitar de la biblioteca» (tecla Supr) solo quita el registro de la biblioteca y conserva el archivo. «Mover a la papelera de reciclaje» envía el archivo a la papelera de reciclaje de Windows. En ambos casos se pierden las etiquetas, la clasificación y los demás datos guardados en MediaDeck.',
          ],
        },
        {
          id: 'moved-outside',
          q: '¿Qué ocurre si muevo o cambio el nombre de un archivo en el Explorador?',
          a: [
            'MediaDeck detecta el cambio y muestra un aviso en la barra de título. En la ventana de confirmación puede elegir qué cambios aplicar a la biblioteca. Si cambia el nombre o mueve el archivo desde la aplicación, el cambio se aplica al momento y se conservan las etiquetas y la clasificación.',
          ],
        },
      ],
    },
    {
      title: 'Visualización y formatos compatibles',
      items: [
        {
          id: 'archives',
          q: 'No aparecen los archivos 7z ni RAR',
          a: [
            '7z y RAR solo se incluyen de forma predeterminada en instalaciones nuevas. Si usa una versión anterior, agregue .7z y .rar en «Extensiones incluidas» dentro de Configuración.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Algunos archivos comprimidos no muestran miniatura',
          a: [
            'Los archivos comprimidos que no se pueden leer se registran sin miniatura y se muestra una notificación. Compruebe que el archivo no esté dañado. Tras actualizar a una versión con mejor compatibilidad, puede volver a crearlas en «Regeneración masiva de miniaturas» marcando «Reintentar también los archivos con errores de lectura».',
          ],
        },
        {
          id: 'language',
          q: '¿Cómo cambio el idioma de la interfaz?',
          a: [
            'Elíjalo en «Idioma de la interfaz / Display language» dentro de Configuración y reinicie la aplicación. La etiqueta incluye también el nombre en inglés para que pueda encontrarla aunque no entienda el idioma actual.',
          ],
        },
        {
          id: 'phone',
          q: '¿Puedo ver la biblioteca desde el teléfono?',
          a: [
            'Inicie el «Visor web» desde el menú y escanee el código QR para explorar la biblioteca en el navegador de un teléfono o tableta de la misma red. Úselo solo en redes de confianza, como la de su casa.',
          ],
        },
      ],
    },
    {
      title: 'Soporte',
      items: [
        {
          id: 'report',
          q: '¿Qué hago si encuentro un error?',
          a: [
            'Si lo envía desde «Menu» → «Ayuda» → «Enviar comentarios» en la aplicación, podrá adjuntar la versión de la aplicación y del sistema operativo para agilizar la revisión. Si la aplicación no se inicia, utilice la página de comentarios de este sitio o GitHub Issues.',
          ],
        },
      ],
    },
  ],
}

export default faq
