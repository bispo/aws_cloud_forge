<template>
  <div class="q-gutter-md">
    <q-card
      v-for="component in components"
      :key="component.id"
      flat
      bordered
      class="component-card"
    >
      <q-card-section>
        <div class="text-subtitle1">{{ component.title || 'Componente' }}</div>
        <div
          v-if="component.description"
          class="text-caption text-grey-7"
        >
          {{ component.description }}
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <template v-if="component.type === 'card'">
          <div
            v-for="field in component.data.fields"
            :key="field.label"
            class="row justify-between q-py-xs"
          >
            <strong>{{ field.label }}</strong>
            <span>{{ field.value }}</span>
          </div>
        </template>

        <template v-else-if="component.type === 'table'">
          <q-table
            flat
            dense
            :rows="component.data.rows"
            :columns="component.data.columns"
            row-key="id"
            hide-pagination
          />
        </template>

        <template v-else-if="component.type === 'chart'">
          <div v-if="component.data.chartType === 'bar'" class="q-gutter-sm">
            <div
              v-for="(label, idx) in component.data.labels"
              :key="label"
            >
              <div class="text-caption">{{ label }}</div>
              <q-linear-progress
                size="16px"
                :value="normalizeSeries(component.data.series[0]?.values[idx] || 0, component.data.series[0]?.values || [])"
                color="primary"
                track-color="grey-3"
              />
            </div>
          </div>

          <div v-else-if="component.data.chartType === 'line'" class="line-chart">
            <svg viewBox="0 0 360 120" preserveAspectRatio="none">
              <polyline
                :points="linePoints(component.data.series[0]?.values || [])"
                fill="none"
                stroke="#1976d2"
                stroke-width="3"
              />
            </svg>
            <div class="row justify-between text-caption text-grey-7">
              <span v-for="label in component.data.labels" :key="label">{{ label }}</span>
            </div>
          </div>

          <div v-else class="pie-wrap">
            <div
              class="pie-chart"
              :style="{ background: pieGradient(component.data.series[0]?.values || []) }"
            />
            <div class="q-ml-md">
              <div
                v-for="(label, idx) in component.data.labels"
                :key="label"
                class="text-caption"
              >
                {{ label }}: {{ component.data.series[0]?.values[idx] || 0 }}
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="component.type === 'form'">
          <q-form class="q-gutter-sm" @submit.prevent="onSubmit(component.id)">
            <div
              v-for="field in component.data.fields"
              :key="field.name"
            >
              <q-input
                v-if="field.fieldType === 'text' || field.fieldType === 'number'"
                v-model="formState[component.id][field.name]"
                :label="field.label"
                :type="field.fieldType"
                :rules="field.required ? [val => !!val || 'Campo obrigatório'] : []"
              />

              <q-input
                v-else-if="field.fieldType === 'textarea'"
                v-model="formState[component.id][field.name]"
                :label="field.label"
                type="textarea"
                autogrow
                :rules="field.required ? [val => !!val || 'Campo obrigatório'] : []"
              />

              <q-select
                v-else
                v-model="formState[component.id][field.name]"
                :label="field.label"
                :options="field.options || []"
                emit-value
                map-options
              />
            </div>

            <q-btn type="submit" color="primary" :label="component.data.submitLabel || 'Enviar'" />
          </q-form>
        </template>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, watchEffect } from 'vue';
import { useQuasar } from 'quasar';
import { UIComponent } from 'src/types/chat-protocol';

interface Props {
  components: UIComponent[];
}

const props = defineProps<Props>();
const $q = useQuasar();
const formState: Record<string, Record<string, string | number>> = reactive({});

watchEffect(() => {
  props.components.forEach(component => {
    if (component.type === 'form' && !formState[component.id]) {
      formState[component.id] = component.data.fields.reduce<Record<string, string | number>>((acc, field) => {
        acc[field.name] = '';
        return acc;
      }, {});
    }
  });
});

const normalizeSeries = (value: number, values: number[]) => {
  const max = Math.max(...values, 1);
  return value / max;
};

const linePoints = (values: number[]) => {
  if (!values.length) {
    return '';
  }

  const max = Math.max(...values, 1);
  const stepX = values.length > 1 ? 340 / (values.length - 1) : 0;

  return values
    .map((value, idx) => {
      const x = 10 + idx * stepX;
      const y = 110 - (value / max) * 90;
      return `${x},${y}`;
    })
    .join(' ');
};

const pieGradient = (values: number[]) => {
  const palette = ['#1976d2', '#26a69a', '#9c27b0', '#ef5350', '#ff9800'];
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  let accumulator = 0;

  const stops = values.map((value, idx) => {
    const start = (accumulator / total) * 100;
    accumulator += value;
    const end = (accumulator / total) * 100;
    const color = palette[idx % palette.length];
    return `${color} ${start}% ${end}%`;
  });

  return `conic-gradient(${stops.join(', ')})`;
};

const onSubmit = (componentId: string) => {
  $q.notify({
    type: 'positive',
    message: `Formulário ${componentId} enviado com sucesso.`
  });
};
</script>

<style scoped>
.component-card {
  background: #fff;
}

.line-chart {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 8px;
}

.line-chart svg {
  width: 100%;
  height: 120px;
}

.pie-wrap {
  display: flex;
  align-items: center;
}

.pie-chart {
  width: 140px;
  height: 140px;
  border-radius: 50%;
}
</style>
