import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CarrinhoService } from '../../services/carrinho.service';
import { AuthService } from '../../services/auth.service';
import { PedidoClienteService } from '../../services/pedido-cliente.service';
import { Produto, ItemCarrinho } from '../../models/cliente.models';
import { PRODUTOS } from '../../shared/produtos.data';

type Categoria = 'All' | 'Burgers' | 'Drinks' | 'Dessert' | 'Sushi';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  readonly categorias: Categoria[] = ['All', 'Burgers', 'Sushi', 'Drinks', 'Dessert'];
  categoriaAtiva: Categoria = 'All';
  busca = '';
  carrinhoAberto = false;
  itensCarrinho: ItemCarrinho[] = [];
  totalCarrinho = 0;
  totalItens = 0;
  private sub!: Subscription;

  private readonly carrinhoService = inject(CarrinhoService);
  private readonly authService     = inject(AuthService);
  private readonly pedidoService   = inject(PedidoClienteService);
  private readonly router          = inject(Router);

  get produtos(): Produto[] {
    return PRODUTOS.filter(p => {
      const catOk  = this.categoriaAtiva === 'All' || p.categoria === this.categoriaAtiva;
      const buscaOk = !this.busca || p.nome.toLowerCase().includes(this.busca.toLowerCase());
      return catOk && buscaOk;
    });
  }

  ngOnInit() {
    this.sub = this.carrinhoService.itens$.subscribe(itens => {
      this.itensCarrinho = itens;
      this.totalCarrinho = this.carrinhoService.total;
      this.totalItens    = this.carrinhoService.totalItens;
    });
  }

  ngOnDestroy() { this.sub.unsubscribe(); }

  temNoCarrinho(id: number): boolean { return this.carrinhoService.temProduto(id); }
  adicionar(produto: Produto): void   { this.carrinhoService.adicionar(produto); }
  remover(id: number): void           { this.carrinhoService.remover(id); }
  excluir(id: number): void           { this.carrinhoService.excluir(id); }
  qtdItem(id: number): number         { return this.itensCarrinho.find(i => i.produto.id === id)?.quantidade ?? 0; }

  finalizarPedido(): void {
    if (!this.authService.logado) {
      this.carrinhoAberto = false;
      this.router.navigate(['/login']);
      return;
    }
    const usuario = this.authService.usuario!;
    this.pedidoService.criarPedido(this.itensCarrinho, this.totalCarrinho, usuario.endereco);
    this.carrinhoService.limpar();
    this.carrinhoAberto = false;
    this.router.navigate(['/rastreamento']);
  }

  navegar(rota: string): void { this.router.navigate([rota]); }
}