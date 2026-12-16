import type { RoadmapTrack, TopicState, Text } from './types';
import { t2 } from './text';

const topic = (title: Text, state: TopicState) => ({ title, state });

export const roadmap: RoadmapTrack[] = [
  {
    id: 'web-academy',
    label: 'Web Academy',
    modules: [
      { title: 'Front-end', topics: [
        topic(t2('HTML, CSS and DOM', 'HTML, CSS e DOM'), 'done'),
        topic('JavaScript', 'done'),
        topic('Bootstrap', 'done'),
        topic('React', 'done'),
        topic(t2('State management', 'Gerenciamento de estado'), 'done'),
      ] },
      { title: 'Back-end', topics: [
        topic('Node.js', 'done'),
        topic('TypeScript', 'done'),
        topic('Express', 'done'),
        topic(t2('Databases', 'Banco de dados'), 'done'),
        topic('REST APIs', 'done'),
        topic(t2('Cookies, sessions and auth', 'Cookies, sessões e autenticação'), 'now'),
      ] },
      { title: t2('Delivery', 'Entrega'), topics: [
        topic(t2('Version control', 'Controle de versão'), 'done'),
        topic(t2('Agile process', 'Processo ágil'), 'done'),
        topic(t2('Containers', 'Contêineres'), 'next'),
        topic(t2('Testing', 'Testes'), 'next'),
        topic(t2('CI and deploy', 'CI e deploy'), 'next'),
        topic(t2('Guided final project', 'Projeto prático guiado'), 'next'),
      ] },
    ],
  },
  {
    id: 'applied-ai',
    label: t2('Applied AI', 'IA aplicada'),
    modules: [
      { title: t2('Fundamentals', 'Fundamentos'), topics: [
        topic(t2('Tokens and context window', 'Tokens e janela de contexto'), 'next'),
        topic('Prompting', 'done'),
        topic(t2('Structured output with Zod', 'Saída estruturada com Zod'), 'now'),
        topic('Embeddings', 'next'),
        topic(t2('Hallucination and limits', 'Alucinação e limites'), 'next'),
        topic(t2('Project: a typed AI endpoint in Node', 'Projeto: endpoint de IA tipado em Node'), 'next'),
      ] },
      { title: 'RAG', topics: [
        topic('Chunking', 'next'),
        topic(t2('Vector search with pgvector', 'Busca vetorial com pgvector'), 'next'),
        topic(t2('Hybrid search', 'Busca híbrida'), 'next'),
        topic('Reranking', 'next'),
        topic(t2('Citations', 'Citações'), 'next'),
        topic(t2('Project: RAG over a knowledge base', 'Projeto: RAG numa base de conhecimento'), 'next'),
      ] },
      { title: t2('Agents', 'Agentes'), topics: [
        topic('Tool use', 'next'),
        topic('MCP', 'next'),
        topic('Workflows', 'next'),
        topic('Human-in-the-loop', 'next'),
        topic(t2('Project: an MCP server for the RAG', 'Projeto: servidor MCP para o RAG'), 'next'),
      ] },
      { title: 'Evals', topics: [
        topic('Golden set', 'next'),
        topic('LLM-as-judge', 'next'),
        topic(t2('Evals in CI', 'Evals no CI'), 'next'),
        topic(t2('Project: evals for the RAG', 'Projeto: evals do RAG'), 'next'),
      ] },
      { title: t2('Cost and latency', 'Custo e latência'), topics: [
        topic(t2('Choosing the model', 'Escolha de modelo'), 'next'),
        topic('Streaming', 'next'),
        topic('Prompt caching', 'next'),
        topic('Batch', 'next'),
        topic(t2('Project: cut cost and latency', 'Projeto: cortar custo e latência'), 'next'),
      ] },
      { title: t2('Security', 'Segurança'), topics: [
        topic('Prompt injection', 'next'),
        topic(t2('Tool permissions', 'Permissões de tools'), 'next'),
        topic('Guardrails', 'next'),
        topic(t2('Personal data (PII)', 'Dados pessoais (PII)'), 'next'),
        topic(t2('Project: attack my own agent', 'Projeto: atacar o próprio agente'), 'next'),
      ] },
      { title: t2('Production', 'Produção'), topics: [
        topic(t2('Observability', 'Observabilidade'), 'next'),
        topic(t2('Retries and fallbacks', 'Retries e fallbacks'), 'next'),
        topic(t2('Rate limits and queues', 'Rate limits e filas'), 'next'),
        topic(t2('Project: the RAG in production', 'Projeto: RAG em produção'), 'next'),
      ] },
    ],
  },
];

/** Quantos tópicos de uma trilha estão feitos. */
export function trackProgress(track: RoadmapTrack) {
  const all = track.modules.flatMap((m) => m.topics);
  const done = all.filter((t) => t.state === 'done').length;
  return { done, total: all.length, percent: all.length ? Math.round((done / all.length) * 100) : 0 };
}
