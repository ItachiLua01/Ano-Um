import React, { useState, useEffect } from 'react';
import {
  Skull,
  Heart,
  Dices,
  Backpack,
  BookOpen,
  Shield,
  Flame,
  Plus,
  Minus,
  RotateCcw,
  Download,
  Upload,
  Search,
  AlertTriangle,
  Sparkles,
  Swords,
  User,
  Brain,
  MessageSquare,
  Dumbbell,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import {
  PERICIAS_POR_ATRIBUTO,
  calcularBonusAtributo,
  getResumoAtributo,
  getAcoesPorFisico,
  TABELA_CA,
  ARMAS_BASE,
  COMPENDIO,
  CompendiumEntry
} from './data/sistema';

interface MembroSaude {
  atual: number;
  max: number;
  estado: 'Normal' | 'Leve' | 'Grave' | 'Profundo' | 'Quebrado' | 'Perdido';
}

interface ItemInventario {
  id: string;
  nome: string;
  espacos: number;
  qtd: number;
  notas: string;
}

interface AtaqueFicha {
  id: string;
  nome: string;
  atributo: 'fisico' | 'inteligencia';
  periciaId: string;
  dano: string;
  critico: string;
  tipo: string;
}

interface FichaPersonagem {
  nome: string;
  jogador: string;
  origens: string;
  subclasses: string;
  faccao: string;
  aparencia: string;
  alinhamento: string;
  profissao: string;
  atributos: {
    social: number;
    inteligencia: number;
    fisico: number;
  };
  pericias: Record<string, number>;
  armaFavoritaNome: string;
  armaFavoritaValor: number;
  moral: number;
  moralMax: number;
  consciencia: number;
  cicatrizes: number;
  fadiga: boolean;
  panico: boolean;
  diasSemComer: number;
  diasSemBeber: number;
  saude: {
    cabeca: MembroSaude;
    torso: MembroSaude;
    bracoEsq: MembroSaude;
    bracoDir: MembroSaude;
    pernaEsq: MembroSaude;
    pernaDir: MembroSaude;
  };
  bonusEspacosExtra: number;
  inventario: ItemInventario[];
  ataques: AtaqueFicha[];
  donsFardos: string;
  qualidades: string;
  defeitos: string;
  habilidadesNotas: string;
}

interface ResultadoRolagem {
  titulo: string;
  d1: number;
  d2: number;
  dadoExtra?: number;
  modo: 'normal' | 'vantagem' | 'desvantagem' | 'forcar';
  somaDados: number;
  bonusAtributo: number;
  bonusPericia: number;
  total: number;
  emCombate: boolean;
  critico: 'sucesso' | 'falha' | null;
  regra5Bloqueou: boolean;
  timestamp: string;
}

const FICHA_INICIAL: FichaPersonagem = {
  nome: '',
  jogador: '',
  origens: '',
  subclasses: '',
  faccao: '',
  aparencia: '',
  alinhamento: '',
  profissao: '',
  atributos: {
    social: 1,
    inteligencia: 1,
    fisico: 1
  },
  pericias: {},
  armaFavoritaNome: 'Arma Favorita',
  armaFavoritaValor: 0,
  moral: 3,
  moralMax: 6,
  consciencia: 0,
  cicatrizes: 0,
  fadiga: false,
  panico: false,
  diasSemComer: 0,
  diasSemBeber: 0,
  saude: {
    cabeca: { atual: 26, max: 26, estado: 'Normal' },
    torso: { atual: 12, max: 12, estado: 'Normal' },
    bracoEsq: { atual: 9, max: 9, estado: 'Normal' },
    bracoDir: { atual: 9, max: 9, estado: 'Normal' },
    pernaEsq: { atual: 9, max: 9, estado: 'Normal' },
    pernaDir: { atual: 9, max: 9, estado: 'Normal' },
  },
  bonusEspacosExtra: 0,
  inventario: [
    { id: '1', nome: 'Faca de Combate', espacos: 1, qtd: 1, notas: '2d6 + FIS + Perícia' },
    { id: '2', nome: 'Kit Médico Básico', espacos: 1, qtd: 1, notas: 'Cura 5d6 (Req: Med 3)' }
  ],
  ataques: [
    { id: 'a1', nome: 'Soco / Desarmado', atributo: 'fisico', periciaId: 'desarmado', dano: '2d6 + ½ FIS', critico: 'FIS Total', tipo: 'Impacto' },
    { id: 'a2', nome: 'Faca de Combate', atributo: 'fisico', periciaId: 'armas_brancas', dano: '2d6 + FIS + Perícia', critico: '20', tipo: 'Cortante/Perfurante' }
  ],
  donsFardos: '',
  qualidades: '',
  defeitos: '',
  habilidadesNotas: ''
};

const STORAGE_KEY = 'ano_um_apocalipse_ficha_v092';

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState<'ficha' | 'pericias' | 'combate' | 'livro'>('ficha');
  const [ficha, setFicha] = useState<FichaPersonagem>(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) return { ...FICHA_INICIAL, ...JSON.parse(salvo) };
    } catch (e) {
      console.error(e);
    }
    return FICHA_INICIAL;
  });

  const [emCombate, setEmCombate] = useState(false);
  const [modoRolagem, setModoRolagem] = useState<'normal' | 'vantagem' | 'desvantagem'>('normal');
  const [ultimaRolagem, setUltimaRolagem] = useState<ResultadoRolagem | null>(null);

  // Filtros do Livro
  const [buscaLivro, setBuscaLivro] = useState('');
  const [categoriaLivro, setCategoriaLivro] = useState<string>('Todas');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ficha));
    } catch (e) {
      console.error(e);
    }
  }, [ficha]);

  // Cálculos derivados
  const socEff = ficha.panico ? 0 : ficha.atributos.social;
  const intEff = ficha.panico ? 0 : ficha.atributos.inteligencia;
  const fisEff = ficha.panico ? 0 : ficha.atributos.fisico;

  const bonusSoc = calcularBonusAtributo(socEff);
  const bonusInt = calcularBonusAtributo(intEff);
  const bonusFis = calcularBonusAtributo(fisEff);

  const maxAttr = Math.max(socEff, intEff, fisEff);
  const primarios: string[] = [];
  if (maxAttr > 0) {
    if (socEff === maxAttr) primarios.push('SOC');
    if (intEff === maxAttr) primarios.push('INT');
    if (fisEff === maxAttr) primarios.push('FIS');
  }

  const espacosBase = ficha.atributos.fisico >= 10 ? 7 : 4;
  const espacosTotais = espacosBase + ficha.bonusEspacosExtra;
  const espacosUsados = ficha.inventario.reduce((acc, item) => acc + item.espacos * item.qtd, 0);

  // Recalcular máximos de vida baseados no Físico
  const recalcularVidaMax = () => {
    const fis = ficha.atributos.fisico;
    setFicha(prev => ({
      ...prev,
      saude: {
        cabeca: { ...prev.saude.cabeca, max: 25 + fis, atual: 25 + fis, estado: 'Normal' },
        torso: { ...prev.saude.torso, max: 11 + fis, atual: 11 + fis, estado: 'Normal' },
        bracoEsq: { ...prev.saude.bracoEsq, max: 8 + fis, atual: 8 + fis, estado: 'Normal' },
        bracoDir: { ...prev.saude.bracoDir, max: 8 + fis, atual: 8 + fis, estado: 'Normal' },
        pernaEsq: { ...prev.saude.pernaEsq, max: 8 + fis, atual: 8 + fis, estado: 'Normal' },
        pernaDir: { ...prev.saude.pernaDir, max: 8 + fis, atual: 8 + fis, estado: 'Normal' },
      }
    }));
  };

  const rolarTeste = (
    titulo: string,
    bonusAtributo: number,
    bonusPericia: number,
    forcar = false
  ) => {
    const r1 = Math.floor(Math.random() * 6) + 1;
    const r2 = Math.floor(Math.random() * 6) + 1;
    let d1 = r1;
    let d2 = r2;
    let dadoExtra: number | undefined;
    const modoAtual = forcar ? 'forcar' : modoRolagem;

    if (!forcar && modoRolagem === 'vantagem') {
      dadoExtra = Math.floor(Math.random() * 6) + 1;
      if (d1 <= d2) {
        d1 = Math.max(d1, dadoExtra);
      } else {
        d2 = Math.max(d2, dadoExtra);
      }
    } else if (!forcar && modoRolagem === 'desvantagem') {
      dadoExtra = Math.floor(Math.random() * 6) + 1;
      if (d1 >= d2) {
        d1 = Math.min(d1, dadoExtra);
      } else {
        d2 = Math.min(d2, dadoExtra);
      }
    }

    const somaDados = d1 + d2;
    const isCriticoSucesso = d1 === 6 && d2 === 6;
    const isCriticoFalha = d1 === 1 && d2 === 1;

    // Regra do 5: fora de combate, bônus só contam se dados >= 5 (e não for falha crítica).
    // Ao forçar teste, precisa tirar 11+ nos dados para somar bônus.
    let regra5Bloqueou = false;
    let total = somaDados;

    if (isCriticoFalha) {
      total = somaDados;
    } else if (forcar) {
      if (somaDados >= 11) {
        total = somaDados + bonusAtributo + bonusPericia;
      } else {
        regra5Bloqueou = true;
      }
    } else if (!emCombate && somaDados < 5) {
      regra5Bloqueou = true;
      total = somaDados;
    } else {
      total = somaDados + bonusAtributo + bonusPericia;
    }

    setUltimaRolagem({
      titulo,
      d1: r1,
      d2: r2,
      dadoExtra,
      modo: modoAtual,
      somaDados,
      bonusAtributo,
      bonusPericia,
      total,
      emCombate,
      critico: isCriticoSucesso ? 'sucesso' : isCriticoFalha ? 'falha' : null,
      regra5Bloqueou,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    });
  };

  const rolarTesteMoral = () => {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const passou = ficha.moral >= 6 ? true : ficha.moral <= 1 ? false : d1 < ficha.moral;
    setUltimaRolagem({
      titulo: `Teste de Moral (Atual: ${ficha.moral}) → ${passou ? 'RESISTIU!' : 'FALHOU!'}`,
      d1,
      d2: 0,
      modo: 'normal',
      somaDados: d1,
      bonusAtributo: 0,
      bonusPericia: 0,
      total: d1,
      emCombate: false,
      critico: passou ? 'sucesso' : 'falha',
      regra5Bloqueou: false,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    });
  };

  const exportarFicha = () => {
    const blob = new Blob([JSON.stringify(ficha, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ficha_AnoUm_${ficha.nome || 'Sobrevivente'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importarFicha = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        setFicha({ ...FICHA_INICIAL, ...parsed });
        alert('Ficha importada com sucesso!');
      } catch {
        alert('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  const categoriasUnicas = ['Todas', 'Regra', 'Origem', 'Subclasse', 'Dom & Fardo', 'Qualidade', 'Defeito', 'Facção', 'Efeito', 'Artesanato', 'Bestiário'];

  const entradasFiltradas = COMPENDIO.filter(item => {
    const matchCat = categoriaLivro === 'Todas' || item.categoria === categoriaLivro;
    const termo = buscaLivro.toLowerCase();
    const matchTexto =
      item.nome.toLowerCase().includes(termo) ||
      item.descricao.toLowerCase().includes(termo) ||
      (item.bonus && item.bonus.toLowerCase().includes(termo));
    return matchCat && matchTexto;
  });

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 pb-24 flex flex-col">
      {/* HEADER */}
      <header className="bg-stone-900 border-b border-stone-800 px-4 py-3 sticky top-0 z-30 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-red-900/40 border border-red-700/60 p-2 rounded-lg">
              <Skull className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h1 className="font-black tracking-wider text-sm uppercase text-stone-100 leading-none">
                Ano Um: <span className="text-red-500">Apocalipse</span>
              </h1>
              <p className="text-[11px] text-stone-400 mt-0.5">
                {ficha.nome ? ficha.nome : 'Sobrevivente sem nome'} • v0.9.2
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={exportarFicha}
              title="Exportar Ficha JSON"
              className="p-2 bg-stone-800 hover:bg-stone-700 rounded-lg text-stone-300 border border-stone-700"
            >
              <Download className="w-4 h-4" />
            </button>
            <label
              title="Importar Ficha JSON"
              className="p-2 bg-stone-800 hover:bg-stone-700 rounded-lg text-stone-300 border border-stone-700 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <input type="file" accept=".json" onChange={importarFicha} className="hidden" />
            </label>
          </div>
        </div>
      </header>

      {/* POPUP DE RESULTADO DE DADOS FIXO NO TOPO QUANDO ROLA */}
      {ultimaRolagem && (
        <div className="bg-stone-900/95 border-b-2 border-red-700 px-4 py-3 sticky top-[57px] z-20 shadow-2xl backdrop-blur">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-400 truncate">
                  {ultimaRolagem.titulo}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-400">
                  {ultimaRolagem.emCombate ? 'Combate' : 'Fora Combate'}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                <span
                  className={`text-2xl font-black ${
                    ultimaRolagem.critico === 'sucesso'
                      ? 'text-emerald-400'
                      : ultimaRolagem.critico === 'falha'
                      ? 'text-red-500'
                      : 'text-white'
                  }`}
                >
                  {ultimaRolagem.total}
                </span>

                {ultimaRolagem.d2 > 0 && (
                  <span className="text-xs text-stone-400">
                    Dados: [{ultimaRolagem.d1}, {ultimaRolagem.d2}]
                    {ultimaRolagem.dadoExtra !== undefined && ` (extra: ${ultimaRolagem.dadoExtra})`}
                    {ultimaRolagem.regra5Bloqueou ? (
                      <span className="text-amber-400 font-semibold ml-1">
                        • Bônus bloqueado (dados &lt; {ultimaRolagem.modo === 'forcar' ? '11' : '5'})
                      </span>
                    ) : (
                      <span>
                        {' '}
                        + {ultimaRolagem.bonusAtributo} (Attr) + {ultimaRolagem.bonusPericia} (Per)
                      </span>
                    )}
                  </span>
                )}
              </div>

              {ultimaRolagem.critico === 'sucesso' && (
                <p className="text-[11px] text-emerald-400 font-semibold">
                  SUCESSO CRÍTICO! (+1 Moral / Dano Dobrado)
                </p>
              )}
              {ultimaRolagem.critico === 'falha' && ultimaRolagem.d2 > 0 && (
                <p className="text-[11px] text-red-400 font-semibold">
                  FALHA CRÍTICA! (-1 Moral / +1 Infestação)
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {ultimaRolagem.d2 > 0 && ultimaRolagem.critico !== 'falha' && ultimaRolagem.modo !== 'forcar' && (
                <button
                  onClick={() =>
                    rolarTeste(
                      `FORÇAR: ${ultimaRolagem.titulo}`,
                      ultimaRolagem.bonusAtributo,
                      ultimaRolagem.bonusPericia,
                      true
                    )
                  }
                  className="px-2.5 py-1.5 bg-amber-900/50 hover:bg-amber-800 border border-amber-600/60 rounded text-xs font-bold text-amber-200"
                >
                  Forçar (11+)
                </button>
              )}
              <button
                onClick={() => setUltimaRolagem(null)}
                className="px-2 py-1.5 bg-stone-800 hover:bg-stone-700 rounded text-xs text-stone-400"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pt-4 space-y-5">
        {/* ================= ABA 1: FICHA & SAÚDE ================= */}
        {abaAtiva === 'ficha' && (
          <>
            {/* IDENTIDADE */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-red-500" /> Identidade do Sobrevivente
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Nome do Personagem"
                  value={ficha.nome}
                  onChange={e => setFicha({ ...ficha, nome: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
                <input
                  type="text"
                  placeholder="Jogador"
                  value={ficha.jogador}
                  onChange={e => setFicha({ ...ficha, jogador: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
                <input
                  type="text"
                  placeholder="Origem(ns)"
                  value={ficha.origens}
                  onChange={e => setFicha({ ...ficha, origens: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
                <input
                  type="text"
                  placeholder="Subclasse(s)"
                  value={ficha.subclasses}
                  onChange={e => setFicha({ ...ficha, subclasses: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
                <input
                  type="text"
                  placeholder="Facção"
                  value={ficha.faccao}
                  onChange={e => setFicha({ ...ficha, faccao: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
                <input
                  type="text"
                  placeholder="Alinhamento"
                  value={ficha.alinhamento}
                  onChange={e => setFicha({ ...ficha, alinhamento: e.target.value })}
                  className="bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
              </div>
              <input
                type="text"
                placeholder="Aparência / Traços marcantes"
                value={ficha.aparencia}
                onChange={e => setFicha({ ...ficha, aparencia: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-600"
              />
            </section>

            {/* ATRIBUTOS BASE */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400">
                  Atributos Base (1 a 20)
                </h2>
                <span className="text-[11px] bg-red-950/70 text-red-300 border border-red-800/50 px-2 py-0.5 rounded font-semibold">
                  Primário: {primarios.length > 0 ? primarios.join(' / ') : 'Nenhum'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'social' as const, label: 'Social', bonus: bonusSoc, eff: socEff, icon: MessageSquare, color: 'text-amber-400' },
                  { key: 'inteligencia' as const, label: 'Inteligência', bonus: bonusInt, eff: intEff, icon: Brain, color: 'text-sky-400' },
                  { key: 'fisico' as const, label: 'Físico', bonus: bonusFis, eff: fisEff, icon: Dumbbell, color: 'text-emerald-400' }
                ].map(attr => {
                  const Icon = attr.icon;
                  const isPrimario = primarios.includes(attr.label.slice(0, 3).toUpperCase());
                  return (
                    <div
                      key={attr.key}
                      className={`bg-stone-950 border rounded-xl p-3 flex flex-col items-center text-center ${
                        isPrimario ? 'border-red-600/70 shadow-sm shadow-red-950' : 'border-stone-800'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-bold uppercase text-stone-300">
                        <Icon className={`w-3.5 h-3.5 ${attr.color}`} />
                        {attr.label}
                      </div>

                      <div className="my-2 flex items-center gap-2">
                        <button
                          onClick={() =>
                            setFicha({
                              ...ficha,
                              atributos: {
                                ...ficha.atributos,
                                [attr.key]: Math.max(0, ficha.atributos[attr.key] - 1)
                              }
                            })
                          }
                          className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span className="text-2xl font-black w-8 text-center">{attr.eff}</span>
                        <button
                          onClick={() =>
                            setFicha({
                              ...ficha,
                              atributos: {
                                ...ficha.atributos,
                                [attr.key]: Math.min(25, ficha.atributos[attr.key] + 1)
                              }
                            })
                          }
                          className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => rolarTeste(`Atributo ${attr.label}`, attr.bonus, 0)}
                        className="w-full py-1 px-2 bg-stone-800 hover:bg-red-900/60 border border-stone-700 rounded text-xs font-bold text-stone-200 transition"
                      >
                        Bônus +{attr.bonus} (Rolar)
                      </button>
                      <span className="text-[10px] text-stone-500 mt-1.5 leading-tight">
                        {getResumoAtributo(attr.eff)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-stone-950/80 border border-stone-800/80 rounded-lg p-2.5 text-xs text-stone-300 flex items-center justify-between">
                <span>
                  <strong className="text-emerald-400">Ações/Rodada:</strong> {getAcoesPorFisico(fisEff)}
                </span>
              </div>
            </section>

            {/* MORAL, CONSCIÊNCIA, CICATRIZES & ESTADOS */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-500" /> Moral, Consciência & Sobrevivência
                </h2>
                <button
                  onClick={rolarTesteMoral}
                  className="px-2.5 py-1 bg-amber-900/40 hover:bg-amber-800/60 border border-amber-700/60 rounded-lg text-xs font-bold text-amber-300"
                >
                  Testar Moral (1d6 &lt; {ficha.moral})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* MORAL */}
                <div className="bg-stone-950 border border-stone-800 rounded-lg p-3">
                  <div className="flex justify-between text-xs text-stone-400 mb-1.5">
                    <span className="font-bold text-amber-400">MORAL (1-6)</span>
                    <span>
                      {ficha.moral} / {ficha.moralMax}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setFicha({ ...ficha, moral: Math.max(0, ficha.moral - 1) })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex-1 flex gap-1">
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <div
                          key={n}
                          onClick={() => setFicha({ ...ficha, moral: n })}
                          className={`h-4 flex-1 rounded cursor-pointer transition ${
                            n <= ficha.moral
                              ? ficha.moral <= 1
                                ? 'bg-red-600'
                                : 'bg-amber-500'
                              : 'bg-stone-800'
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() => setFicha({ ...ficha, moral: Math.min(ficha.moralMax, ficha.moral + 1) })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* CONSCIÊNCIA */}
                <div className="bg-stone-950 border border-stone-800 rounded-lg p-3">
                  <div className="flex justify-between text-xs text-stone-400 mb-1.5">
                    <span className="font-bold text-sky-400">CONSCIÊNCIA</span>
                    <span>{ficha.consciencia} / 10</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => setFicha({ ...ficha, consciencia: Math.max(0, ficha.consciencia - 1) })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-lg font-black text-sky-300">{ficha.consciencia}</span>
                    <button
                      onClick={() => setFicha({ ...ficha, consciencia: ficha.consciencia + 1 })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {ficha.consciencia >= 10 && (
                    <button
                      onClick={() =>
                        setFicha({
                          ...ficha,
                          consciencia: ficha.consciencia - 10,
                          moral: Math.min(ficha.moralMax, ficha.moral + 1)
                        })
                      }
                      className="mt-2 w-full py-1 bg-sky-900/60 hover:bg-sky-800 border border-sky-600 rounded text-[11px] font-bold text-sky-200"
                    >
                      Converter 10 → +1 Moral
                    </button>
                  )}
                </div>

                {/* CICATRIZES */}
                <div className="bg-stone-950 border border-stone-800 rounded-lg p-3">
                  <div className="flex justify-between text-xs text-stone-400 mb-1.5">
                    <span className="font-bold text-purple-400">CICATRIZES</span>
                    <span>XP / Superação</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => setFicha({ ...ficha, cicatrizes: Math.max(0, ficha.cicatrizes - 1) })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-lg font-black text-purple-300">{ficha.cicatrizes}</span>
                    <button
                      onClick={() => setFicha({ ...ficha, cicatrizes: ficha.cicatrizes + 1 })}
                      className="p-1.5 bg-stone-800 rounded hover:bg-stone-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* ESTADOS RÁPIDOS */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={() => setFicha({ ...ficha, fadiga: !ficha.fadiga })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    ficha.fadiga
                      ? 'bg-amber-900/70 border-amber-500 text-amber-200'
                      : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  {ficha.fadiga ? '⚠ Fadiga Ativa (Desv. FIS)' : 'Fadiga: Não'}
                </button>

                <button
                  onClick={() => setFicha({ ...ficha, panico: !ficha.panico })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    ficha.panico
                      ? 'bg-red-900/80 border-red-500 text-red-100'
                      : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  {ficha.panico ? '🚨 PÂNICO / SURTO (Attr = 0)' : 'Pânico: Não'}
                </button>

                <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 rounded-lg px-2.5 py-1 text-xs">
                  <span className="text-stone-400">Sem comer:</span>
                  <button
                    onClick={() => setFicha({ ...ficha, diasSemComer: Math.max(0, ficha.diasSemComer - 1) })}
                    className="px-1.5 bg-stone-800 rounded"
                  >
                    -
                  </button>
                  <span className={ficha.diasSemComer > 0 ? 'text-red-400 font-bold' : 'text-stone-200'}>
                    {ficha.diasSemComer}d
                  </span>
                  <button
                    onClick={() => setFicha({ ...ficha, diasSemComer: ficha.diasSemComer + 1 })}
                    className="px-1.5 bg-stone-800 rounded"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 rounded-lg px-2.5 py-1 text-xs">
                  <span className="text-stone-400">Sem beber:</span>
                  <button
                    onClick={() => setFicha({ ...ficha, diasSemBeber: Math.max(0, ficha.diasSemBeber - 1) })}
                    className="px-1.5 bg-stone-800 rounded"
                  >
                    -
                  </button>
                  <span className={ficha.diasSemBeber > 0 ? 'text-red-400 font-bold' : 'text-stone-200'}>
                    {ficha.diasSemBeber}d
                  </span>
                  <button
                    onClick={() => setFicha({ ...ficha, diasSemBeber: ficha.diasSemBeber + 1 })}
                    className="px-1.5 bg-stone-800 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            </section>

            {/* SAÚDE POR PARTE DO CORPO */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-red-500" /> Saúde Localizada por Membro
                </h2>
                <button
                  onClick={recalcularVidaMax}
                  className="flex items-center gap-1 text-[11px] bg-stone-800 hover:bg-stone-700 px-2.5 py-1 rounded text-stone-300"
                >
                  <RotateCcw className="w-3 h-3" /> Recalcular Máx (FIS {ficha.atributos.fisico})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(
                  [
                    { key: 'cabeca', label: 'Cabeça (Vital)', base: 25 },
                    { key: 'torso', label: 'Torso (Vital)', base: 11 },
                    { key: 'bracoEsq', label: 'Braço Esquerdo', base: 8 },
                    { key: 'bracoDir', label: 'Braço Direito', base: 8 },
                    { key: 'pernaEsq', label: 'Perna Esquerda', base: 8 },
                    { key: 'pernaDir', label: 'Perna Direita', base: 8 }
                  ] as const
                ).map(parte => {
                  const m = ficha.saude[parte.key];
                  const pct = Math.max(0, Math.min(100, (m.atual / Math.max(1, m.max)) * 100));
                  return (
                    <div key={parte.key} className="bg-stone-950 border border-stone-800 rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-200">{parte.label}</span>
                        <select
                          value={m.estado}
                          onChange={e =>
                            setFicha({
                              ...ficha,
                              saude: {
                                ...ficha.saude,
                                [parte.key]: { ...m, estado: e.target.value as MembroSaude['estado'] }
                              }
                            })
                          }
                          className={`text-[11px] font-bold px-2 py-0.5 rounded bg-stone-900 border border-stone-700 ${
                            m.estado === 'Normal'
                              ? 'text-emerald-400'
                              : m.estado === 'Leve'
                              ? 'text-yellow-400'
                              : m.estado === 'Grave'
                              ? 'text-orange-400'
                              : 'text-red-500'
                          }`}
                        >
                          <option value="Normal">Normal</option>
                          <option value="Leve">Ferimento Leve</option>
                          <option value="Grave">Ferimento Grave</option>
                          <option value="Profundo">Ferimento Profundo</option>
                          <option value="Quebrado">Quebrado</option>
                          <option value="Perdido">Perdido / Morto</option>
                        </select>
                      </div>

                      <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            pct > 50 ? 'bg-emerald-500' : pct > 25 ? 'bg-amber-500' : 'bg-red-600'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                saude: {
                                  ...ficha.saude,
                                  [parte.key]: { ...m, atual: m.atual - 1 }
                                }
                              })
                            }
                            className="w-6 h-6 bg-red-950 hover:bg-red-900 text-red-200 rounded font-bold"
                          >
                            -1
                          </button>
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                saude: {
                                  ...ficha.saude,
                                  [parte.key]: { ...m, atual: m.atual - 5 }
                                }
                              })
                            }
                            className="w-7 h-6 bg-red-950 hover:bg-red-900 text-red-200 rounded font-bold"
                          >
                            -5
                          </button>
                        </div>

                        <span className="font-mono font-bold text-sm">
                          <span className={m.atual <= 0 ? 'text-red-500' : 'text-white'}>{m.atual}</span> / {m.max}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                saude: {
                                  ...ficha.saude,
                                  [parte.key]: { ...m, atual: Math.min(m.max + 15, m.atual + 1) }
                                }
                              })
                            }
                            className="w-6 h-6 bg-emerald-950 hover:bg-emerald-900 text-emerald-200 rounded font-bold"
                          >
                            +1
                          </button>
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                saude: {
                                  ...ficha.saude,
                                  [parte.key]: { ...m, atual: Math.min(m.max + 15, m.atual + 5) }
                                }
                              })
                            }
                            className="w-7 h-6 bg-emerald-950 hover:bg-emerald-900 text-emerald-200 rounded font-bold"
                          >
                            +5
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* DONS, QUALIDADES, DEFEITOS & PASSIVAS */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400">
                Características, Qualidades & Defeitos
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-stone-400 uppercase">Dons & Fardos</label>
                  <textarea
                    rows={3}
                    value={ficha.donsFardos}
                    onChange={e => setFicha({ ...ficha, donsFardos: e.target.value })}
                    placeholder="Ex: Ágil, Ex-Soldado..."
                    className="mt-1 w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-xs focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-emerald-400 uppercase">
                    Qualidades (Máx: Moral {ficha.moral})
                  </label>
                  <textarea
                    rows={3}
                    value={ficha.qualidades}
                    onChange={e => setFicha({ ...ficha, qualidades: e.target.value })}
                    placeholder="Ex: Bom de Mira, Olhos de Gato..."
                    className="mt-1 w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-red-400 uppercase">Defeitos</label>
                  <textarea
                    rows={3}
                    value={ficha.defeitos}
                    onChange={e => setFicha({ ...ficha, defeitos: e.target.value })}
                    placeholder="Ex: Insone, Míope, Hematofobia..."
                    className="mt-1 w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-xs focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-sky-400 uppercase">
                    Passivas, Resistências & Imunidades
                  </label>
                  <textarea
                    rows={3}
                    value={ficha.habilidadesNotas}
                    onChange={e => setFicha({ ...ficha, habilidadesNotas: e.target.value })}
                    placeholder="Anote habilidades de Origem, Subclasse e Facção..."
                    className="mt-1 w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-xs focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= ABA 2: PERÍCIAS & ROLADOR 2D6 ================= */}
        {abaAtiva === 'pericias' && (
          <>
            {/* CONTROLES DO ROLADOR */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                  <Dices className="w-4 h-4 text-red-500" /> Configuração de Rolagem 2d6
                </h2>

                <button
                  onClick={() => setEmCombate(!emCombate)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                    emCombate
                      ? 'bg-red-900/80 border-red-500 text-white'
                      : 'bg-stone-950 border-stone-700 text-stone-300'
                  }`}
                >
                  {emCombate ? '⚔️ Modo Combate (Sem regra do 5)' : '🧭 Fora de Combate (Regra do 5)'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'normal', label: 'Normal (2d6)' },
                    { id: 'vantagem', label: 'Vantagem (+1d6↑)' },
                    { id: 'desvantagem', label: 'Desvantagem (+1d6↓)' }
                  ] as const
                ).map(m => (
                  <button
                    key={m.id}
                    onClick={() => setModoRolagem(m.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold border transition ${
                      modoRolagem === m.id
                        ? 'bg-red-900/50 border-red-500 text-red-100'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </section>

            {/* LISTAS DE PERÍCIAS POR ATRIBUTO */}
            {[
              {
                titulo: 'Perícias de Social',
                bonusAttr: bonusSoc,
                cor: 'text-amber-400',
                lista: PERICIAS_POR_ATRIBUTO.social
              },
              {
                titulo: 'Perícias de Inteligência',
                bonusAttr: bonusInt,
                cor: 'text-sky-400',
                lista: PERICIAS_POR_ATRIBUTO.inteligencia
              },
              {
                titulo: 'Perícias de Físico',
                bonusAttr: bonusFis,
                cor: 'text-emerald-400',
                lista: PERICIAS_POR_ATRIBUTO.fisico
              }
            ].map(grupo => (
              <section key={grupo.titulo} className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className={`text-xs font-bold uppercase tracking-widest ${grupo.cor}`}>
                    {grupo.titulo} (Bônus Attr: +{grupo.bonusAttr})
                  </h3>
                  <span className="text-[11px] text-stone-500">Limite padrão: 6</span>
                </div>

                <div className="divide-y divide-stone-800/80">
                  {grupo.lista.map(per => {
                    const val = ficha.pericias[per.id] ?? 0;
                    // No sistema: 0 na perícia rola com -3 (ou 0 se o mestre usar direto, conforme pág 20: "0 -> -3 Rola com apenas 2d6 - 3")
                    const bonusPericiaEfetivo = val === 0 ? -3 : val;
                    return (
                      <div key={per.id} className="py-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-stone-100">{per.nome}</span>
                            {val === 0 && (
                              <span className="text-[10px] px-1.5 py-0.2 bg-stone-800 text-stone-400 rounded">
                                Destreinado (-3)
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-stone-500 truncate">{per.desc}</p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                pericias: { ...ficha.pericias, [per.id]: val - 1 }
                              })
                            }
                            className="w-7 h-7 bg-stone-800 hover:bg-stone-700 rounded font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-mono font-bold text-sm">{val}</span>
                          <button
                            onClick={() =>
                              setFicha({
                                ...ficha,
                                pericias: { ...ficha.pericias, [per.id]: val + 1 }
                              })
                            }
                            className="w-7 h-7 bg-stone-800 hover:bg-stone-700 rounded font-bold text-xs"
                          >
                            +
                          </button>

                          <button
                            onClick={() => rolarTeste(per.nome, grupo.bonusAttr, bonusPericiaEfetivo)}
                            className="ml-1 px-3 py-1.5 bg-red-900/50 hover:bg-red-800 border border-red-700/70 rounded-lg text-xs font-bold text-red-100 flex items-center gap-1"
                          >
                            <Dices className="w-3.5 h-3.5" /> Rolar
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* PERÍCIA EXTRA (ARMA FAVORITA / PROFISSÃO) */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400">
                Perícia Exclusiva (Arma Favorita / Profissão)
              </h3>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={ficha.armaFavoritaNome}
                  onChange={e => setFicha({ ...ficha, armaFavoritaNome: e.target.value })}
                  className="flex-1 bg-stone-950 border border-stone-800 rounded-lg px-3 py-1.5 text-sm"
                />
                <button
                  onClick={() => setFicha({ ...ficha, armaFavoritaValor: ficha.armaFavoritaValor - 1 })}
                  className="w-7 h-7 bg-stone-800 rounded font-bold text-xs"
                >
                  -
                </button>
                <span className="w-7 text-center font-mono font-bold text-sm">{ficha.armaFavoritaValor}</span>
                <button
                  onClick={() => setFicha({ ...ficha, armaFavoritaValor: ficha.armaFavoritaValor + 1 })}
                  className="w-7 h-7 bg-stone-800 rounded font-bold text-xs"
                >
                  +
                </button>
                <button
                  onClick={() =>
                    rolarTeste(
                      ficha.armaFavoritaNome,
                      Math.max(bonusFis, bonusInt),
                      ficha.armaFavoritaValor
                    )
                  }
                  className="px-3 py-1.5 bg-purple-900/50 hover:bg-purple-800 border border-purple-700 rounded-lg text-xs font-bold text-purple-100"
                >
                  Rolar
                </button>
              </div>
            </section>
          </>
        )}

        {/* ================= ABA 3: INVENTÁRIO & COMBATE ================= */}
        {abaAtiva === 'combate' && (
          <>
            {/* ATAQUES DA FICHA */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                  <Swords className="w-4 h-4 text-red-500" /> Ataques & Armas Equipadas
                </h2>
                <button
                  onClick={() =>
                    setFicha({
                      ...ficha,
                      ataques: [
                        ...ficha.ataques,
                        {
                          id: Date.now().toString(),
                          nome: 'Nova Arma',
                          atributo: 'fisico',
                          periciaId: 'armas_fogo',
                          dano: '3d4 + Perícia',
                          critico: '30',
                          tipo: 'Pólvora'
                        }
                      ]
                    })
                  }
                  className="px-2.5 py-1 bg-red-900/50 hover:bg-red-800 border border-red-700 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Ataque
                </button>
              </div>

              <div className="space-y-2.5">
                {ficha.ataques.map((atk, idx) => {
                  const bAttr = atk.atributo === 'fisico' ? bonusFis : bonusInt;
                  const valPer = ficha.pericias[atk.periciaId] ?? 0;
                  const bPer = valPer === 0 ? -3 : valPer;
                  return (
                    <div key={atk.id} className="bg-stone-950 border border-stone-800 rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={atk.nome}
                          onChange={e => {
                            const copia = [...ficha.ataques];
                            copia[idx].nome = e.target.value;
                            setFicha({ ...ficha, ataques: copia });
                          }}
                          className="bg-transparent font-bold text-sm text-white focus:outline-none border-b border-transparent focus:border-red-500 flex-1"
                        />
                        <button
                          onClick={() => {
                            setEmCombate(true);
                            rolarTeste(`Ataque: ${atk.nome}`, bAttr, bPer);
                          }}
                          className="px-3 py-1 bg-red-700 hover:bg-red-600 rounded-lg text-xs font-bold text-white flex items-center gap-1"
                        >
                          <Dices className="w-3.5 h-3.5" /> Atacar (+{bAttr + bPer})
                        </button>
                        <button
                          onClick={() =>
                            setFicha({ ...ficha, ataques: ficha.ataques.filter(a => a.id !== atk.id) })
                          }
                          className="p-1 text-stone-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        <select
                          value={atk.atributo}
                          onChange={e => {
                            const copia = [...ficha.ataques];
                            copia[idx].atributo = e.target.value as 'fisico' | 'inteligencia';
                            setFicha({ ...ficha, ataques: copia });
                          }}
                          className="bg-stone-900 border border-stone-800 rounded px-2 py-1 text-stone-300"
                        >
                          <option value="fisico">Attr: Físico (+{bonusFis})</option>
                          <option value="inteligencia">Attr: INT (+{bonusInt})</option>
                        </select>

                        <select
                          value={atk.periciaId}
                          onChange={e => {
                            const copia = [...ficha.ataques];
                            copia[idx].periciaId = e.target.value;
                            setFicha({ ...ficha, ataques: copia });
                          }}
                          className="bg-stone-900 border border-stone-800 rounded px-2 py-1 text-stone-300"
                        >
                          <option value="desarmado">Desarmado</option>
                          <option value="armas_brancas">Armas Brancas</option>
                          <option value="armas_fogo">Armas de Fogo</option>
                          <option value="arcos_bestas">Arcos e Bestas</option>
                        </select>

                        <input
                          type="text"
                          placeholder="Dano"
                          value={atk.dano}
                          onChange={e => {
                            const copia = [...ficha.ataques];
                            copia[idx].dano = e.target.value;
                            setFicha({ ...ficha, ataques: copia });
                          }}
                          className="bg-stone-900 border border-stone-800 rounded px-2 py-1 text-stone-200"
                        />

                        <input
                          type="text"
                          placeholder="Crítico"
                          value={atk.critico}
                          onChange={e => {
                            const copia = [...ficha.ataques];
                            copia[idx].critico = e.target.value;
                            setFicha({ ...ficha, ataques: copia });
                          }}
                          className="bg-stone-900 border border-stone-800 rounded px-2 py-1 text-amber-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* INVENTÁRIO & ESPAÇOS */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                    <Backpack className="w-4 h-4 text-amber-500" /> Inventário & Mochila
                  </h2>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Espaços:{' '}
                    <span
                      className={`font-bold ${
                        espacosUsados > espacosTotais ? 'text-red-500' : 'text-emerald-400'
                      }`}
                    >
                      {espacosUsados} / {espacosTotais}
                    </span>{' '}
                    (Base FIS: {espacosBase} + Bônus Mochila/Coldre: {ficha.bonusEspacosExtra})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs bg-stone-950 border border-stone-800 rounded-lg px-2 py-1">
                    <span className="text-stone-400">Bônus Espaço:</span>
                    <button
                      onClick={() =>
                        setFicha({ ...ficha, bonusEspacosExtra: Math.max(0, ficha.bonusEspacosExtra - 1) })
                      }
                      className="px-1.5 bg-stone-800 rounded"
                    >
                      -
                    </button>
                    <span className="font-bold">{ficha.bonusEspacosExtra}</span>
                    <button
                      onClick={() => setFicha({ ...ficha, bonusEspacosExtra: ficha.bonusEspacosExtra + 1 })}
                      className="px-1.5 bg-stone-800 rounded"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      setFicha({
                        ...ficha,
                        inventario: [
                          ...ficha.inventario,
                          { id: Date.now().toString(), nome: 'Novo Item', espacos: 1, qtd: 1, notas: '' }
                        ]
                      })
                    }
                    className="px-2.5 py-1 bg-amber-900/50 hover:bg-amber-800 border border-amber-700 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Item
                  </button>
                </div>
              </div>

              {espacosUsados > espacosTotais && (
                <div className="bg-red-950/70 border border-red-700 rounded-lg p-2 text-xs text-red-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Sobrecarga! No Ano Um não é possível carregar além do limite de espaços.</span>
                </div>
              )}

              <div className="space-y-2">
                {ficha.inventario.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-stone-950 border border-stone-800 rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex-1 min-w-[150px]">
                      <input
                        type="text"
                        value={item.nome}
                        onChange={e => {
                          const copia = [...ficha.inventario];
                          copia[idx].nome = e.target.value;
                          setFicha({ ...ficha, inventario: copia });
                        }}
                        className="w-full bg-transparent text-sm font-bold text-stone-100 focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Descrição / munição / usos..."
                        value={item.notas}
                        onChange={e => {
                          const copia = [...ficha.inventario];
                          copia[idx].notas = e.target.value;
                          setFicha({ ...ficha, inventario: copia });
                        }}
                        className="w-full bg-transparent text-[11px] text-stone-400 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <label className="flex items-center gap-1 bg-stone-900 px-2 py-1 rounded border border-stone-800">
                        <span className="text-stone-400">Qtd:</span>
                        <input
                          type="number"
                          min={1}
                          value={item.qtd}
                          onChange={e => {
                            const copia = [...ficha.inventario];
                            copia[idx].qtd = Math.max(1, parseInt(e.target.value) || 1);
                            setFicha({ ...ficha, inventario: copia });
                          }}
                          className="w-9 bg-transparent text-center font-bold"
                        />
                      </label>

                      <label className="flex items-center gap-1 bg-stone-900 px-2 py-1 rounded border border-stone-800">
                        <span className="text-stone-400">Esp:</span>
                        <input
                          type="number"
                          min={0}
                          value={item.espacos}
                          onChange={e => {
                            const copia = [...ficha.inventario];
                            copia[idx].espacos = Math.max(0, parseInt(e.target.value) || 0);
                            setFicha({ ...ficha, inventario: copia });
                          }}
                          className="w-8 bg-transparent text-center font-bold text-amber-400"
                        />
                      </label>

                      <button
                        onClick={() =>
                          setFicha({ ...ficha, inventario: ficha.inventario.filter(i => i.id !== item.id) })
                        }
                        className="p-1 text-stone-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TABELA RÁPIDA DE CA E ARMAS DO LIVRO */}
            <section className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-sky-400" /> Tabela Rápida de CA por Membro
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-stone-950 text-stone-400 uppercase">
                    <tr>
                      <th className="py-2 px-3">Parte do Corpo</th>
                      <th className="py-2 px-3">CA Corpo-a-Corpo</th>
                      <th className="py-2 px-3">CA à Distância</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800">
                    {TABELA_CA.map(row => (
                      <tr key={row.parte}>
                        <td className="py-1.5 px-3 font-semibold text-stone-200">{row.parte}</td>
                        <td className="py-1.5 px-3 font-mono text-emerald-400">{row.corpo}</td>
                        <td className="py-1.5 px-3 font-mono text-amber-400">{row.distancia}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 pt-2">
                Catálogo de Armas do Sistema
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ARMAS_BASE.map(arma => (
                  <div key={arma.nome} className="bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-xs">
                    <div className="flex justify-between font-bold text-stone-100">
                      <span>{arma.nome}</span>
                      <span className="text-stone-400">Espaço: {arma.espaco}</span>
                    </div>
                    <p className="text-red-400 font-semibold mt-0.5">Dano: {arma.dano}</p>
                    <p className="text-stone-400 text-[11px]">
                      Crítico: {arma.critico} • {arma.tipo}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ================= ABA 4: LIVRO DE REGRAS (COMPÊNDIO) ================= */}
        {abaAtiva === 'livro' && (
          <section className="space-y-3">
            <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-red-500" /> Livro de Regras: Ano Um v0.8
                </h2>
                <span className="text-[11px] text-stone-500">{entradasFiltradas.length} registros</span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Buscar origem, subclasse, qualidade, defeito, facção, regra..."
                  value={buscaLivro}
                  onChange={e => setBuscaLivro(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-red-600"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {categoriasUnicas.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoriaLivro(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition ${
                      categoriaLivro === cat
                        ? 'bg-red-700 text-white'
                        : 'bg-stone-950 text-stone-400 border border-stone-800 hover:text-stone-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {entradasFiltradas.map((entry: CompendiumEntry) => (
                <article
                  key={entry.id}
                  className="bg-stone-900 border border-stone-800 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-800/50">
                        {entry.categoria}
                      </span>
                      <h3 className="text-base font-black text-stone-100 mt-1">{entry.nome}</h3>
                      {entry.subtitulo && (
                        <p className="text-xs text-stone-400 font-medium">{entry.subtitulo}</p>
                      )}
                    </div>
                  </div>

                  {entry.bonus && (
                    <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" /> Bônus: {entry.bonus}
                    </p>
                  )}

                  {entry.requisito && (
                    <p className="text-xs text-amber-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Requisito: {entry.requisito}
                    </p>
                  )}

                  <p className="text-xs text-stone-300 leading-relaxed pt-1">{entry.descricao}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* NAVEGAÇÃO INFERIOR MOBILE */}
      <nav className="fixed bottom-0 inset-x-0 bg-stone-900/95 backdrop-blur border-t border-stone-800 z-30">
        <div className="max-w-3xl mx-auto grid grid-cols-4">
          {[
            { id: 'ficha', label: 'Ficha & Vida', icon: Heart },
            { id: 'pericias', label: 'Perícias 2d6', icon: Dices },
            { id: 'combate', label: 'Combate & Bag', icon: Backpack },
            { id: 'livro', label: 'Livro Regras', icon: BookOpen }
          ].map(tab => {
            const Icon = tab.icon;
            const ativo = abaAtiva === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setAbaAtiva(tab.id as typeof abaAtiva)}
                className={`py-2.5 flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition ${
                  ativo ? 'text-red-500 bg-stone-950/60' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${ativo ? 'text-red-500' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
