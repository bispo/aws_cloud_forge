# AWS Cloud Forge (aws-cloud-forge)

Mock Exam System to assist with AWS Certification

## Install the dependencies
```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)
```bash
quasar dev
```


### Lint the files
```bash
yarn lint
# or
npm run lint
```


### Format the files
```bash
yarn format
# or
npm run format
```



### Build the app for production
```bash
quasar build
```

### Customize the configuration
See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).

## Chat com protocolo de componentes
A página inicial agora demonstra um chat com renderização dinâmica baseada em JSON.

- Protocolo TypeScript: `src/types/chat-protocol.ts`
- Renderizador de componentes: `src/components/ChatComponentRenderer.vue`
- Skill para o agente usar o protocolo: `../docs/skills/agent-chat-components/SKILL.md`
