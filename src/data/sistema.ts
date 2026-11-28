export interface CompendiumEntry {
  id: string;
  categoria: 'Origem' | 'Subclasse' | 'Dom & Fardo' | 'Qualidade' | 'Defeito' | 'Facção' | 'Efeito' | 'Artesanato' | 'Bestiário' | 'Regra';
  nome: string;
  subtitulo?: string;
  bonus?: string;
  requisito?: string;
  descricao: string;
}

export const PERICIAS_POR_ATRIBUTO = {
  social: [
    { id: 'intimidação', nome: 'Intimidação', desc: 'Forçar alguém a obedecer por medo.' },
    { id: 'domar_animal', nome: 'Domar Animal', desc: 'Treinamento ou controle de criaturas animais.' },
    { id: 'lideranca', nome: 'Liderança', desc: 'Inspirar, coordenar e comandar outros.' },
    { id: 'persuasao', nome: 'Persuasão', desc: 'Convencer, negociar ou enganar com carisma.' },
    { id: 'psicologia', nome: 'Psicologia', desc: 'Entender emoções, comportamentos e identificar mentiras.' },
  ],
  inteligencia: [
    { id: 'percepcao', nome: 'Percepção', desc: 'Notar detalhes, sons e pistas no ambiente.' },
    { id: 'reparos', nome: 'Reparos', desc: 'Consertar ou improvisar/criar máquinas e eletrônicos.' },
    { id: 'ciencias', nome: 'Ciências', desc: 'Conhecimentos acadêmicos e técnicos em geral.' },
    { id: 'cozinha', nome: 'Cozinha', desc: 'Preparação de alimentos, conservação e nutrição.' },
    { id: 'medicina', nome: 'Medicina', desc: 'Diagnóstico, primeiros socorros e tratamentos médicos.' },
    { id: 'pilotar', nome: 'Pilotar', desc: 'Condução de veículos (carros, aviões, helicópteros, barcos).' },
  ],
  fisico: [
    { id: 'natacao', nome: 'Natação', desc: 'Sobrevivência e movimentação em ambientes aquáticos.' },
    { id: 'desarmado', nome: 'Desarmado', desc: 'Luta corpo a corpo sem armas.' },
    { id: 'furtividade', nome: 'Furtividade', desc: 'Agir sem ser visto ou ouvido.' },
    { id: 'armas_brancas', nome: 'Armas Brancas', desc: 'Facas, espadas, machados etc.' },
    { id: 'arcos_bestas', nome: 'Arcos e Bestas', desc: 'Armamento de projeção tradicional: flechas e bestas (FIS ou INT).' },
    { id: 'armas_fogo', nome: 'Armas de Fogo', desc: 'Uso e manutenção de armas de fogo (FIS ou INT).' },
  ]
};

export function calcularBonusAtributo(valor: number): number {
  if (valor <= 0) return 0;
  if (valor <= 2) return 0;
  if (valor === 3) return 1;
  if (valor <= 5) return 2;
  if (valor <= 7) return 3;
  if (valor <= 9) return 4;
  if (valor <= 11) return 5;
  if (valor <= 15) return 6;
  if (valor <= 20) return 7;
  return 8; // Sobre-humano / Infectados
}

export function getResumoAtributo(valor: number): string {
  if (valor <= 0) return 'Incapaz de agir (não rola teste)';
  if (valor <= 2) return 'Crianças / Sedentário';
  if (valor === 3) return 'Pessoa comum';
  if (valor <= 5) return 'Um pouco acima da média';
  if (valor <= 7) return 'Atleta amador / Esperto';
  if (valor <= 9) return 'Soldado treinado / Médico experiente';
  if (valor <= 11) return 'Profissional notável / Elite';
  if (valor <= 15) return 'Talentoso / Gênio';
  if (valor <= 20) return 'Quase sobre-humano / Olímpico';
  return 'Sobre-humano / Infectado';
}

export function getAcoesPorFisico(fis: number): string {
  if (fis <= 2) return '1 Ação OU 1 Reação (fazer os dois gera Fadiga)';
  if (fis === 3) return '1 Ação e 1 Reação por rodada';
  if (fis <= 9) return '1 Ação e 2 Reações por rodada';
  if (fis === 10) return '2 Ações, 3 Reações e 2 Ações Livres por rodada';
  return '3 Ações, 3 Reações e 3 Ações Livres por rodada';
}

export const TABELA_CA = [
  { parte: 'Cabeça', corpo: 17, distancia: 22 },
  { parte: 'Olho', corpo: 18, distancia: 25 },
  { parte: 'Tronco', corpo: 15, distancia: 16 },
  { parte: 'Braço Esquerdo', corpo: 12, distancia: 12 },
  { parte: 'Braço Direito', corpo: 12, distancia: 12 },
  { parte: 'Perna Esquerda', corpo: 12, distancia: 12 },
  { parte: 'Perna Direita', corpo: 12, distancia: 12 },
];

export const ARMAS_BASE = [
  { nome: 'Soco', dano: '2d6 + ½ FIS', critico: 'FIS total', tipo: 'Impacto', espaco: 0 },
  { nome: 'Chute', dano: '1d10 + ½ FIS', critico: 'FIS total', tipo: 'Impacto', espaco: 0 },
  { nome: 'Mordida', dano: '1d10', critico: '11', tipo: 'Perfurante', espaco: 0 },
  { nome: 'Dardos', dano: '1d4', critico: '5', tipo: 'Contundente', espaco: 1 },
  { nome: 'Faca / Lâmina Curta', dano: '2d6 + FIS + Perícia', critico: '20', tipo: 'Perfurante/Cortante', espaco: 1 },
  { nome: 'Espada / Lâmina Longa', dano: '3d6 + FIS + Perícia', critico: '30 + Bônus FIS', tipo: 'Cortante/Perfurante', espaco: 1 },
  { nome: 'Martelo de Combate', dano: '5d6 + FIS + Perícia', critico: '40', tipo: 'Impacto/Perfurante', espaco: 2 },
  { nome: 'Revólver', dano: '3d4 + Perícia', critico: '30', tipo: 'Pólvora, Perfurante', espaco: 1 },
  { nome: 'Rifle', dano: '3d8 + Perícia + 7', critico: '43', tipo: 'Pólvora, Perfurante', espaco: 2 },
  { nome: 'Escopeta', dano: '5d6 longe / 56 queima-roupa + Perícia', critico: '80 perto / 60 longe', tipo: 'Pólvora, Perfurante, Impacto', espaco: 2 },
  { nome: 'Arco e Flecha', dano: '2d6 + Perícia (3d6+1 mirando)', critico: '25', tipo: 'Perfurante', espaco: 2 },
  { nome: 'Lança-chamas', dano: '6d10 (6 queimadura/turno)', critico: 'Queimadura contínua', tipo: 'Queimadura', espaco: 3 },
  { nome: 'Granada de Fragmentação', dano: '5d6 (explode em 1 rodada)', critico: 'Área', tipo: 'Explosão e Perfuração', espaco: 1 },
  { nome: 'Explosivo', dano: '6d6 + 3', critico: 'Área', tipo: 'Explosão e Queimadura', espaco: 1 },
  { nome: 'Coquetel Molotov', dano: '6d4 (4 fogo direto/rodada)', critico: 'Instantâneo', tipo: 'Explosão, Queimadura, Impacto', espaco: 1 },
  { nome: 'Granada Flash', dano: 'Atordoado e Cegueira (1d2+1 turnos)', critico: 'Instantâneo', tipo: 'Atordoamento', espaco: 1 },
];

