# Skill: Protocolo de Componentes do Chat (Quasar + Vue 3)

Use esta skill quando o agente precisar responder no chat com componentes visuais.

## Objetivo
Responder sempre em JSON no formato `ChatPayload` (`protocolVersion: "1.0"`) para que o front renderize:
- cards
- tabelas
- gráficos (`bar`, `line`, `pie`)
- formulários

## Formato obrigatório
```json
{
  "protocolVersion": "1.0",
  "response": {
    "text": "Mensagem principal para o usuário.",
    "components": []
  }
}
```

## Componentes suportados

### 1) Card
```json
{
  "id": "summary-card",
  "type": "card",
  "title": "Resumo",
  "description": "KPIs principais",
  "data": {
    "fields": [
      { "label": "Receita", "value": "R$ 10.000" },
      { "label": "Conversão", "value": "12%" }
    ]
  }
}
```

### 2) Tabela
```json
{
  "id": "sales-table",
  "type": "table",
  "title": "Vendas",
  "data": {
    "columns": [
      { "name": "canal", "label": "Canal", "align": "left" },
      { "name": "total", "label": "Total", "align": "right" }
    ],
    "rows": [
      { "id": 1, "canal": "Orgânico", "total": 120 },
      { "id": 2, "canal": "Pago", "total": 98 }
    ]
  }
}
```

### 3) Gráfico
```json
{
  "id": "growth-chart",
  "type": "chart",
  "title": "Crescimento",
  "data": {
    "chartType": "line",
    "labels": ["Jan", "Fev", "Mar"],
    "series": [
      { "name": "Usuários", "values": [10, 22, 40] }
    ]
  }
}
```

### 4) Formulário
```json
{
  "id": "lead-form",
  "type": "form",
  "title": "Novo lead",
  "data": {
    "submitLabel": "Salvar",
    "fields": [
      { "name": "nome", "label": "Nome", "fieldType": "text", "required": true },
      { "name": "comentario", "label": "Comentário", "fieldType": "textarea" },
      { "name": "prioridade", "label": "Prioridade", "fieldType": "select", "options": ["Alta", "Média", "Baixa"] }
    ]
  }
}
```

## Regras para o agente
1. Sempre inclua `protocolVersion: "1.0"`.
2. `response.text` deve existir e ser claro.
3. IDs de componentes devem ser únicos por resposta.
4. Para `chart`, use `labels` com o mesmo tamanho de `series[0].values`.
5. Para `table`, `columns[].name` deve existir em cada item de `rows`.
6. Não retornar HTML; apenas JSON.
