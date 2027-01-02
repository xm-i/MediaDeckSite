import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: 'Encuentre al instante cualquier foto o vídeo entre decenas de miles.',
  heroLead:
    'MediaDeck es un gestor multimedia gratuito para Windows. Registre las carpetas donde ya guarda sus fotos, vídeos, PDF y archivos comprimidos y conviértalas en una biblioteca que puede buscar, etiquetar y ver en un mapa, sin mover ni copiar nada.',
  heroMeta: 'Windows 10 (1809) o posterior · Gratis · Código abierto (GNU GPL v3.0) · 11 idiomas',
  heroPreviewThemeLabel: 'Tema de vista previa',
  heroThemeLight: 'Claro',
  heroThemeDark: 'Oscuro',
  download: 'Descargar',
  readDocs: 'Leer la documentación',
  heroShotAlt:
    'Ventana principal de MediaDeck: lista de carpetas a la izquierda, miniaturas de fotos en el centro y detalles y etiquetas del archivo seleccionado a la derecha.',
  featuresTitle: 'Funciones principales',
  featuresLead:
    'Puede explorar, buscar y etiquetar mientras los archivos aún se cargan, de modo que incluso con decenas de miles de elementos nunca tendrá que esperar. Los archivos permanecen en sus carpetas y la biblioteca (base de datos y miniaturas) también se guarda en su PC.',
  showcases: {
    search: {
      title: 'Busque tal como piensa',
      lead: 'Combine etiquetas, carpetas, álbumes y palabras clave en la barra de búsqueda.',
      points: [
        'Las condiciones de una fila se combinan con AND; agregue filas con «+ OR» para OR',
        'Haga clic con el botón derecho en un elemento o escriba -palabra para excluir',
        'Compare resolución, clasificación, tamaño de archivo, fecha de captura, duración y más con prop.',
        'Guarde sus búsquedas frecuentes como álbum inteligente: siempre muestra los resultados más recientes',
        'Guarde filtros y criterios de ordenación como ajustes preestablecidos y cambie con un clic',
      ],
      docsLabel: 'Cómo usar la búsqueda',
      shotAlts: [
        'Dos filas en la barra de búsqueda con la etiqueta waterfalls y la palabra clave japan, y las fotos que coinciden con cualquiera de las dos debajo.',
      ],
    },
    tags: {
      title: 'Etiquetas resistentes a variantes ortográficas',
      lead: 'Asigne a una etiqueta su pronunciación y sus alias para encontrarla con «Mt. Fuji», «Fujisan» o «富士山».',
      points: [
        'Clasifíquelas en categorías y cree jerarquías (Animal > Gato). Al buscar por la principal también aparecen los archivos de sus secundarias',
        'Etiquete varios archivos a la vez, con sugerencias mientras escribe',
        'Agregue clasificaciones y descripciones para buscar por ellas, y ordene por clasificación',
      ],
      docsLabel: 'Cómo usar las etiquetas',
      shotAlts: [
        'Edición de la etiqueta Mt. Fuji en el Administrador de etiquetas, con una etiqueta principal y dos alias con pronunciación.',
      ],
    },
    map: {
      title: 'Vea dónde se tomaron sus fotos',
      lead: 'Los datos de ubicación se leen de sus fotos y se muestran en un mapa.',
      points: [
        'Las fotos cercanas se agrupan y se separan al acercar el mapa',
        '«Ver esta área en lista» muestra únicamente las fotos del área visible',
        'Para las fotos sin ubicación, haga clic con el botón derecho en el mapa para establecerla. Solo se guarda en la biblioteca; sus archivos no se modifican',
      ],
      docsLabel: 'Cómo usar el mapa',
      shotAlts: [
        'Pines de fotos en el mapa con la cantidad de elementos agrupados y el botón «Ver esta área en lista» arriba a la derecha.',
      ],
    },
    views: {
      title: 'Abarque bibliotecas grandes de un vistazo',
      lead: 'Agrupe por fecha, carpeta, resolución, tamaño o clasificación y salte a cualquier grupo desde la lista de la derecha.',
      points: [
        'Cambie en cualquier momento entre las vistas de cuadrícula, lista, detalles y mapa',
        'Pestañas y varias ventanas, como en un navegador. Cada pestaña recuerda su búsqueda, ordenación y diseño',
        'Zoom en la vista de detalles, F11 para pantalla completa y F5 para presentación',
      ],
      docsLabel: 'Ventana principal y uso básico',
      shotAlts: [
        'Miniaturas agrupadas por clasificación con la lista de grupos y sus cantidades a la derecha.',
      ],
    },
    'web-viewer': {
      title: 'Explore desde el teléfono',
      lead: 'Inicie el Visor web y escanee el código QR para abrir su biblioteca en el navegador de un teléfono o tableta, sin instalar ninguna aplicación.',
      points: [
        'Vea fotos y vídeos, y lea archivos comprimidos y PDF página a página',
        'Los formatos que el navegador no muestra, como HEIC, RAW, MKV y WMV, se convierten al momento',
        'Solo pueden conectarse dispositivos de la misma red local. También admite PIN y HTTPS',
      ],
      docsLabel: 'Cómo usar el Visor web',
      shotAlts: ['El Visor web de MediaDeck abierto en el navegador de un teléfono.'],
    },
    tidy: {
      title: 'Mantenga la biblioteca en orden',
      lead: 'Encuentre archivos con el mismo contenido aunque tengan nombres distintos y detecte los que se mueven o eliminan en el Explorador.',
      points: [
        'El Detector de archivos duplicados agrupa los archivos idénticos para mover los sobrantes a la papelera de reciclaje',
        'Detecta movimientos, cambios de nombre y eliminaciones externas para que elija cuáles aplicar',
        'Estadísticas cuenta los archivos sin etiquetas o sin clasificar; haga clic para ir a la lista',
      ],
      docsLabel: 'Cómo usar las herramientas',
      shotAlts: [
        'El Detector de archivos duplicados mostrando grupos de archivos idénticos.',
        'Lista de archivos agregados, movidos o eliminados fuera de MediaDeck.',
      ],
    },
  },
  featureTabs: {
    search: 'Búsqueda',
    tags: 'Etiquetas',
    map: 'Mapa',
    views: 'Vistas',
  },
  moreTitle: 'Otras funciones',
  moreLead: 'Pequeños detalles que facilitan la organización diaria.',
  more: [
    {
      title: 'Abrir desde la posición de la miniatura',
      body: 'Reproduzca un vídeo desde la escena de su miniatura o abra un PDF o archivo comprimido en esa página. También se puede pasar la posición a programas externos.',
    },
    {
      title: 'Controles de vídeo',
      body: 'Velocidad de reproducción, salto de 10 segundos, repetición A-B, cambio de audio y subtítulos, y guardado de imágenes fijas.',
    },
    {
      title: 'Leer archivos comprimidos',
      body: 'Pase las páginas de imágenes dentro de ZIP, 7z y RAR con PageUp / PageDown sin extraerlos.',
    },
    {
      title: 'Operaciones con archivos',
      body: 'Cambie el nombre con F2, mueva dentro de las carpetas registradas o envíe a la papelera de reciclaje. Al cambiar el nombre o mover dentro de las carpetas registradas se conservan clasificaciones y etiquetas.',
    },
    {
      title: 'Hacia otras aplicaciones',
      body: 'Arrastre archivos al Explorador u otras aplicaciones para copiarlos, o copie la imagen o su ruta.',
    },
    {
      title: 'Arrastrar para registrar',
      body: 'Arrastre archivos o carpetas para agregar su carpeta a la biblioteca y escanearla.',
    },
    {
      title: 'Elegir miniaturas',
      body: 'Use cualquier fotograma de un vídeo o página de un PDF como miniatura, o regenérelas de forma masiva.',
    },
    {
      title: 'Atajos de teclado',
      body: 'Ctrl+F para buscar, Ctrl+T para una pestaña nueva, Alt+← para volver a la búsqueda anterior y más.',
    },
    {
      title: 'Actualizaciones integradas',
      body: 'Tanto la versión de Microsoft Store como la portátil pueden actualizarse directamente desde la aplicación.',
    },
  ],
  appearanceTitle: 'Integrado en Windows',
  appearanceLead:
    'Diseño Fluent con temas claro y oscuro que siguen la configuración de Windows, cinco colores de énfasis a elegir e interfaz en 11 idiomas.',
  appearanceShotAlt: 'Ventanas de MediaDeck con los temas claro y oscuro.',
  mediaTitle: 'Archivos compatibles',
  mediaLead: 'Fotos, vídeos, PDF y archivos comprimidos en una misma biblioteca.',
  mediaHead: { kind: 'Tipo', formats: 'Formatos', note: 'Notas' },
  media: [
    {
      kind: 'Imágenes',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm y más',
      note: 'Lee automáticamente la fecha de captura, la cámara, la ubicación y más',
    },
    {
      kind: 'Vídeos',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV y otros formatos compatibles con FFmpeg',
      note: 'Puede elegir cualquier fotograma como miniatura',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Vista previa de páginas y miniaturas' },
    {
      kind: 'Archivos comprimidos',
      formats: 'ZIP, 7z, RAR',
      note: 'Usa una imagen interior como miniatura y permite pasar las páginas sin extraer',
    },
  ],
  mediaNote:
    'WebP, PSD, RAW de cámara (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z y RAR se incluyen de forma predeterminada en instalaciones nuevas. Si ha actualizado desde una versión anterior o desea leer otros formatos, agregue sus extensiones en «Extensiones incluidas» dentro de Configuración.',
  specsTitle: 'Requisitos del sistema',
  specsLead: 'La instalación y el uso se detallan en la documentación.',
  specs: [
    { label: 'SO', value: 'Windows 10 (1809) o posterior / Windows 11 (x64, ARM64)' },
    { label: 'Disponibilidad', value: 'Microsoft Store o versión portátil (zip)' },
    {
      label: 'Idiomas',
      value:
        'Inglés, japonés, chino simplificado, chino tradicional, coreano, alemán, español, francés, portugués de Brasil, ruso e italiano',
    },
    { label: 'Licencia', value: 'Gratis y de código abierto (GNU GPL v3.0)' },
  ],
  creditTemplate:
    'Las fotos y los vídeos de ejemplo de las capturas proceden de {commons} (CC BY, CC BY-SA, CC0 o dominio público). Los autores y las licencias figuran en {credits}.',
  creditLink: 'la lista de créditos',
}

export default home
