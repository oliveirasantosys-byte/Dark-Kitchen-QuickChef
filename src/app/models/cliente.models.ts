export interface Produto {
  id: number;
  nome: string;
  preco: number;
  categoria: 'Burgers' | 'Drinks' | 'Dessert' | 'Sushi';
  imagem: string;
  descricao: string;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

export type StatusPedido = 'Aguardando' | 'Preparando' | 'Pronto' | 'Em Entrega' | 'Entregue';

export interface Pedido {
  id: string;
  itens: ItemCarrinho[];
  total: number;
  status: StatusPedido;
  data: Date;
  endereco: string;
  entregador?: Entregador;
}

export interface Entregador {
  nome: string;
  foto: string;
  avaliacao: number;
  entregas: number;
}

export interface Usuario {
  nome: string;
  email: string;
  foto?: string;
  endereco: string;
}