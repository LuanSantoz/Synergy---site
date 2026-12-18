# Synergy Global Energy • V4.2
## Instalação

A base é o produto.zip do projeto editado no VS Code. O ZIP completo tem a mesma raiz do original. Extraia em uma pasta nova e abra index.html no Live Server. A atualização incremental contém apenas os arquivos alterados ou novos. Para utilizá-la, extraia sobre uma cópia de produto.zip, mantendo o MP4, o PDF, as imagens e os demais arquivos existentes. Se houve edições depois do envio, compare as versões no VS Code antes de substituir arquivos.

Os ajustes da V4 já estão integrados. Não inclua o script ajuste-hero.js da entrega anterior. Para testar no cPanel, envie os quatro HTML e as pastas css, js e media para uma subpasta de teste, por exemplo public_html/previa-v41/. Mantenha docs e os ZIPs fora da pasta pública. O site principal e o WordPress podem continuar ativos.

## Mapa de edição

| Arquivo | Alteração |
|---|---|
| index.html, produto.html, about.html, contact.html | Referências dos estilos, preferências de idioma e scripts com defer |
| js/site.js | A função listing() monta o texto, vídeo, busca e contador. update() filtra a lista e atualiza o número de resultados. |
| css/hero.css | Largura das duas colunas, vídeo em 16 por 9, limite de 820 px e alinhamento da faixa de resultados |
| css/site.css | Tema comum, cabeçalho, catálogo e grade dos modelos |
| js/dados.js | Caminhos das mídias, fotos, páginas do PDF, ordem dos modelos e intervalo do carrossel |
| js/interface.js | Escolha do vídeo, reprodução automática e preferências do navegador |
| js/paginas.js | Carrossel, conteúdo institucional e integração do contato |
| css/paginas.css e css/formulario.css | Estilo das páginas internas e do formulário incorporado |

## Vídeo

O MP4 enviado está em media/video-4seal.mp4, em Full HD. A versão WebM de 720p preserva a duração e o áudio. O navegador prioriza a cópia menor em janelas de até 820 px ou em modo de economia de dados quando há suporte. Em telas maiores, a prioridade é o MP4 compatível. Se a primeira opção falhar, o player tenta a segunda. A capa é o quadro inicial salvo em media/video-4seal-poster.jpg.

Ao substituir o vídeo, atualize os três arquivos indicados em config.video, config.videoLeve e config.poster de js/dados.js. O caminho do vídeo é relativo ao HTML. Não use largura fixa no player. Para trocar o limite de 820 px, ajuste a regra de css/hero.css e a consulta matchMedia em js/interface.js. Redimensionar a janela e filtrar produtos mantêm a reprodução em andamento.

O vídeo tenta começar sem som. O visitante pode pausar, ativar o som e usar a tela cheia. O navegador pode exigir interação antes da reprodução. Se os arquivos falharem, a imagem de capa ocupa o espaço.

## Interação e idioma

O botão esquerdo continua disponível para navegar. A função configureDocument em js/interface.js cancela o menu de contexto e o F12 quando o navegador entrega esses eventos à página. O atributo translate="no", a classe notranslate e o metadado google solicitam que o navegador mantenha o inglês. A página não tem controle absoluto sobre tradução, extensões ou ferramentas do navegador. Não armazene segredos no código público.

## Catálogo atualizado

A cópia web em media/4seal-en.pdf vem do arquivo DRVC 60403-26 CATALOGO-SYNERGY-ENGLISH-2026 - v7(1).pdf. A edição possui 26 páginas. As seis miniaturas e suas ampliações foram geradas novamente. Na cópia web, foram traduzidas as legendas remanescentes das páginas 19 e 23 e removido um texto português sobreposto na página 25. O PDF de origem foi preservado.

Na página 19, B-PEEK indica “-200 hours” no campo Minimum operating temperature. A engenharia deve confirmar o valor e a unidade. O dado foi mantido como recebido.

Depois da instalação, limpe o cache do site para conferir o PDF e as imagens. Confira a abertura das fichas de S na página 20, H na 18, M na 16, T na 9, U na 8, TS na 11, P na 7, I na 12 e IS na 13.

## Testes

A página inicial foi conferida em 18 larguras entre 320 e 1920 px no Qt WebEngine. Foram verificados o alinhamento dos blocos, o contador de nove e um modelo, a reprodução automática da cópia WebM e a ausência de rolagem horizontal. As páginas de contato, produto S e empresa foram conferidas em quatro larguras. O MP4 original foi preservado e comparado por SHA-256. Verifique em produção a reprodução do MP4 no navegador de destino e o recebimento do formulário oficial. Nenhum pedido comercial foi enviado.
