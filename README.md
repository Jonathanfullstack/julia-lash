# julia-lash

Site de Julia Rosa · Lash Design, com apresentação dos serviços, valores de aplicação e manutenção, galeria, vídeos e agendamento pelo WhatsApp.

## Executar localmente

Requisitos: Node.js e Python 3. Não há dependências npm para instalar.

```sh
npm run dev
```

Abra http://localhost:4173.

## Validar

```sh
npm run build
node --check dist/motion.js
```

O projeto é estático: os arquivos em `dist/` são a versão pronta para hospedagem. O comando de build executa as verificações de JavaScript, mídias, serviços e valores.

## Estrutura

- `dist/index.html`: estrutura e conteúdo.
- `dist/styles.css`: estilos e layout responsivo.
- `dist/app.js`: serviços, galeria e links de WhatsApp.
- `dist/motion.js`: animações e suporte a movimento reduzido.
- `dist/assets/`: fotos, logo e vídeos.
- `scripts/check.mjs`: validação do site.
- `.openai/hosting.json`: configuração da hospedagem atual em Sites.

## Contato e publicação

WhatsApp de agendamento: (19) 99404-5641. As mensagens são preenchidas com o serviço escolhido.

Instagram: [@juliarosacaroline](https://www.instagram.com/juliarosacaroline/).

Site: https://julia-rosa-lash-design.jonathantotini.chatgpt.site
