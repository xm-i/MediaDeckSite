---
title: Configurações
description: Todas as páginas da janela de configurações e como alterar o local onde a biblioteca é salva.
---

# Configurações

Abra em **Menu** &gt; **Configurações / Settings**. As alterações são salvas imediatamente.

## Ambiente

::: figure docs-settings
alt: 'Página Ambiente da janela de configurações: tema, cor de destaque e efeito de fundo'
:::

- **Tema**: Usar a configuração do Windows, Tema claro ou Tema escuro
- **Cor de destaque**: Usar a configuração do Windows, Azul esmaecido, Ardósia, Verde-azulado sálvia ou Índigo suave; aplicada a seleções e botões principais
- **Efeito de fundo**: efeito de transparência do plano de fundo das janelas (Mica ou Acrylic)
- **Abrir pasta de dados**: abre a pasta onde ficam as configurações e o banco de dados
- **Verificar novas versões automaticamente**: verifica ao iniciar e a cada 6 horas durante o uso, avisando por notificação e botão na barra de título; a atualização pode ser feita pelo próprio aplicativo

## Interface

- **Mostrar o botão Fechar nas guias**: desative para evitar fechar guias sem querer
- **Mostrar a ordenação / o agrupamento / os filtros na barra de ferramentas**: itens desativados passam a aparecer no painel esquerdo
- **Continuar de onde parou** (**Reprodução de vídeo**): lembra onde você parou em vídeos de 5 minutos ou mais e continua dali na próxima vez (vídeos vistos quase até o fim ou com menos de 5 minutos começam do início). Quando desativado, os vídeos sempre começam do início e a posição não é salva
- **Prévia de vídeos ao passar o mouse** (**Reprodução de vídeo**): ao manter o cursor sobre um vídeo na grade, reproduz uma prévia sem som a partir da posição da miniatura; mover para a esquerda ou para a direita muda a posição e afastar o cursor interrompe
- **Ir para o próximo arquivo após classificar** (**Classificação**): no visualizador de detalhes e em tela cheia, avança automaticamente para o próximo arquivo depois de classificar com as teclas numéricas (não avança durante a apresentação de slides)

## Idioma e região / Language

Em **Idioma de exibição / Display language**, escolha o padrão do sistema ou um dos 11 idiomas. A mudança entra em vigor ao reiniciar o aplicativo.

## Verificação

Em **Extensões incluídas**, gerencie as extensões de arquivo e os tipos de mídia verificados pelo MediaDeck. Use **Adicionar extensão** para incluir uma nova extensão (ex.: `.mp4`) e seu tipo de mídia.

## Miniaturas

- **Tamanho das miniaturas pequenas (px)**: lado maior das miniaturas usadas nas listas
- **Criar miniaturas grandes (exceto imagens)**: gera também miniaturas de alta resolução para vídeos, PDFs e arquivos compactados (imagens usam sempre o arquivo original)
- **Tamanho das miniaturas grandes (px)**

As alterações valem para as miniaturas criadas daqui em diante. Para refazer as existentes, use [Regeneração de miniaturas em massa](/docs/tools).

## Pesquisa

- **Itens no carregamento inicial**: quantidade exibida logo de início
- **Itens por carregamento adicional**: quantidade acrescentada a cada carregamento seguinte
- **Máximo de itens carregados**: número máximo de itens exibidos

## Programas externos

Use **Adicionar programa** para registrar aplicativos que abrem arquivos de cada tipo de mídia (por exemplo, abrir vídeos no VLC).

- **Nome da ferramenta** e **Caminho**: nome exibido e arquivo executável
- **Argumentos**: se ficar vazio, `"{path}"` é passado automaticamente
- **Argumentos com posição**: usados em “a partir da posição da miniatura” e “a partir da página da miniatura”
- **Padrão**: quando ativado, este programa será usado para abrir aquele tipo de mídia

| Marcador      | Descrição                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `{path}`      | Caminho completo do arquivo (colocado automaticamente entre aspas duplas)                        |
| `{dir}`       | Caminho da pasta pai (colocado automaticamente entre aspas duplas)                               |
| `{name}`      | Nome do arquivo com extensão (ex.: photo.jpg)                                                    |
| `{namenoext}` | Nome do arquivo sem extensão (ex.: photo)                                                        |
| `{ext}`       | Extensão do arquivo, incluindo o ponto (ex.: .jpg)                                               |
| `{seconds}`   | Posição inicial da reprodução em segundos (ex.: 83.5) *Apenas em argumentos com posição          |
| `{ms}`        | Posição inicial da reprodução em milissegundos (ex.: 83500) *Apenas em argumentos com posição    |
| `{time}`      | Posição inicial em horas:minutos:segundos (ex.: 00:01:23.500) *Apenas em argumentos com posição  |
| `{page}`      | Página inicial, contando a partir de 1 (ex.: 12) *Apenas em argumentos com posição               |

## Alterar o local onde a biblioteca é salva

Você pode abrir a pasta onde ficam configurações, arquivos de estado, miniaturas e banco de dados em **Abrir pasta de dados**, dentro de **Configurações / Settings** &gt; **Ambiente** &gt; **Dados** (na versão portátil, o padrão é `%AppData%\MediaDeck`; na versão da Microsoft Store, é a pasta de dados da loja). Na versão portátil, inicie o MediaDeck com `--base` para usar outra pasta.

`MediaDeck.exe --base C:\MediaDeckData`
