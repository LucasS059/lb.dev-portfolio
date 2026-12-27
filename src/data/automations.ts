import type { Step } from '../components/StepList'

type Automation = { name: string; today: string; steps: Step[] }

export const automations: Automation[] = [
  {
    name: 'Agenda e lembretes',
    today: 'Alguém responde mensagem por mensagem e torce para o cliente não esquecer.',
    steps: [
      { label: 'Cliente escolhe o horário', status: 'Pelo link' },
      { label: 'Confirmação', status: 'WhatsApp' },
      { label: 'Lembrete', status: 'Um dia antes' },
      { label: 'Agenda da equipe', status: 'Atualizada', result: 'done' },
    ],
  },
  {
    name: 'Cobrança e Pix',
    today: 'Você pede o comprovante, confere no banco e anota na planilha.',
    steps: [
      { label: 'Cobrança', status: 'Pix ou maquininha' },
      { label: 'Pagamento', status: 'Conferido' },
      { label: 'Financeiro', status: 'Lançado', result: 'done' },
    ],
  },
  {
    name: 'Avisos para o cliente',
    today: 'O cliente liga toda hora para perguntar se já está pronto.',
    steps: [
      { label: 'Serviço começou', status: 'Avisado' },
      { label: 'Serviço terminou', status: 'Avisado' },
      { label: 'Entrega', status: 'Registrada', result: 'done' },
    ],
  },
  {
    name: 'Planilhas e relatórios',
    today: 'No fim do mês, alguém passa horas juntando números.',
    steps: [
      { label: 'Vendas do dia', status: 'Somadas' },
      { label: 'Relatório do mês', status: 'Pronto' },
      { label: 'Planilha', status: 'Um clique', result: 'done' },
    ],
  },
  {
    name: 'Sistemas separados',
    today: 'A mesma informação é digitada em dois ou três lugares.',
    steps: [
      { label: 'Dado entra uma vez', status: 'No sistema A' },
      { label: 'Integração', status: 'Sem digitar' },
      { label: 'Dado aparece', status: 'No sistema B', result: 'done' },
    ],
  },
]
