import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Produto, ItemCarrinho } from '../models/cliente.models';

@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  private _itens$ = new BehaviorSubject<ItemCarrinho[]>([]);
  readonly itens$ = this._itens$.asObservable();

  get itens(): ItemCarrinho[] { return this._itens$.value; }

  get total(): number {
    return this.itens.reduce((s, i) => s + i.produto.preco * i.quantidade, 0);
  }

  get totalItens(): number {
    return this.itens.reduce((s, i) => s + i.quantidade, 0);
  }

  temProduto(id: number): boolean {
    return this.itens.some(i => i.produto.id === id);
  }

  adicionar(produto: Produto): void {
    const lista = [...this.itens];
    const idx = lista.findIndex(i => i.produto.id === produto.id);
    if (idx >= 0) lista[idx] = { ...lista[idx], quantidade: lista[idx].quantidade + 1 };
    else lista.push({ produto, quantidade: 1 });
    this._itens$.next(lista);
  }

  remover(produtoId: number): void {
    const lista = [...this.itens];
    const idx = lista.findIndex(i => i.produto.id === produtoId);
    if (idx < 0) return;
    if (lista[idx].quantidade > 1) lista[idx] = { ...lista[idx], quantidade: lista[idx].quantidade - 1 };
    else lista.splice(idx, 1);
    this._itens$.next(lista);
  }

  excluir(produtoId: number): void {
    this._itens$.next(this.itens.filter(i => i.produto.id !== produtoId));
  }

  limpar(): void { this._itens$.next([]); }
}