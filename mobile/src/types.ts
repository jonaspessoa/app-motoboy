export type DemandLevel = 'baixa' | 'media' | 'alta';

export interface Region {
  id: string;
  nome: string;
  latitude: number;
  longitude: number;
  demandLevel: DemandLevel;
  pedidosPorHora: number;
  picoHorario: string;
  descricao: string;
}

export const DEMAND_LEVEL_LABEL: Record<DemandLevel, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
};

export interface User {
  nome: string;
  email: string;
}
