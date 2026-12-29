type Image = { src: string; alt: string }

type TrimoScreen = { name: string; images: Image[]; phones?: boolean }

export type MobileProjectData = {
  name: string
  description: string
  role: string
  note?: string
  code?: string
  images: Image[]
}

export const trimoScreens: TrimoScreen[] = [
  {
    name: 'Agendamento',
    phones: true,
    images: [
      { src: '/img/trimo-servico.webp', alt: 'Escolha do serviço' },
      { src: '/img/trimo-horario.webp', alt: 'Escolha do horário' },
      { src: '/img/trimo-confirmado.webp', alt: 'Agendamento confirmado' },
    ],
  },
  { name: 'Pátio', images: [{ src: '/img/trimo-patio.webp', alt: 'Carros da loja separados por etapa' }] },
  { name: 'Financeiro', images: [{ src: '/img/trimo-financeiro.webp', alt: 'Faturamento do mês' }] },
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
    note: 'No teste da equipe com 8 TCCs, a IA aprovou 45 itens e acertou 42. Ela reconheceu 57% dos itens atendidos e deixou o resto para revisão.',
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
    code: 'https://github.com/LucasS059/FitMind',
    images: [
      { src: '/img/fitmind-inicio.webp', alt: 'Tela inicial do FitMind' },
      { src: '/img/fitmind-mapa.webp', alt: 'Mapa de lugares no FitMind' },
    ],
  },
  {
    name: 'Extintores do Metrô',
    description:
      'Cadastra os extintores das estações do Metrô de São Paulo e gera um QR Code para cada um. Pelo celular, dá para consultar o local, a validade e as manutenções.',
    role: 'Projeto acadêmico no Instituto Mauá de Tecnologia, em equipe. Trabalhei nas telas e no servidor, no meu primeiro contato com Flutter.',
    images: [
      { src: '/img/metro-inicio.webp', alt: 'Tela inicial do aplicativo de extintores' },
      { src: '/img/metro-registro.webp', alt: 'Cadastro de um extintor em quatro etapas' },
    ],
  },
]
