import type { Step } from '../components/StepList'

type Image = { src: string; alt: string }

type TrimoScreen = { name: string; images: Image[]; phones?: boolean }

export type MobileProjectData = {
  name: string
  description: string
  role: string
  steps: Step[]
  note?: string
  images: Image[]
}

export const trimoScreens: TrimoScreen[] = [
  { name: 'Pátio', images: [{ src: '/img/trimo-patio.webp', alt: 'Carros da loja separados por etapa' }] },
  { name: 'Financeiro', images: [{ src: '/img/trimo-financeiro.webp', alt: 'Faturamento do mês' }] },
  {
    name: 'Agendamento',
    phones: true,
    images: [
      { src: '/img/trimo-servico.webp', alt: 'Escolha do serviço' },
      { src: '/img/trimo-horario.webp', alt: 'Escolha do horário' },
      { src: '/img/trimo-confirmado.webp', alt: 'Agendamento confirmado' },
    ],
  },
]

export const trimoNumbers = [
  { value: '26', label: 'telas' },
  { value: '104', label: 'rotas de API' },
  { value: '+120', label: 'testes automáticos' },
]

export const mobileProjects: MobileProjectData[] = [
  {
    name: 'Confere',
    description:
      'Compara um TCC com a lista de exigências do professor. Quando encontra a prova, mostra o trecho e a página. Quando não encontra, pede que o aluno revise.',
    role: 'Projeto acadêmico no Instituto Mauá de Tecnologia, em equipe de seis. Trabalhei nas telas e no login.',
    steps: [
      { label: 'Exigências do professor', status: 'Cadastradas' },
      { label: 'TCC em PDF ou Word', status: 'Enviado' },
      { label: 'Prova encontrada', status: 'Trecho e página', result: 'done' },
    ],
    note: 'No teste com 8 TCCs, 42 de 45 aprovações estavam certas. A IA aprovou 57% dos itens atendidos e deixou o resto para revisão.',
    images: [
      { src: '/img/confere-entrega.webp', alt: 'Nova entrega no Confere' },
      { src: '/img/confere-projeto.webp', alt: 'Novo projeto no Confere' },
    ],
  },
  {
    name: 'FitMind',
    description:
      'Grava corridas, caminhadas e pedaladas pelo GPS, desenha o percurso no mapa e encontra quadras e parques por perto. A IA responde olhando os últimos treinos da pessoa.',
    role: 'Projeto acadêmico no Instituto Mauá de Tecnologia, em equipe. Trabalhei nas telas, na gravação do treino, no mapa, na conversa com a IA, no banco de dados e nas integrações.',
    steps: [
      { label: 'Distância e calorias', status: 'Calculadas na hora' },
      { label: 'Quadras e parques', status: 'Até 5 km' },
      { label: 'Servidor de mapas caiu', status: 'Tenta outros dois', result: 'done' },
    ],
    images: [
      { src: '/img/fitmind-inicio.webp', alt: 'Tela inicial do FitMind' },
      { src: '/img/fitmind-mapa.webp', alt: 'Mapa de lugares no FitMind' },
    ],
  },
]
