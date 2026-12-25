---
title: Visualizador web
description: 'Como navegar pela biblioteca no navegador do celular ou tablet: conexão, PIN e HTTPS.'
---

# Visualizador web

O Visualizador web permite acessar a biblioteca do seu PC pelo navegador de um celular ou tablet na mesma rede. Não é preciso instalar nenhum aplicativo no dispositivo.

::: note
Somente dispositivos na mesma rede local podem se conectar. Use apenas em redes confiáveis, como a da sua casa, e nunca em Wi-Fi público.
:::

## Como conectar

1. Abra **Menu** &gt; **Visualizador web**.
2. Clique em **Iniciar**. Na primeira vez, o Firewall do Windows pode pedir permissão.
3. Leia o **Código QR** com a câmera do celular ou digite a **URL** no navegador.

- O servidor continua ativo mesmo após fechar a janela. Clique em **Parar** para encerrá-lo.
- Ative **Iniciar quando o MediaDeck for aberto** para iniciá-lo automaticamente sempre que abrir o app.
- Se o PC estiver conectado a mais de uma rede, escolha em **Endereço do código QR** o endereço da mesma rede do celular.

::: figure docs-web-viewer-window
alt: Janela Visualizador web com o status do servidor e o código QR de conexão
items:
  - Iniciar / Parar
  - Configurações de conexão
  - Código QR e URL
:::

## O que você pode fazer no navegador

- Pesquisar por palavra-chave, com sugestões de marcas e pastas
- Usar **Procurar** para filtrar por pasta, marca ou álbum, e também por classificação ou com os filtros salvos no aplicativo
- Filtrar por tipo de mídia (todos, imagens, vídeos, PDF, arquivos compactados)
- Ordenar (por data de adição por padrão, ou usando as condições salvas no aplicativo; também é possível inverter a ordem)
- Ver fotos e vídeos: deslize para ir ao anterior ou ao próximo e use o gesto de pinça ou toque duas vezes para ampliar. Em ⓘ ficam a data da foto, as marcas, a classificação etc.; em ⋯ ficam **Apresentação de slides** e o download
- Os vídeos continuam da mesma posição do aplicativo. Também é possível mudar a velocidade e avançar ou voltar 10 segundos
- Formatos que o navegador não exibe, como HEIC, RAW, MKV e WMV, são convertidos na hora. Para vídeos que não reproduzam, use **Copiar URL para player externo** e abra no VLC ou similar.

::: figure docs-web-viewer-phone
alt: Visualizador web aberto no navegador de um celular
caption: Visualizador web no navegador do celular
:::

## Ler arquivos compactados e PDFs

- Abra um arquivo e toque em **Ler** para ler página por página, sem baixar
- Deslize ou toque na borda esquerda ou direita da tela para virar a página. Toque no centro para mostrar ou ocultar a barra que leva a outra página
- A seta no canto superior direito muda o sentido da leitura (da esquerda para a direita ou da direita para a esquerda). O navegador lembra a sua escolha
- Na próxima vez, o arquivo abre na página em que você parou. Baixe os arquivos que não puderem ser abertos aqui, como os protegidos por senha

## Configurações de conexão

| Opção                | Descrição                                                                                                                                                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Exigir um PIN**    | Apenas dispositivos que lerem o código QR ou abrirem a URL e digitarem o PIN de 6 dígitos podem navegar. Ler o código já inicia a sessão; não o mostre a outras pessoas |
| **Usar HTTPS**       | Criptografa a conexão. É necessário um certificado (veja abaixo)                                                                                                     |
| **Número da porta**  | Altere se outro aplicativo estiver usando a porta (80, 443, 1024–65535)                                                                                              |
| **Nome de domínio**  | Se você atribuiu um nome a este PC no seu servidor DNS ou arquivo hosts, informe-o para usá-lo na URL e no código QR                                                 |
| **Manter o PC ativo durante a visualização** | Impede que o PC entre em suspensão automaticamente enquanto alguém navega pelo celular ou por outro dispositivo. Ativado por padrão |

Quando **Exigir um PIN** está ativado, clicar em **Gerar novamente** em **Gerar novamente o código QR e o PIN** encerra a sessão de todos os dispositivos. O código QR e o PIN também mudam ao reiniciar o MediaDeck, mas os dispositivos já conectados continuam conectados por 30 dias após o último uso.

**Dispositivos recentes** mostra os dispositivos conectados e os que acessaram a biblioteca desde que o MediaDeck foi iniciado. Quando **Exigir um PIN** está ativado, use **Desconectar** para encerrar a sessão de um único dispositivo.

## Certificado HTTPS

- **Criar com o MediaDeck**: cria um certificado autoassinado para o nome deste PC, nome de domínio e endereços IP. O navegador exibirá um aviso até que você confie nele no dispositivo.
- **Importar de um arquivo**: importa um certificado PFX (.pfx / .p12) ou PEM (.pem / .crt / .cer) com sua chave privada. Um certificado emitido para o seu domínio evita o aviso.

O certificado e a chave privada são salvos no repositório de certificados do Windows do usuário atual.
