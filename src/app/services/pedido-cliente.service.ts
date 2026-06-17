import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Pedido, ItemCarrinho, StatusPedido } from '../models/cliente.models';
import {
  Firestore, collection, addDoc, updateDoc,
  doc, collectionData, query, orderBy, serverTimestamp
} from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class PedidoClienteService {
  private firestore = inject(Firestore);

  private _pedidos$     = new BehaviorSubject<Pedido[]>([]);
  private _pedidoAtual$ = new BehaviorSubject<Pedido | null>(null);

  readonly pedidos$     = this._pedidos$.asObservable();
  readonly pedidoAtual$ = this._pedidoAtual$.asObservable();

  get pedidoAtual(): Pedido | null { return this._pedidoAtual$.value; }

  constructor() {
    // Escuta pedidos em tempo real do Firestore
    const ref = collection(this.firestore, 'pedidos');
    const q = query(ref, orderBy('criadoEm', 'desc'));
    collectionData(q, { idField: 'firestoreId' }).subscribe((dados: any[]) => {
      const pedidos: Pedido[] = dados.map(d => ({
        id: d.id,
        firestoreId: d.firestoreId,
        itens: d.itens,
        total: d.total,
        endereco: d.endereco,
        status: d.status,
        data: d.criadoEm?.toDate ? d.criadoEm.toDate() : new Date(),
        entregador: d.entregador ?? undefined,
      }));
      this._pedidos$.next(pedidos);
      // Atualiza pedido atual se status mudou (ex: funcionário atualizou)
      const atual = this._pedidoAtual$.value;
      if (atual) {
        const atualizado = pedidos.find(p => p.id === atual.id);
        if (atualizado) this._pedidoAtual$.next(atualizado);
      }
    });
  }

  async criarPedido(itens: ItemCarrinho[], total: number, endereco: string): Promise<Pedido> {
    const id = '#' + Math.floor(10000 + Math.random() * 90000);
    const pedido: Pedido = {
      id, itens, total, endereco,
      status: 'Aguardando',
      data: new Date(),
    };

    // Salva no Firestore
    await addDoc(collection(this.firestore, 'pedidos'), {
      id,
      itens: itens.map(i => ({
        quantidade: i.quantidade,
        produto: {
          id: i.produto.id,
          nome: i.produto.nome,
          preco: i.produto.preco,
          categoria: i.produto.categoria,
          imagem: i.produto.imagem,
          descricao: i.produto.descricao,
        }
      })),
      total,
      endereco,
      status: 'Aguardando',
      criadoEm: serverTimestamp(),
    });

    this._pedidoAtual$.next(pedido);
    return pedido;
  }

  async atualizarStatus(firestoreId: string, status: StatusPedido): Promise<void> {
    const ref = doc(this.firestore, 'pedidos', firestoreId);
    await updateDoc(ref, { status });
  }

  setPedidoAtual(pedido: Pedido): void { this._pedidoAtual$.next(pedido); }
}