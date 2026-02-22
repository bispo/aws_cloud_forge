<template>
  <q-page class="chat-page q-pa-md">
    <div class="chat-container">
      <div class="text-h5 q-mb-sm">Chat com agente de IA</div>
      <div class="text-caption text-grey-7 q-mb-md">
        O agente responde em JSON (protocolo v1.0) e a interface renderiza os componentes automaticamente.
      </div>

      <q-scroll-area class="messages-area q-mb-md">
        <div class="q-gutter-md">
          <q-chat-message
            v-for="message in messages"
            :key="message.id"
            :sent="message.role === 'user'"
            :name="message.role === 'user' ? 'Você' : 'Agente'"
            :text="[message.text]"
          >
            <chat-component-renderer
              v-if="message.payload?.response.components?.length"
              :components="message.payload.response.components"
              class="q-mt-sm"
            />
          </q-chat-message>
        </div>
      </q-scroll-area>

      <q-input
        v-model="userPrompt"
        outlined
        autogrow
        label="Pergunte algo para o agente"
        class="q-mb-sm"
      >
        <template #append>
          <q-btn round dense flat icon="send" color="primary" @click="sendPrompt" />
        </template>
      </q-input>

      <div class="row q-gutter-sm">
        <q-btn color="secondary" label="Simular resposta do agente" @click="simulateAgentResponse" />
        <q-btn flat color="primary" label="Ver protocolo JSON" @click="showProtocol = !showProtocol" />
      </div>

      <q-card v-if="showProtocol" flat bordered class="q-mt-md">
        <q-card-section>
          <div class="text-subtitle2">Exemplo de payload do protocolo</div>
          <pre class="protocol-json">{{ protocolExample }}</pre>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import ChatComponentRenderer from 'components/ChatComponentRenderer.vue';
import { ChatMessage, ChatPayload, isChatPayload } from 'src/types/chat-protocol';

const userPrompt = ref('');
const showProtocol = ref(false);

const messages = ref<ChatMessage[]>([
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Olá! Posso responder com texto, cards, tabelas, gráficos e formulários.'
  }
]);

const payloadMock: ChatPayload = {
  protocolVersion: '1.0',
  response: {
    text: 'Resumo do funil de vendas deste mês.',
    components: [
      {
        id: 'sales-card',
        type: 'card',
        title: 'Resumo rápido',
        data: {
          fields: [
            { label: 'Receita', value: 'R$ 125.000' },
            { label: 'Conversão', value: '18%' }
          ]
        }
      },
      {
        id: 'sales-table',
        type: 'table',
        title: 'Leads por origem',
        data: {
          columns: [
            { name: 'origem', label: 'Origem', align: 'left' },
            { name: 'leads', label: 'Leads', align: 'right' }
          ],
          rows: [
            { id: 1, origem: 'Orgânico', leads: 120 },
            { id: 2, origem: 'Pago', leads: 84 },
            { id: 3, origem: 'Indicação', leads: 45 }
          ]
        }
      },
      {
        id: 'sales-bar-chart',
        type: 'chart',
        title: 'Leads por semana',
        data: {
          chartType: 'bar',
          labels: ['S1', 'S2', 'S3', 'S4'],
          series: [{ name: 'Leads', values: [42, 55, 38, 64] }]
        }
      },
      {
        id: 'feedback-form',
        type: 'form',
        title: 'Coletar feedback',
        data: {
          submitLabel: 'Enviar feedback',
          fields: [
            { name: 'nome', label: 'Nome', fieldType: 'text', required: true },
            { name: 'email', label: 'E-mail', fieldType: 'text' },
            { name: 'satisfacao', label: 'Satisfação', fieldType: 'select', options: ['Alta', 'Média', 'Baixa'] },
            { name: 'comentario', label: 'Comentário', fieldType: 'textarea' }
          ]
        }
      }
    ]
  }
};

const protocolExample = computed(() => JSON.stringify(payloadMock, null, 2));

const sendPrompt = () => {
  if (!userPrompt.value.trim()) {
    return;
  }

  messages.value.push({
    id: `user-${Date.now()}`,
    role: 'user',
    text: userPrompt.value
  });

  userPrompt.value = '';
};

const simulateAgentResponse = () => {
  const responseJson = JSON.parse(JSON.stringify(payloadMock)) as unknown;

  if (!isChatPayload(responseJson)) {
    return;
  }

  messages.value.push({
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    text: responseJson.response.text,
    payload: responseJson
  });
};
</script>

<style scoped>
.chat-page {
  background: #f5f7fb;
}

.chat-container {
  max-width: 960px;
  margin: 0 auto;
}

.messages-area {
  height: 58vh;
  background: #ffffff;
  border: 1px solid #e6e9f2;
  border-radius: 12px;
  padding: 12px;
}

.protocol-json {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  background: #f8faff;
  border-radius: 8px;
  padding: 12px;
}
</style>
