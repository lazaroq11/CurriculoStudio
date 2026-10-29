# Currículo Studio

Editor de currículos para qualquer profissão. Aplicação estática: sem cadastro, API paga, servidor de tradução ou banco de dados remoto.

## Executar

Nesta pasta, rode `npm install` e depois `npm run dev`. Abra http://localhost:4173. Para gerar a versão de publicação, execute `npm run build`; os arquivos finais ficam em `dist/`.

Use **Importar currículo** para escolher PDF com texto selecionável, Word (.docx), texto (.txt), o HTML original deste projeto ou um backup JSON. PDF, Word e texto passam por uma tela de revisão antes da criação de uma nova versão. Confira nome, contato e seções; você também pode corrigir e reprocessar o texto extraído. Arquivos são processados no navegador, sem envio a servidor. A importação textual não copia foto nem diagramação. PDF escaneado precisa de OCR prévio; documentos com colunas e layouts complexos podem ter a ordem de leitura alterada. Limites: 10 MB, até 20 páginas em PDF e 150 mil caracteres extraídos. Arquivos .doc devem ser convertidos para .docx ou PDF. JSON e HTML do projeto mantêm o fluxo de importação direta.

## Fluxo de uso

1. **Preencher:** navegue por Dados, Resumo, Competências, Experiência e Formação. Use Mais para projetos, cursos e idiomas.
2. **Escolher visual:** selecione o modelo e ajuste a apresentação.
3. **Revisar e exportar:** confira o conteúdo e baixe o documento.

Use o menu Arquivo para criar outro currículo, duplicar, importar ou baixar backups. O lápis ao lado do nome renomeia a versão. Desfazer/refazer funciona durante a sessão atual.

## Recursos

- Importação local de PDF, Word e texto com extração e revisão do preenchimento.
- Novo currículo do zero e cópias por vaga.
- Dados pessoais, resumo, competências, experiências, formação, projetos, cursos, certificações e idiomas.
- Competências por etiquetas: digite e pressione Enter ou clique em Adicionar. Não é preciso separar por vírgula. Também é possível colar listas separadas por vírgulas, ponto e vírgula ou linhas.
- Experiências com um campo por tópico; adição, remoção e ordenação de itens.
- Cinco composições diferentes: Retrato (foto no cabeçalho), Essencial ATS (uma coluna), Editorial (títulos em faixa lateral), Barra lateral (painel de contatos e competências) e Linha do tempo (eixo cronológico).
- Foto opcional no modelo Retrato: JPG, PNG ou WebP até 8 MB; ajuste horizontal/vertical e formato circular ou retangular. A imagem é reduzida no navegador e incorporada ao PDF, ao HTML e ao backup, sem upload para um servidor.
- Controle de ordem, visibilidade de seções, cor, tamanho de texto e espaçamento.
- Prévia em largura A4, escalada para o espaço disponível.
- Revisão de preenchimento e comparação textual com termos da vaga, com indicação de onde o termo aparece. Não representa nota oficial ou probabilidade de aprovação.
- Orientações e fontes oficiais da Gupy e do InHire.
- Tradução automática local para português, inglês e espanhol, gerando uma cópia.
- Exportação em PDF (impressão), texto simples, HTML independente e backup JSON.

## Tradução local

Usa a Translator API quando oferecida pelo navegador. Não há API paga nem envio do currículo a um servidor de tradução do aplicativo. O navegador pode precisar baixar pacotes de idioma no primeiro uso. Use Chrome compatível no computador; o recurso pode não estar disponível no celular ou em outros navegadores. Funciona em localhost e origens HTTPS compatíveis.

Na seção Tradução automática, confirme o idioma atual, escolha o destino e clique em Gerar versão traduzida. A original é preservada. Datas, títulos das seções e um glossário de termos frequentes recebem tratamento específico; nomes, organizações, contatos e links são preservados. A tradução automática pode errar termos e gramática. Revise o texto antes de enviar. A tradução não altera sua proficiência declarada, nem comprova domínio de idiomas. Anotações privadas da vaga ficam no idioma original.

## Candidaturas e ATS

Todos os modelos mantêm texto selecionável. O Essencial ATS usa uma coluna e seções convencionais; os outros priorizam a composição visual e podem ter uma ordem de leitura visual diferente. Para importar em plataformas de recrutamento, prefira o Essencial ATS e revise o cadastro após a importação. Não há integração nem certificação pela Gupy, InHire ou qualquer outro ATS. O checklist compara campos visíveis e busca termos com limites de palavra e alguns sinônimos. Não faz interpretação semântica completa e não analisa um PDF já enviado. Inclua apenas competências verdadeiras e revise o cadastro da plataforma após a importação.

Fontes consultadas em 29/10/2026:
- https://www.gupy.io/blog-do-emprego/preenchimento-de-curriculo
- https://www.gupy.io/blog-do-emprego/como-funciona-a-ordenacao-da-gupy
- https://www.inhire.com.br/produto/selecao
- https://developer.chrome.com/docs/ai/translator-api

## Exportar e guardar

PDF abre o diálogo de impressão. Escolha Salvar como PDF, papel A4, escala 100% e desative cabeçalhos e rodapés. O conteúdo pode ocupar mais de uma página dependendo do tamanho, idioma e modelo.

O backup JSON contém todas as versões, incluindo dados pessoais. Guarde em um local seguro. O HTML exportado é uma cópia para leitura/impressão; use o JSON para continuar editando.

Os dados usam localStorage: não há sincronização entre dispositivos e eles podem desaparecer se os dados do navegador forem apagados. Prefira uma aba de edição por vez, pois alterações simultâneas entre abas não são sincronizadas. Localhost e o site publicado têm armazenamentos distintos; transfira versões por backup/importação.

## Vercel

Este repositório contém somente o aplicativo. Não inclua currículos, PDFs ou backups pessoais ao publicar.

No painel da Vercel, importe o repositório CurriculoStudio e mantenha a raiz do repositório como Root Directory. Use preset Other. O `vercel.json` configura Build Command `npm run build` e Output Directory `dist`. A instalação usa as versões do `package-lock.json`. Também pode usar a CLI autenticada na raiz do repositório.

O aplicativo é estático. `server.cjs` serve apenas o ambiente local. Não é preciso chave de API ou variável de ambiente. O site começa com exemplos genéricos; os currículos de cada visitante ficam no navegador dele.

## Organização

- `index.html`: interface e navegação.
- `styles.css`: layout responsivo.
- `typography.css`: escala de leitura da interface e miniaturas dos modelos.
- `app.js`: dados, importação e editor principal.
- `document.js`: modelos, seções e exportação textual.
- `tools.js`: etiquetas, tópicos, revisão, tradução e exportação.
- `photo.js`: upload local, redução e enquadramento da foto.
- `workspace.js`: navegação em três etapas, arquivos e identificação da versão.
- `resume-import.js`: extração local e revisão de dados importados, com PDF.js e Mammoth.
- `build.cjs`: cópia dos arquivos públicos e leitores locais para publicação, sem incluir currículos pessoais.
- `server.cjs`: servidor local com rotas explícitas; não disponibiliza arquivos da pasta superior.
- `vercel.json`: configuração de hospedagem.
