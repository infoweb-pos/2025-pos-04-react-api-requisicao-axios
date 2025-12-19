# Instruções para agentes Copilot / AI (resumo do repositório)

Objetivo curto
- Projeto didático: Next.js + TypeScript + Tailwind + Axios para consumir a API de todos do DummyJSON.

Visão geral (big picture)
- App usa diretório `app/` do Next.js (app router). Páginas de cliente devem declarar `"use client"` no topo.
- Requisições a APIs externas são feitas com `axios`; dados úteis chegam em `response.data` (ex.: `response.data.todos`).
- Estilo via Tailwind; componentes usam classes utilitárias em JSX.

Comandos essenciais
- Instalar dependências: `npm i`
- Rodar em dev: `npm run dev` (acessar `http://localhost:3000/todos` para a página de exemplo)
- Instalar Axios quando necessário: `npm i axios`

Padrões e convenções do projeto
- Componentes de listagem de tarefas seguem `app/todos/page.tsx` (exemplo no README).
- Use `useState<T[]>` + `useEffect` no componente cliente para carregar dados dinâmicos.
- Trate estados `loading` e `error` localmente no componente (padrão do exemplo).
- Prefira acessar a lista em `response.data.todos` quando consumir DummyJSON.
- Mensagens de commit didáticas: o README sugere mensagens explícitas (ex.: "adicionado acesso a api dummyjson", "criado página de lista de tarefas").

Pontos de atenção específicos
- Verificar se o arquivo é cliente antes de usar hooks React no app router (`"use client"`).
- Não assumir a presença de rotas — alguns exercícios pedem copiar/duplicar `src/app/page.tsx` → `src/app/tarefas/page.tsx`.
- Não há testes automáticos no repositório base; mudanças manuais devem ser verificadas executando `npm run dev`.

Exemplos rápidos (baseados no README)
- Fazer GET com axios:

  const response = await axios.get('https://dummyjson.com/todos')
  const todos = response.data.todos

- Renderização defensiva:

  if (loading) return <Loading />
  if (error) return <ErrorMessage />

O que o agente deve evitar
- Não modificar o escopo do projeto sem instruções (é material de aula).
- Evitar alterações de build/infra; foque em componentes, rotas e requisições.

Onde atualizar esta instrução
- Se o repositório ganhar testes, scripts de CI ou nova estrutura, atualize este arquivo e mencione os comandos de build/test.

Pergunta ao mantenedor
- Quer que eu adicione exemplos de PR/branch naming ou um checklist de revisão para alunos?