export const COMPENDIO: CompendiumEntry[] = [
  // REGRAS ESSENCIAIS
  {
    id: 'regra-2d6',
    categoria: 'Regra',
    nome: 'Sistema 2d6 & Regra do 5',
    subtitulo: 'Mecânica Central de Testes',
    descricao: 'Role 2d6 + Bônus do Atributo + Perícia. FORA DE COMBATE: os bônus só somam se a soma pura dos 2 dados for 5 ou mais (4 ou menos nos dados = falha automática, salvo exceções). EM COMBATE: a regra do 5 não se aplica, pois os alvos possuem CA. [1,1] = Falha Crítica (-1 Moral, bônus não contam). [6,6] = Sucesso Crítico (+1 Moral, sucesso automático, dano dobrado em ataques). Forçar Teste: se tirar falha normal (ex: [5,5]), pode rolar 2d6 novamente precisando tirar 11+ para somar bônus; se falhar de novo, vira Falha Crítica (-1 Moral).'
  },
  {
    id: 'regra-moral',
    categoria: 'Regra',
    nome: 'Moral & Consciência',
    subtitulo: 'Sanidade e Vontade de Viver',
    descricao: 'Moral vai de 1 a 6 (padrão inicial: 3). Chegar a 1 ou 0 gera desespero, vazio ou suicídio. Teste de Moral: role 1d6; precisa tirar MENOS que sua Moral atual (Moral 1 falha auto; Moral 6 passa auto). Consciência vai de 0 a 10: boas ações e cenas positivas dão pontos; ao completar 10 pontos de Consciência, converte em +1 de Moral. Exemplos: Perder pessoa próxima (-2 Moral), Falha crítica (-1 Moral), 1 dia sem comer (-1 Moral), Falhar objetivo (-1 Moral), Sucesso crítico (+1 Moral).'
  },
  {
    id: 'regra-fome',
    categoria: 'Regra',
    nome: 'Fome & Sede',
    subtitulo: 'Sobrevivência Diária',
    descricao: 'Ao passar o dia sem comer/beber, faz Teste de Moral (1d6 <= Moral). Sem comer: 1º dia (-1 Moral), 2º dia (-2 Moral), 3º dia (-3 Moral). Sem beber: 1º dia (fraquezas), 2º dia (Fadiga automática mesmo se imune), 3º dia (Moral cai para 0).'
  },
  {
    id: 'regra-vida',
    categoria: 'Regra',
    nome: 'Vida Localizada & Ferimentos',
    subtitulo: 'Membros e Morte',
    descricao: 'Cabeça: 25 + FIS | Torso: 11 + FIS | Braços e Pernas: 8 + FIS cada. Ferimento Leve: dano não baixa da metade. Ferimento Grave: vida abaixo da metade. Ferimento Profundo: novo dano após grave (causa 1 de dano/rodada se não tratar com DT 19). Chegar a -1 em membro não vital = perde o membro. Chegar a -1 em Cabeça/Torso = 3 rodadas sangrando (-1/rodada até -5 = morte; em combate letal, -4 mata). Dano contundente zerando Cabeça/Torso = teste de FIS DT 13 ou desmaia.'
  },
  {
    id: 'regra-combate',
    categoria: 'Regra',
    nome: 'Combate, Movimentação e Cobertura',
    subtitulo: 'Turnos e Ações',
    descricao: 'Iniciativa padrão: ordem decrescente de Físico Base (opcional: 1d6 + Bônus FIS). Anuncie qual parte do corpo vai atacar antes de rolar. Movimentação por Faixas (2 faixas = 1 Ação): Corpo a Corpo, Longe, Muito Longe. Ações: Mirar (Ação Livre: vantagem + soma INT no dano), Agachar (Ação Livre: +5 CA), Defesa (Reação: soma Bônus FIS na CA corpo a corpo), Esquiva (Reação se não andou: soma metade Bônus FIS na CA), Cobertura (1 faixa: Madeira RD 10, Concreto RD 15, Pedra RD 20).'
  },
  {
    id: 'regra-cicatriz',
    categoria: 'Regra',
    nome: 'Progressão & Cicatrizes',
    subtitulo: 'Evolução de Personagem',
    descricao: 'Ganha 1 Cicatriz ao: ganhar +1 Moral já estando cheia; perder membro; sobreviver após zerar parte vital; resistir a perder moral. Final de campanha dá +5 Cicatrizes. Superar Cicatriz em descanso extenso: 2 Cicatrizes (+1 Atributo Base ou Perícia), 3 Cicatrizes (Remover 1 Defeito OU Adquirir 1 Qualidade), 4 Cicatrizes (1 Subclasse), 6 Cicatrizes (1 Origem).'
  },

  // ORIGENS
  {
    id: 'orig-polivalente',
    categoria: 'Origem',
    nome: 'Polivalente',
    bonus: '+15 pontos em qualquer perícia',
    descricao: 'Exclusividade: Se não escolher subclasse e outra origem, ganha +5 pontos em perícias e aprende habilidades/passivas de outras origens ao observá-las e ser ensinado (sem teste de INT). Ganha +1 Consciência sempre que aprender algo novo.'
  },
  {
    id: 'orig-imparavel',
    categoria: 'Origem',
    nome: 'Imparável',
    bonus: '+5 Físico Base, +5 pontos em perícias de FIS, +2 Espaços de item',
    requisito: 'Mínimo 3 defeitos A MAIS (sem ganhar 3 qualidades)',
    descricao: 'Durabilidade: difícil ficar doente e não sofre penalidade na chuva. Resistência: escolha 1 tipo de dano para reduzir pela metade. Imparável: seu Físico Base reduz qualquer tipo de dano em qualquer parte do corpo. Especial (Adrenalina Melhorada): após 3 mortes no combate ou sequência de danos graves, ganha +10 FIS Base e +10 vida temporária em cada membro; após 3 rodadas sem dano ou fim do combate, fica com FIS 1 até descansar.'
  },
  {
    id: 'orig-armeiro',
    categoria: 'Origem',
    nome: 'Armeiro',
    bonus: '+6 Armas de Fogo e +5 Armas Brancas (ou invertido)',
    descricao: 'Arma Favorita: cria perícia exclusiva começando em +6 e a arma não ocupa espaço. Se for arma de fogo, soma INT Base (não o bônus) no dano. Cada morte com ela dá +1 Consciência, ignora/quebra armadura e aplica efeito Quebrado (sem cura por 1d6 dias). Se a arma for destruída, perde -2 permanente na perícia exclusiva.'
  },
  {
    id: 'orig-piloto',
    categoria: 'Origem',
    nome: 'Piloto',
    bonus: '+3 perícias INT, +1 SOC Base, +3 Liderança, -5 em alguma perícia FIS',
    requisito: '1 defeito a mais',
    descricao: 'Manuseia gasolina sem teste. +3 Consciência na primeira vez que usar veículo funcional. Escolha 1 Histórico (ganha outro ao atingir 6 Moral): Resgate (+5 Condução, ignora clima, cura Quebrado/Pânico nos passageiros, aliados ganham +4 Consciência/sessão); Combate (+1 FIS Base, +6 Armas de Fogo ou Arcos, +5 Condução, veículo reduz FIS+35 de dano); Campo (nunca se perde, vantagem em mapas/rádios, +2 INT Base, +1 Moral); Experiente (+6 Condução, pilota aeronaves/barcos/helicópteros).'
  },
  {
    id: 'orig-socorrista',
    categoria: 'Origem',
    nome: 'Socorrista',
    bonus: '+6 Medicina, +4 Inteligência Base',
    descricao: 'Um conjunto de até 6 kits médicos não ocupa espaço de item. Ganha +1 faixa de movimento e +1 ação livre em combate quando aliados estiverem em perigo. Cura com kit médico é sempre valor cheio: 18 + Medicina. Imune a Pânico e Adrenalina enquanto trata alguém.'
  },
  {
    id: 'orig-lider',
    categoria: 'Origem',
    nome: 'Líder-Função',
    bonus: '+6 Social Base, +6 Liderança',
    requisito: 'Haver um grupo (jogadores ou NPCs) e aceitar uma maldição do mestre',
    descricao: 'Margem de Crítico em 11 [6,5] além de [6,6]. Presença inspira quem te conhece (+5 Consciência). Perfeito: pega 3 qualidades sem precisar de 3 defeitos. Resistência a 1 tipo de dano. Ativas: Bússola (converte 5 Consciência em +1 Moral para aliado); "Sem tempo irmão" (aliados ignoram fobias/traumas em combate). Obs: ter mais de 2 líderes no grupo desativa as passivas.'
  },
  {
    id: 'orig-dedicado',
    categoria: 'Origem',
    nome: 'Dedicado',
    bonus: '+3 Inteligência Base',
    descricao: 'Escolha um foco: Chefe de Cozinha (+3 Cozinha; comidas curam [Cozi]d4 + 10 no descanso); Professor (escolhe 1 perícia para começar em 6; ensinar dá +3 na perícia ao aluno e +2 SOC Base a você; exige +1 defeito); Pesquisador (-2 Moral inicial recuperável ao descobrir algo dos infectados; +6 pontos em perícias INT e diário sobre infectados).'
  },
  {
    id: 'orig-exterminador',
    categoria: 'Origem',
    nome: 'Exterminador',
    bonus: '+5 Desarmado, +1 Físico Base',
    descricao: 'Imune a Pânico causado por infectados e imune a perder Moral para infectados. Escolha um estilo: Solitário (-2 SOC Base, +2 INT ou FIS Base); Comandante Linha de Frente (+5 Armas de Fogo, +1 SOC Base, ganha/perde 3 Consciência conforme plano); Bruto (+5 Armas Brancas, +1 FIS Base, soma FIS no dano de armas brancas pesadas; req: FIS 4).'
  },
  {
    id: 'orig-engenhoqueiro',
    categoria: 'Origem',
    nome: 'Engenhoqueiro',
    bonus: '+3 Inteligência Base, +6 Reparos, +10 pontos em perícias de INT',
    descricao: 'Reparar algo dá +2 Consciência. Rola 3d6 em testes de fabricação. "Apenas o necessário": reduz pela metade (mínimo 1) os materiais para artesanato. "Só um segundo": cria artesanal ou arma improvisada em combate (local seguro) como ação livre. Primeira vez que alguém usa sua criação dá +5 Consciência.'
  },
  {
    id: 'orig-religioso',
    categoria: 'Origem',
    nome: 'Religioso',
    bonus: '+6 Social Base, +6 pontos em qualquer perícia',
    descricao: 'Imunidade a Pânico na sessão após parar para orar. Convicção: Moral nunca cai abaixo de 2. Comunhão: membros da mesma fé ajudam de bom grado; se houver irmão de fé no grupo, ambos têm vantagem em perícias (com bônus > 0). "Crer no milagre" (1x na vida): se zerar/negativar membro, escolha um número de 1 a 4 e role 1d4; se acertar, restaura membro para 1 e +1 Moral; se errar, perde toda a Moral.'
  },

  // SUBCLASSES
  {
    id: 'sub-furtivo',
    categoria: 'Subclasse',
    nome: 'Furtivo',
    bonus: '+5 Furtividade',
    requisito: '1 defeito a mais sem ganhar qualidade',
    descricao: '1x por combate pode sumir se o local favorecer. Modo Furtivo: após ficar furtivo com sucesso, passa automaticamente em testes corpo a corpo contra o alvo (ataques causam dano direto).'
  },
  {
    id: 'sub-galeno',
    categoria: 'Subclasse',
    nome: 'Galeno',
    bonus: '+5 Medicina (limite 6), -2 em um atributo base à escolha',
    descricao: 'Sempre encontra itens médicos em testes de Percepção onde existirem. "Espaço para mais um": carrega itens médicos extras igual ao seu valor de Medicina. Passa direto ao analisar/achar remédios e ervas.'
  },
  {
    id: 'sub-impostor',
    categoria: 'Subclasse',
    nome: 'Impostor',
    bonus: '+3 Social Base, +5 perícias SOC, -1 FIS Base, -1 perícia FIS',
    descricao: 'Enganar alguém dá +1 Consciência. Ao se disfarçar para enganar, trair ou fintar em combate, soma os bônus de SOC + FIS + INT no dano.'
  },
  {
    id: 'sub-piromaniaco',
    categoria: 'Subclasse',
    nome: 'Piromaníaco',
    bonus: '+5 Cozinha, +2 Qualidades grátis',
    descricao: 'Vício diário em contato com fogo. Cicatriz: escolhe uma parte do corpo para começar com -4 de vida. Conta como 2 defeitos (concede 2 qualidades). Criar explosivos/molotovs dá +1 Consciência. Reduz 10 + FIS Base de dano de fogo e explosão.'
  },
  {
    id: 'sub-dupla',
    categoria: 'Subclasse',
    nome: 'Dupla',
    bonus: '+3 pontos de Atributos e +4 pontos em perícias (de atributos distintos da dupla)',
    descricao: 'Cria laço com outro Jogador ou NPC: sempre que ganharem Moral ou Consciência, ambos ganham +2 pontos extras. Em combate, somam iniciativas e agem em turno compartilhado. Perder a dupla faz perder 3 de Moral.'
  },
  {
    id: 'sub-terapeuta',
    categoria: 'Subclasse',
    nome: 'Terapeuta',
    requisito: '6 de Inteligência Base e formação/trabalho relacionado',
    descricao: 'Teste de Psicologia recupera +1 Moral e +3 Consciência de um aliado (1x por sobrevivente). Descobre fobias/traumas/mentiras (rola 3d6 se tiver suspeita). Escolha: Psicólogo de Crise (converte 2 Consciência em 3 Moral para alguém em Pânico; +6 Psicologia, mas escolhe 3 perícias para ficarem em -20); ou Psicólogo Criminal (+1 FIS, +6 Armas de Fogo, 1 perícia em -20, dobro de dano em Psicopatas e criminosos).'
  },
  {
    id: 'sub-fabricante',
    categoria: 'Subclasse',
    nome: 'Fabricante',
    bonus: '+2 Ciências, +2 Reparos',
    requisito: '6 de Inteligência Base',
    descricao: 'Mesa de reparos abandonada dá +1 Consciência e permite invenções duráveis. Armas improvisadas feitas por você têm no mínimo 3 usos (exceto se tirar 5 nos dados). DTs fixas: Invenções (Bônus INT + 6), Melhoria (15 Ciências), Reparos (15 Reparos).'
  },
  {
    id: 'sub-musicista',
    categoria: 'Subclasse',
    nome: 'Musicista',
    bonus: '+5 Social Base, +2 Inteligência Base, +1 Moral, +6 pontos em perícias',
    descricao: 'Instrumento Favorito: tocar em cena dá +2 Moral para todos presentes, +1d6 no próximo teste de cada aliado e cura/imuniza contra Pânico pelo resto da sessão. Perder o instrumento faz perder 3 de Moral.'
  },
  {
    id: 'sub-parkureiro',
    categoria: 'Subclasse',
    nome: 'Parkureiro',
    bonus: '+2 Físico Base',
    descricao: '+5 temporário em testes de Físico durante fugas e lugares altos (após a cena, teste FIS DT 16 ou fica com FIS 1 até descansar). Ganha +1d6 extra para sair de Atordoado/Derrubado e +3 contra Cegueira.'
  },
  {
    id: 'sub-animal',
    categoria: 'Subclasse',
    nome: 'Melhor Amigo Animal',
    bonus: '+3 Social Base, +6 Domar Animal',
    descricao: 'Companheiro animal (Vida: 25 + FIS; modificador: metade de [SOC + Domar Animal]). Infectados ignoram ele primeiro. Imune a ataques furtivos/surpresa pelas costas e +3 em Percepção. Após matar 2 alvos (1x/combate), animal usa SOC total +15 de dano. Perder o animal: -5 Moral e perde metade do SOC Base.'
  },

  // DONS & FARDOS
  { id: 'df-adestrador', categoria: 'Dom & Fardo', nome: 'Adestrador (Social)', bonus: '+5 Social Base, -5 Físico Base', descricao: 'Sem desvantagem ao interagir com animais selvagens ou domesticados.' },
  { id: 'df-agil', categoria: 'Dom & Fardo', nome: 'Ágil (Físico)', bonus: '+2 Físico Base, +5 perícias FIS, -6 Intimidação', descricao: 'Leve e ágil, mas não impõe medo.' },
  { id: 'df-atleta', categoria: 'Dom & Fardo', nome: 'Atleta (Físico)', bonus: '+3 Físico Base, -3 Inteligência Base', descricao: 'Condicionamento físico superior em troca de estudo.' },
  { id: 'df-descontrolado', categoria: 'Dom & Fardo', nome: 'Descontrolado (Social)', bonus: '+3 Físico Base, Social Base zerado (0)', descricao: 'Todo teste derivado de Social exige rolar novamente para não surtar (DT 11).' },
  { id: 'df-esguio', categoria: 'Dom & Fardo', nome: 'Esguio (Inteligência)', bonus: '+3 Inteligência Base, -2 espaços de item', descricao: 'Físico franzino, mente afiada.' },
  { id: 'df-espacoso', categoria: 'Dom & Fardo', nome: 'Espaçoso (Físico)', bonus: '+2 espaços de item, +1 Físico Base, -4 Inteligência Base', descricao: 'Pode escolher 1 item de até 4 espaços para ocupar apenas 1 espaço.' },
  { id: 'df-exsoldado', categoria: 'Dom & Fardo', nome: 'Ex-Soldado (Físico)', bonus: '+4 em todas as perícias de Físico', descricao: 'Pesadelos constantes; teste de INT DT 12 para não surtar com sons altos, explosões ou lembranças de guerra.' },
  { id: 'df-genio', categoria: 'Dom & Fardo', nome: 'Gênio (Mental)', bonus: '+3 Inteligência Base, -3 Físico Base', descricao: 'Sempre rola com vantagem testes do atributo Inteligência.' },
  { id: 'df-honesto', categoria: 'Dom & Fardo', nome: 'Honesto (Social)', bonus: '+2 Social Base, +2 Moral', descricao: 'Se mentir ou omitir algo para alguém, perde -1 SOC Base e -1 Moral permanentemente.' },
  { id: 'df-humilde', categoria: 'Dom & Fardo', nome: 'Humilde (Social)', bonus: '+2 Consciência por boa ação', descricao: 'Ações egoístas sempre fazem perder -2 Consciência.' },
  { id: 'df-heranca', categoria: 'Dom & Fardo', nome: 'Herança ou Sorte', requisition: 'Ter 2 facções como inimigas', descricao: 'Possui bens valiosos no apocalipse (casa, rádio, mantimentos) e contatos de confiança.' },
  { id: 'df-horrendo', categoria: 'Dom & Fardo', nome: 'Horrendo (Social)', bonus: '-6 Social Base', descricao: 'Libera somar Bônus de Físico em testes de Intimidação.' },
  { id: 'df-insensivel', categoria: 'Dom & Fardo', nome: 'Insensível (Mental)', bonus: '-2 Social Base', descricao: 'Imune a perder Moral e Consciência (ainda pode ganhar), mas imune ao efeito Adrenalina.' },
  { id: 'df-jovem', categoria: 'Dom & Fardo', nome: 'Jovem (Físico - até 13 anos)', bonus: '+1 em um atributo à escolha, -3 pontos em perícias iniciais', descricao: 'Jovialidade física com custo da inexperiência.' },
  { id: 'df-kamikaze', categoria: 'Dom & Fardo', nome: 'Kamikaze', bonus: 'Age antes dos aliados; 1x/combate ignora um dano grave', descricao: 'Ação que te leve à morte é livre fora do turno. Com metade da vida, fica com 6 em perícias FIS. Com 1 de vida, +5 em todos atributos; se sobreviver, zera Moral e Consciência (na 2ª vez, ganha o fardo Vazio).' },
  { id: 'df-pacifista', categoria: 'Dom & Fardo', nome: 'Pacifista (Mental)', bonus: '-2 Físico Base', descricao: 'Escolha: Inteligente (+2 INT Base, +5 perícias INT) ou Emocional (+2 SOC Base, +5 Persuasão).' },
  { id: 'df-obsessao', categoria: 'Dom & Fardo', nome: 'Obsessão (Vingança)', bonus: 'Moral congelada em 5 (imune a dano moral); +6 FIS Base contra o alvo', descricao: 'Ao ver/ouvir o alvo da vingança, teste SOC DT 16 ou ataca qualquer um no caminho. Perde 1 Moral se não resolver no encontro.' },
  { id: 'df-psicopata', categoria: 'Dom & Fardo', nome: 'Psicopata (Mental)', bonus: '+1 Inteligência Base, +1 Social Base', descricao: 'Transtorno Antissocial (TPAS). Lógico e egoísta; pode ser detectado por Psicólogos.' },
  { id: 'df-sobrevivente', categoria: 'Dom & Fardo', nome: 'Sobrevivente (Físico)', bonus: 'Armadura natural igual ao Físico Base', descricao: 'Não recupera Moral nem Consciência em descansos ou confortos.' },
  { id: 'df-stalker', categoria: 'Dom & Fardo', nome: 'Stalker (Social)', bonus: '+6 Furtividade fora de combate, -3 Social Base', descricao: 'O bônus de furtividade some no instante em que tiver intenção de atacar.' },
  { id: 'df-vazio', categoria: 'Dom & Fardo', nome: 'Vazio', bonus: 'Imune a Pânico, Calmante, Adrenalina e Atordoado', descricao: 'Substitui suicídio ao zerar Moral. No início do combate rola 1d6: 1-2 (6 em perícias FIS), 3-4 (sem reações), 5-6 (+1 reação). Só dorme no chão.' },
  { id: 'df-velho', categoria: 'Dom & Fardo', nome: 'Velho (Físico - 70+ anos)', bonus: '-10 no limite de vida de cada parte do corpo', descricao: 'Corpo frágil, mas sábio em vivência.' },

  // QUALIDADES
  { id: 'qual-atleta', categoria: 'Qualidade', nome: 'Atleta Nato', bonus: '+1 FIS Base', descricao: '+2 em testes durante combate/fuga; +1d6 extra contra Fadiga.' },
  { id: 'qual-audicao', categoria: 'Qualidade', nome: 'Audição Melhorada', descricao: 'Passa automaticamente em testes de escutar (Percepção).' },
  { id: 'qual-boapinta', categoria: 'Qualidade', nome: 'Boa Pinta', bonus: '+1 SOC Base, +4 pontos em perícias SOC', descricao: 'Aparência agradável e carismática.' },
  { id: 'qual-boticario', categoria: 'Qualidade', nome: 'Boticário', descricao: 'Vantagem com ervas e +2 em testes de INT enquanto estiver em florestas.' },
  { id: 'qual-bommira', categoria: 'Qualidade', nome: 'Bom de Mira', bonus: '+1 Armas de Fogo (ou favorita)', descricao: 'Ignora efeitos negativos de falha crítica com armas de fogo.' },
  { id: 'qual-bomarco', categoria: 'Qualidade', nome: 'Bom de Arco', bonus: '+1 Arcos e Bestas', descricao: 'Ignora efeitos negativos de falha crítica ao atirar flechas.' },
  { id: 'qual-conforto', categoria: 'Qualidade', nome: 'Conforto ao Dia/Noite', requisito: '6 de Moral', descricao: 'Escolha dia ou noite: ganha +1 Consciência sempre que chegar nesse horário.' },
  { id: 'qual-cozinheiro', categoria: 'Qualidade', nome: 'Cozinheiro Nato', bonus: '+1 atributo à escolha, +3 Cozinha', descricao: 'Vantagem em Percepção para comidas/ingredientes e analisa status de alimentos.' },
  { id: 'qual-camuflado', categoria: 'Qualidade', nome: 'Camuflado', descricao: '+3 em Furtividade em cenas noturnas (pode ultrapassar o limite).' },
  { id: 'qual-corajoso', categoria: 'Qualidade', nome: 'Corajoso', bonus: '+1 em todas perícias de FIS', requisito: 'Sem traumas ou fobias', descricao: 'Imune a ficar traumatizado ou em Pânico (perde a qualidade se adquirir trauma/fobia).' },
  { id: 'qual-condicionamento', categoria: 'Qualidade', nome: 'Condicionamento Físico', bonus: '+1 FIS Base', descricao: 'Capacidade física aprimorada para corridas.' },
  { id: 'qual-desarme', categoria: 'Qualidade', nome: 'Desarme', requisito: 'Facção Militar', descricao: 'Em corpo a corpo com mão livre, teste oposto de Desarmado com vantagem (ação livre) remove a arma do inimigo, mira nele e dá vantagem em Intimidação.' },
  { id: 'qual-determinacao', categoria: 'Qualidade', nome: 'Determinação', bonus: '+1 em atributo à escolha', descricao: 'Pode ser repetido até o limite da sua Moral.' },
  { id: 'qual-discreto', categoria: 'Qualidade', nome: 'Discreto', bonus: '+2 Furtividade', descricao: 'Especialista em passar despercebido.' },
  { id: 'qual-duromatar', categoria: 'Qualidade', nome: 'Duro de Matar', descricao: 'Dano que zeraria uma parte do corpo deixa com 1 de vida (qualidade some após ativar).' },
  { id: 'qual-esgrimista', categoria: 'Qualidade', nome: 'Esgrimista', bonus: '+1 Armas Brancas', descricao: 'Ganha +1 Consciência sempre que matar alguém com arma branca grande.' },
  { id: 'qual-estudado', categoria: 'Qualidade', nome: 'Estudado', bonus: '+1 INT Base', descricao: 'Sempre que ganha pontos de perícia, ganha +2 de Consciência.' },
  { id: 'qual-heroico', categoria: 'Qualidade', nome: 'Heroico', descricao: 'Em combate, ganha +7 em todos os atributos Base temporariamente até o fim da situação (adrenalina conta).' },
  { id: 'qual-olhosgato', categoria: 'Qualidade', nome: 'Olhos de Gato', requisito: 'Não ter outra qualidade de olhos', descricao: '+10 Percepção à noite e enxerga no escuro sem desvantagem.' },
  { id: 'qual-orgaosferro', categoria: 'Qualidade', nome: 'Órgãos de Ferro', bonus: '+1 FIS Base', descricao: 'Imune a passar mal por comida estragada; vantagem contra venenos e gases tóxicos.' },
  { id: 'qual-linguarudo', categoria: 'Qualidade', nome: 'Linguarudo', bonus: '+1 SOC Base', requisito: 'Social Base 4+', descricao: 'Vantagem em Persuasão; falar bastante garante +4 Consciência por cena.' },
  { id: 'qual-otimista', categoria: 'Qualidade', nome: 'Otimista', descricao: 'Vantagem em testes de Moral (rola duas vezes).' },
  { id: 'qual-olhosaguia', categoria: 'Qualidade', nome: 'Olhos de Águia', bonus: '+1 Armas de Fogo/Arcos/Favorita, +2 Percepção', requisito: 'Não ter outra qualidade de olhos', descricao: 'Enxerga perigos à distância antes dos outros.' },
  { id: 'qual-olhosfalcao', categoria: 'Qualidade', nome: 'Olhos de Falcão', requisito: 'Não ter outra qualidade de olhos', descricao: 'Imunidade a ataques surpresa feitos por humanos.' },
  { id: 'qual-lutador', categoria: 'Qualidade', nome: 'Lutador', bonus: '+1 FIS Base, +4 Desarmado', requisito: 'Físico Base 4+', descricao: 'Experiência em briga corporal.' },
  { id: 'qual-sangueespesso', categoria: 'Qualidade', nome: 'Sangue Espesso', descricao: 'Ignora o próximo efeito de Ferimento Profundo; DT para te tratar reduz em -5.' },
  { id: 'qual-sortudo', categoria: 'Qualidade', nome: 'Sortudo', descricao: 'Role 1d2 no dia; se acertar o lado, ignora falhas críticas no dia (some após 3 usos).' },
  { id: 'qual-item', categoria: 'Qualidade', nome: 'Item Encorajador', bonus: '+1 Moral, +1 FIS ou SOC Base', descricao: 'Acessório que dá coragem e reduz em 1 o limite de Consciência para ganhar Moral (perde o bônus se perder o item).' },
  { id: 'qual-intimidador', categoria: 'Qualidade', nome: 'Intimidador', bonus: '+1 Intimidação', descricao: 'Vantagem em todos os testes de Intimidação.' },
  { id: 'qual-vidasocial', categoria: 'Qualidade', nome: 'Vida Social', bonus: '+2 SOC Base, +6 pontos em perícias SOC', descricao: 'Histórico de ótimas relações sociais.' },
  { id: 'qual-zeloso', categoria: 'Qualidade', nome: 'Zeloso', descricao: 'Ao defender/ajudar sua causa, crença ou pessoa protegida, ganha +3 Consciência e vantagem em testes de Social.' },

  // DEFEITOS
  { id: 'def-alergico', categoria: 'Defeito', nome: 'Alérgico', descricao: 'Em contato com o alérgeno, falha automaticamente em testes de Físico. Pode ser repetido.' },
  { id: 'def-agressivo', categoria: 'Defeito', nome: 'Agressivo', bonus: '-6 Social Base', descricao: 'Recusa resolver problemas no diálogo.' },
  { id: 'def-azarado', categoria: 'Defeito', nome: 'Azarado', descricao: 'Não ganha bônus de críticos e falhas críticas causam prejuízos piores.' },
  { id: 'def-barulhento', categoria: 'Defeito', nome: 'Barulhento', descricao: 'Furtividade travada em 0 (não pode evoluir na criação).' },
  { id: 'def-burro', categoria: 'Defeito', nome: 'Burro', bonus: '-10 em uma perícia à escolha', descricao: 'Inaptidão severa em uma área específica. Pode ser repetido.' },
  { id: 'def-despreparado', categoria: 'Defeito', nome: 'Despreparado', bonus: '-2 Físico Base', descricao: 'Sem treino prévio de sobrevivência.' },
  { id: 'def-claustrofobico', categoria: 'Defeito', nome: 'Claustrofóbico', descricao: 'Desvantagem em todos os testes em lugares apertados.' },
  { id: 'def-deficiencia', categoria: 'Defeito', nome: 'Deficiência Sensorial (Cego/Mudo/Surdo)', bonus: '-1 Social ou Físico Base', descricao: 'Escolha uma ou mais condições sensoriais.' },
  { id: 'def-deffisica', categoria: 'Defeito', nome: 'Deficiência Física', descricao: 'Uma parte do corpo começa com -5 de vida e não pode ser curada.' },
  { id: 'def-dedonervoso', categoria: 'Defeito', nome: 'Dedo Nervoso', descricao: 'Age fora do turno atacando alvos aleatórios um número de vezes igual à Moral que lhe falta.' },
  { id: 'def-covarde', categoria: 'Defeito', nome: 'Covarde', descricao: 'Perde 3 Consciência ao entrar em combate e perde +1 ponto extra sempre que perder Moral ou Consciência.' },
  { id: 'def-deficit', categoria: 'Defeito', nome: 'Déficit de Inteligência', bonus: '-3 Inteligência Base', descricao: 'Dificuldade de concentração e aprendizado.' },
  { id: 'def-enclausurado', categoria: 'Defeito', nome: 'Enclausurado', descricao: 'Desvantagem em lugares altos e espaçosos (proibido para Parkureiro).' },
  { id: 'def-estomagofraco', categoria: 'Defeito', nome: 'Estômago Fraco', descricao: 'Perde 5 Consciência se comer algo sem teste bom de Cozinha.' },
  { id: 'def-estomagosensivel', categoria: 'Defeito', nome: 'Estômago Sensível', descricao: '-5 em testes de Físico perto de infectados até vomitar (recupera em 1d2 rodadas).' },
  { id: 'def-feio', categoria: 'Defeito', nome: 'Feio', bonus: '-2 Social Base, -4 Liderança e Persuasão', descricao: 'Desvantagem em testes sociais.' },
  { id: 'def-hematofobia', categoria: 'Defeito', nome: 'Hematofobia', descricao: 'Ao ver ou pensar em sangue, entra automaticamente em Pânico até o fim da cena (curável por Terapeuta).' },
  { id: 'def-insociavel', categoria: 'Defeito', nome: 'Insociável', bonus: '-2 Social Base', descricao: 'Não recebe benefícios de Líder nem de Terapeuta.' },
  { id: 'def-insone', categoria: 'Defeito', nome: 'Insone', descricao: 'Teste FIS DT 16 para dormir; cada dia sem dormir acumula -1 em todos os testes.' },
  { id: 'def-intolerante', categoria: 'Defeito', nome: 'Intolerante', descricao: 'Hostilidade e -5 em Social com uma facção específica.' },
  { id: 'def-fobia', categoria: 'Defeito', nome: 'Fobia', descricao: 'Ao encarar a fobia, teste INT DT 20 (passa = supera; falha = perde -1 SOC permanente).' },
  { id: 'def-fragil', categoria: 'Defeito', nome: 'Frágil', descricao: 'Recebe +1 de dano adicional de qualquer fonte (proteções não anulam).' },
  { id: 'def-melancolico', categoria: 'Defeito', nome: 'Melancólico', descricao: 'Sempre que ganhar mais de 1 ponto de Consciência, ganha apenas +1.' },
  { id: 'def-mentelenta', categoria: 'Defeito', nome: 'Mente Lenta', descricao: 'Sempre que ganhar mais de 1 ponto de perícia na campanha, ganha apenas +1.' },
  { id: 'def-mentiroso', categoria: 'Defeito', nome: 'Mentiroso', bonus: '-3 Social Base', descricao: 'Compulsão por contar mentiras.' },
  { id: 'def-miope', categoria: 'Defeito', nome: 'Míope', bonus: '-2 Percepção', descricao: 'Desvantagem em Percepção (anulado se usar óculos do grau certo).' },
  { id: 'def-sedentario', categoria: 'Defeito', nome: 'Sedentário', bonus: '-2 Físico Base', descricao: 'Pouca disposição física.' },
  { id: 'def-piromaniaco', categoria: 'Defeito', nome: 'Piromaníaco (Defeito)', descricao: 'Se não atear fogo no dia, acumula -1 em todas as perícias por dia.' },
  { id: 'def-passado', categoria: 'Defeito', nome: 'Passado Sombrio', descricao: 'Ações egoístas do passado voltam para cobrar na história.' },
  { id: 'def-pessimamira', categoria: 'Defeito', nome: 'Péssima Mira', descricao: 'Não recebe vantagem ao mirar com o tipo de arma escolhido.' },
  { id: 'def-pessimavisao', categoria: 'Defeito', nome: 'Péssima Visão no Escuro', descricao: 'No escuro sem luz, sofre -3 em FIS ou -3 em INT.' },
  { id: 'def-pessimomotorista', categoria: 'Defeito', nome: 'Péssimo Motorista', bonus: '-20 Pilotar', descricao: 'Não sabe dirigir.' },
  { id: 'def-trauma', categoria: 'Defeito', nome: 'Trauma', descricao: 'Exposto ao trauma ou falar dele reduz -1 Moral máxima e atual permanentemente (em combate: -3 em testes na cena).' },
  { id: 'def-viciado', categoria: 'Defeito', nome: 'Viciado', descricao: 'Precisa saciar o vício 1x por sessão ou entra em Pânico mesmo se imune.' },

  // FACÇÕES
  { id: 'fac-abutres', categoria: 'Facção', nome: 'Abutres', bonus: '+1 Pilotar, +4 FIS e SOC Base, +1 Qualidade grátis', descricao: 'Saqueadores motorizados rivais dos Predadores. Itens iniciais: 1 veículo terrestre à escolha e Origem Piloto grátis (pode pegar outra origem).' },
  { id: 'fac-arca', categoria: 'Facção', nome: 'A Arca (The Caring Ark)', bonus: '+6 Domar Animal, +7 pontos de atributos, +1 Qualidade grátis', descricao: 'ONG dedicada a proteger animais. Itens: 1 arma branca ou de fogo e Subclasse Melhor Amigo Animal grátis (pode pegar outra subclasse).' },
  { id: 'fac-fronteira', categoria: 'Facção', nome: 'Fronteira (Canadá)', bonus: '+6 FIS Base, +3 SOC Base, +3 Qualidades grátis', requisito: 'Tatuagem da facção e seguir ordens', descricao: 'Grupo autoritário que caça cientistas da Scala. Permite ter 2 Origens. Itens: 1 arma de fogo, 1 arma branca e Colete (RD 10).' },
  { id: 'fac-scala', categoria: 'Facção', nome: 'Scala (D.P.S.)', bonus: '+12 Inteligência Base, -9 FIS ou SOC Base', descricao: 'Empresa bioquímica buscando a cura (caçada pela Fronteira). Permite ter Origem Dedicado (Pesquisador) + 1 outra origem.' },
  { id: 'fac-indigenas', categoria: 'Facção', nome: 'Indígenas (Choctaw / Tupi)', bonus: '+6 Arcos e Bestas, -6 Armas de Fogo, +3 pontos de atributos, +1 Qualidade', descricao: 'Tribos nativas (Choctaw na América do Norte, Tupi no Brasil). Ganha Qualidades Bom de Arco e Boticário + Melhor Amigo Animal ou Armeiro (Arco) grátis. Item: Arco e Flecha.' },
  { id: 'fac-fulgores', categoria: 'Facção', nome: 'Fulgores', bonus: '+6 INT Base, +5 FIS Base, +5 SOC Base, +7 pontos em perícias, +1 Qualidade', descricao: 'Sobreviventes subterrâneos noturnos que se comunicam por códigos de lanterna. Itens: Lanterna durável e 10 pilhas.' },
  { id: 'fac-carmesim', categoria: 'Facção', nome: 'Carmesim', bonus: '+5 Medicina, +3 Armas de Fogo, +3 INT Base, +2 Percepção', descricao: 'Rede de médicos e civis que mantêm refúgios. Habilidade "Eu Conheço um Lugar": conhece 1 refúgio seguro na região.' },
  { id: 'fac-rodina', categoria: 'Facção', nome: 'Os Russos (Rodina)', bonus: '+5 pontos de Atributos Base, +6 pontos em perícias', descricao: 'Irmandade de mercenários russos que atravessam do Alasca aos EUA. Comunicação tática em russo.' },
  { id: 'fac-predadores', categoria: 'Facção', nome: 'Predadores', bonus: 'Permite ter 2 Subclasses; resistência ao frio', descricao: 'Gangue de motoqueiros rivais dos Abutres. Itens: arma de fogo pequena, mochila e jaqueta de lobo.' },
  { id: 'fac-militares', categoria: 'Facção', nome: 'Militares / Aeronáutica', bonus: 'Militares: +6 em todas perícias FIS | Aeronáutica: +6 Pilotar + Veículo Aéreo', descricao: 'Ambos ganham +2 Qualidades grátis, Qualidade Desarme grátis, 1 arma de fogo, 1 arma branca e Colete (RD 10). Odiados pelos civis.' },

  // EFEITOS
  { id: 'ef-adrenalina', categoria: 'Efeito', nome: 'Adrenalina', requisito: 'Mínimo 3 de Moral', descricao: 'Em estresse extremo/quase morte, garante +3 em testes de Físico.' },
  { id: 'ef-atordoado', categoria: 'Efeito', nome: 'Atordoado', descricao: 'Tonto/derrubado/cego: fica sem agir por 1 a 2 rodadas (teste de FIS para resistir).' },
  { id: 'ef-fadiga', categoria: 'Efeito', nome: 'Fadiga', descricao: 'Dura 1d3 turnos (ou até descanso). Rola com desvantagem todo teste de FIS. Evitado com teste de FIS DT 12.' },
  { id: 'ef-quebrado', categoria: 'Efeito', nome: 'Quebrado', descricao: 'Ferida que não cura com tratamento nem recebe vida temporária por 1d4 dias (ou 1d6).' },
  { id: 'ef-panico', categoria: 'Efeito', nome: 'Pânico / Surto', descricao: 'Zera todos os atributos para 0. Evitado com teste de INT DT 13.' },
  { id: 'ef-remedios', categoria: 'Efeito', nome: 'Remédios (Analgésico / Antidepressivo / Calmante)', descricao: 'Analgésico: reduz dores leves e -1 dano na sessão. Antidepressivo: +1 Moral/sessão se zerado (uso contínuo). Calmante: desliga Adrenalina/Pânico, congela Moral e dá +5 Consciência.' },

  // ARTESANATO
  { id: 'art-regras', categoria: 'Artesanato', nome: 'Regras de Criação & Armas Improvisadas', descricao: 'Fórmula: [Base] + [Adendo] + [Dom] + [Fardo]. Role 2d6 + Bônus INT + Perícia (Reparos para Metal/Madeira/Tecido/Ferramentas; Ciências ou Cozinha para Químicos): 21+ (1d4+1 usos), 9-20 (funciona com fardo), 6-8 (1 uso imediato), 5- (falha e perde material).' },
  { id: 'art-receitas', categoria: 'Artesanato', nome: 'Receitas Básicas da Tabela', descricao: 'Faca de Metal Tosco (1 Metal + 2 Tecidos = 1d6+1 cortante, 1 uso) | Coquetel Molotov (2 Químicos + 1 Tecido = 6d4 + 4 fogo/rodada) | Silenciador (1 Tecido + 1 Metal = silencia arma pequena por 1 uso, evita marcador de infestação) | Bomba de Fumaça (2 Químicos = cegueira por 1 rodada).' },

  // BESTIÁRIO & MESTRE
  { id: 'best-infectado', categoria: 'Bestiário', nome: 'Infectado Comum (Corredor)', bonus: 'FIS 20 (+8) | INT 15 (+7) | SOC 0', descricao: 'Cabeça 25 | Torso 11 | Braços/Pernas 8. Correm rápido, inteligentes, olhos brancos. Mordida: 1d4 + INFECÇÃO NA HORA (6 de Moral = ~6h até transformar).' },
  { id: 'best-grande', categoria: 'Bestiário', nome: 'Infectado Grande (Big One)', bonus: 'FIS 30 (+15) | INT 0 (-1) | SOC 0', descricao: 'Cabeça 100 | Torso 275 | Braços/Pernas 90. Mordida: 6d10 + Infecção. Agarrar/Arrancar membro (teste oposto FIS). Porrada: 7d10+15 (2x/rodada).' },
  { id: 'best-infestacao', categoria: 'Bestiário', nome: 'Marcador de Infestação (Relógio da Horda)', descricao: 'Inicia em -1; ao chegar em 6, uma horda ataca imediatamente. Aumenta: Ferimento grave sangrando (+1), Falha crítica (+1), Tiro sem silenciador (+1), Explosão (+2). Diminui: Tempestade (-2), Ganhar Moral (-1). Após a horda, reseta para o valor negativo equivalente.' },
  { id: 'best-pdms', categoria: 'Bestiário', nome: 'PdMs Genéricos (Exemplos)', descricao: 'Pessoa Comum: FIS/INT/SOC 3 (+2), Vida 25/11/8. Imparável Genérico: FIS 15 (+7), INT/SOC 11 (+6), Vida 50/35/25, RD 15 (25 em Adrenalina). Armeiro Genérico: FIS 11 (+6), INT 15 (+6), Vida 40/35/25, aplica Quebrado por 1d6 dias.' }
];
