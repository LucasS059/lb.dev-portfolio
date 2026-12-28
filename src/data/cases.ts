import type { Step } from '../components/StepList'

export type Case = { title: string; text: string; steps: Step[]; featured?: boolean }

export const modernization = {
  title: 'Um sistema de mais de dez anos, que não podia parar',
  text: 'No estágio, assumi um sistema antigo no meio de uma modernização iniciada por outro desenvolvedor. Entendi o que existia, continuei a parte que atende vários clientes no mesmo sistema, configurei o novo servidor do zero e coloquei a nova versão em produção.',
  technologies: 'Node.js, PostgreSQL, Docker, Nginx, AWS e GitHub Actions',
  changes: [
    { topic: 'Instalação', before: 'Uma por cliente', after: 'Uma para todos' },
    { topic: 'Servidor', before: 'Montado à mão', after: 'Docker' },
    { topic: 'Publicação', before: 'Manual, por cliente', after: 'Automática, até 1min30' },
    { topic: 'Se algo cair', before: 'Alguém percebe', after: 'Alerta na hora' },
  ],
}

export const cases: Case[] = [
  {
    title: 'O chamado chega sozinho na equipe',
    text: 'O cliente abre o chamado em uma tela do próprio sistema, e ele aparece no Linear para a equipe da Wassamara atender. Fiz a tela e a integração.',
    steps: [
      { label: 'Cliente abre o chamado', status: 'No sistema' },
      { label: 'API do Linear', status: 'Chamado criado' },
      { label: 'Equipe', status: 'Atende', result: 'done' },
    ],
  },
  {
    title: 'Uma vaga, dois cliques no mesmo segundo',
    featured: true,
    text: 'Um sistema comum pode confirmar os dois, e a loja descobre só quando chegam dois carros. No Trimo, o PostgreSQL trava a agenda por um instante e só um entra.',
    steps: [
      { label: 'Ana, às 14:02:07', status: 'Ficou com a vaga', result: 'done' },
      { label: 'Bruno, às 14:02:07', status: 'Vê outro horário', result: 'failed' },
    ],
  },
  {
    title: 'Esse pagamento é verdadeiro?',
    featured: true,
    text: 'Nenhum aviso é aceito só porque chegou. O servidor confere quem mandou e pergunta ao Mercado Pago antes de dar baixa.',
    steps: [
      { label: 'Aviso de pagamento', status: 'Chegou' },
      { label: 'Assinatura', status: 'Conferida' },
      { label: 'Mercado Pago', status: 'Consultado' },
      { label: 'Baixa no sistema', status: 'Feita', result: 'done' },
    ],
  },
  {
    title: 'O WhatsApp caiu. E agora?',
    text: 'A mensagem espera em uma fila, e o sistema tenta de novo sem parar a loja.',
    steps: [
      { label: 'Tentativa 1', status: 'Falhou', result: 'failed' },
      { label: 'Tentativa 2', status: 'Falhou', result: 'failed' },
      { label: 'Tentativa 3', status: 'Enviada', result: 'done' },
    ],
  },
  {
    title: 'Atualizar sem quebrar',
    text: 'Se um teste falha, a versão não é publicada.',
    steps: [
      { label: 'Código', status: 'Verificado' },
      { label: 'Testes', status: 'Aprovados' },
      { label: 'Nova versão', status: 'No ar', result: 'done' },
    ],
  },
]
