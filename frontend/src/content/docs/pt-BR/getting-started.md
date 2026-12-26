---
title: Primeiros passos
description: Visão geral do MediaDeck, requisitos do sistema, instalação, adição de pastas, arquivos compatíveis e onde a biblioteca fica salva.
---

# Primeiros passos

O MediaDeck é um aplicativo para Windows que transforma as pastas de fotos, vídeos, PDFs e arquivos compactados do seu computador em uma biblioteca fácil de pesquisar e organizar. Seus arquivos nunca são movidos, copiados nem enviados, e a biblioteca (banco de dados e miniaturas) permanece no seu PC.

## Requisitos do sistema

- Windows 10 versão 1809 ou posterior, ou Windows 11
- x64 ou ARM64
- Idiomas de exibição: português do Brasil, inglês, japonês, chinês simplificado, chinês tradicional, coreano, alemão, espanhol, francês, russo e italiano

## Instalação

Escolha uma das opções abaixo. Ambas têm os mesmos recursos e são atualizadas pelo próprio aplicativo.

- **Microsoft Store (recomendado)**: instale pela [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Versão portátil**: baixe o zip na página [Baixar](/download), extraia em qualquer pasta e execute `MediaDeck.exe`. Na primeira vez, o SmartScreen pode exibir um aviso (“Mais informações” → “Executar assim mesmo”).

## Adicionar suas pastas

1. Abra **Menu** no canto direito da barra de título e selecione **Gerenciador de pastas**.
2. Clique em **Adicionar** e escolha uma pasta com suas fotos ou vídeos.
3. A verificação começa em segundo plano. Você pode acompanhar o progresso em “Tarefas em segundo plano”, na barra de status, e os arquivos aparecem na lista assim que são adicionados.

Depois de adicionar as pastas, você pode pesquisar na barra de pesquisa ou adicionar marcas no painel de detalhes. Continue em [Tela e operações básicas](/docs/basic-operations).

::: figure docs-folder-manager
alt: Janela Gerenciador de pastas com a lista de pastas adicionadas e as configurações da pasta
items:
  - Adicionar
  - Verificar tudo
  - 'Configurações da pasta (Agrupar subpastas, Verificar automaticamente ao iniciar)'
:::

## Arquivos compatíveis

| Tipo                     | Formatos                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Imagens**              | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm e outros |
| **Vídeos**               | MP4, MKV, AVI, MOV, WebM, WMV e outros formatos que o FFmpeg consegue ler                                         |
| **PDF**                  | Visualização de páginas e miniaturas                                                                              |
| **Arquivos compactados** | ZIP, 7z, RAR (uma imagem interna vira a miniatura e você pode virar as páginas no visualizador de detalhes)       |

::: note
WebP, PSD, formatos RAW de câmera (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF e RW2), 7z e RAR já vêm incluídos por padrão apenas em novas instalações. Se você atualizou de uma versão anterior ou quer verificar outros formatos (como ICO, PCX ou Netpbm), adicione as extensões correspondentes em **Configurações / Settings** &gt; **Verificação** &gt; **Extensões incluídas**.
:::

## Onde a biblioteca fica salva

Você pode abrir a pasta onde ficam configurações, arquivos de estado, miniaturas e o banco de dados clicando em **Abrir pasta de dados**, em **Configurações / Settings** &gt; **Ambiente** &gt; **Dados** (na versão portátil, o padrão é `%AppData%\MediaDeck`; na versão da Microsoft Store, é a pasta de dados da loja).

Na versão portátil, para manter a biblioteca em outro lugar, inicie o MediaDeck com `--base` seguido da pasta desejada (`--base=<caminho>` e `/base:<caminho>` também funcionam).

`MediaDeck.exe --base C:\MediaDeckData`
