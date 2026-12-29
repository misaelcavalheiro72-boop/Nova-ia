# NOVA IA — versão inicial 0.1

PWA em português, com interface responsiva, navegação, tarefas locais, histórico de conversa local e reconhecimento de voz quando suportado pelo navegador.

## Publicar gratuitamente pelo GitHub Pages
1. Crie um repositório público chamado `nova-ia`.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Selecione `main` e `/ (root)` e salve.
6. Aguarde a publicação e abra o endereço `https://SEU-USUARIO.github.io/nova-ia/` no Chrome do Android.
7. No menu do Chrome, escolha **Instalar app** ou **Adicionar à tela inicial**.

## Estado real das funções
- Funciona localmente: interface, navegação, cadastro/exclusão de tarefas, histórico de chat salvo no aparelho.
- Voz: reconhecimento de fala depende de suporte do navegador e permissão do microfone; normalmente requer HTTPS.
- Ainda não conectado: modelos OpenAI/ChatGPT e Anthropic/Claude. A conversa local informa essa limitação.
- Não implementado: backend, chamadas reais a modelos, sincronização entre dispositivos e biometria.
- Segurança: não armazena chaves de API e não acessa fotos, arquivos, bancos ou publica conteúdo.

## Próxima etapa
Criar backend seguro para integrar provedores de IA, com chaves guardadas no servidor e autorização explícita por ação.
