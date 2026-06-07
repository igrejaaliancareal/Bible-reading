# 📖 Plano de Leitura Gamificado - Igreja Aliança Real

Um aplicativo web interativo inspirado no **Duolingo**, customizado especialmente para o Plano de Leitura Bíblica Anual da **Igreja Aliança Real**. O design do site une a gamificação viciante com a estética **Worship** moderna (palco preto escuro, luzes neon roxo e azul, e detalhes elegantes em dourado real/bronze).

![Mockup do Design Worship do App](C:\Users\kadut\.gemini\antigravity\brain\2459bfd5-e259-4391-aa69-6b8d5ea5a16d\bible_tracker_mockup_1780163153054.png)

---

## ⚡ Recursos Gamificados

1. **O Caminho (The Path)**: Um mapa linear em zigue-zague com botões redondos em 3D que representam cada dia de leitura de forma tátil e responsiva.
2. **Unidades Mensais**: Cada um dos 12 meses da imagem oficial é representado como uma "Unidade" temática com descrições inspiradoras (ex: *Unidade 1: Janeiro - Gênesis e Êxodo*).
3. **Ofensiva (Streak)**: Uma chama animada que conta os seus dias seguidos de leitura da palavra de Deus.
4. **Vidas (Corações)**: Você possui 3 corações. Se errar uma pergunta no quiz de validação, perde uma vida. Vidas são recarregadas automaticamente no início de cada dia.
5. **Efeitos Sonoros Sintetizados**: Sons idênticos aos do Duolingo (cliques táteis, chimes de acerto, buzinas de erro e fanfarras de vitória) gerados nativamente pela **Web Audio API** do seu navegador — sem consumir dados com arquivos pesados de áudio!
6. **Mascote Interativo (Aliancinha)**: Dois anéis dourados de aliança real com olhinhos expressivos e uma coroa neon flutuam e comemoram suas conquistas, dão dicas e consolam nos erros!
7. **Quiz Bíblico Interativo**: Perguntas bíblicas baseadas nos livros que você leu para testar seus conhecimentos e fixar a Palavra de Deus em seu coração.
8. **Placar de Líderes**: Competição amigável e saudável com outros membros da igreja (como Pr. Ricardo, Ana Clara, Gabriel), atualizado em tempo real à medida que você ganha XP!

---

## 📂 Estrutura de Arquivos

Toda a aplicação foi construída utilizando modernas tecnologias web nativas (**Single Page Application** pura), sem etapas complexas de compilação ou dependências externas, garantindo velocidade incrível de carregamento e compatibilidade imediata:

*   **`index.html`**: A estrutura principal com todos os painéis, abas e janelas de modais.
*   **`style.css`**: Design System Worship com variáveis customizáveis (paleta de cores do palco escuro, sombras neon pulsantes, glassmorphism e responsividade total para celulares e tablets).
*   **`app.js`**: Controlador de estados, persistência com `localStorage` (para não perder seu XP e dias lidos ao fechar o navegador), renderização dinâmica do zigue-zague e lógica de navegação.
*   **`data.js`**: Banco de dados estruturado dia a dia contendo todo o plano anual extraído fielmente do folheto da igreja, além das perguntas bíblicas.
*   **`audio.js`**: Motor sintetizador de áudio avançado gerando frequências harmônicas em tempo real.

---

## 🚀 Como Executar e Usar o Site

Como o site é uma SPA (Single Page Application) baseada em padrões web nativos, executá-lo é extremamente simples:

1. **Abrir Localmente**: Navegue até a pasta `C:\Users\kadut\.gemini\antigravity\scratch\alianca-leitura` e dê um clique duplo no arquivo **`index.html`** para abrir o app diretamente no seu navegador padrão (Google Chrome, Firefox, Safari ou Edge).
2. **Recomendação de Workspace**: Para editar, expandir ou explorar o código de forma mais fácil no editor, defina a pasta `alianca-leitura` como seu diretório de trabalho ativo.

---

## 🌐 Como Fazer Deploy Gratuito (Hospedar na Internet)

Você pode disponibilizar o aplicativo online para todos os membros da sua igreja usarem nos celulares deles gratuitamente de forma simples:

### Opção 1: GitHub Pages (Recomendado)
1. Crie um repositório gratuito no seu [GitHub](https://github.com).
2. Envie os 5 arquivos (`index.html`, `style.css`, `app.js`, `data.js`, `audio.js`) para o repositório.
3. Vá em **Settings** > **Pages** no repositório do GitHub.
4. Sob **Source**, selecione a branch `main` (ou `master`) e a pasta `/ (root)`. Clique em **Save**.
5. Seu site estará no ar em poucos segundos em um endereço do tipo `https://seu-usuario.github.io/nome-do-repositorio/`!

### Opção 2: Vercel ou Netlify
1. Faça login na [Vercel](https://vercel.com) ou [Netlify](https://netlify.com).
2. Arraste e solte a pasta `alianca-leitura` diretamente na interface deles.
3. Em menos de 10 segundos, você receberá um link público seguro (com SSL/HTTPS) para compartilhar no WhatsApp da igreja!

---

## 📜 Lema Inspiração

> *"Restaurando a aliança com Deus através das escrituras."*
> **— 2 Timóteo 3:16-17**
