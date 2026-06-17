import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PedidoClienteService } from '../../services/pedido-cliente.service';
import { Pedido, StatusPedido } from '../../models/cliente.models';

@Component({
  selector: 'app-rastreamento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rastreamento.html',
  styleUrls: ['./rastreamento.css'],
})
export class RastreamentoComponent implements OnInit, OnDestroy {
  pedido: Pedido | null = null;
  avaliacaoAberta = false;
  estrelasSelecionadas = 0;
  estrelasHover = 0;
  avaliacaoEnviada = false;
  private sub!: Subscription;

  private readonly pedidoService = inject(PedidoClienteService);
  private readonly router        = inject(Router);

  readonly statusFluxo: StatusPedido[] = ['Aguardando', 'Preparando', 'Pronto', 'Em Entrega', 'Entregue'];

  ngOnInit() {
    this.sub = this.pedidoService.pedidoAtual$.subscribe(p => this.pedido = p);
    if (!this.pedidoService.pedidoAtual) {
      const lista = (this.pedidoService as any)._pedidos$.value;
      if (lista?.length) this.pedido = lista[0];
    }
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  statusIndex(status: StatusPedido): number { return this.statusFluxo.indexOf(status); }

  isAtivo(s: StatusPedido): boolean {
    if (!this.pedido) return false;
    return this.statusIndex(s) === this.statusIndex(this.pedido.status as StatusPedido);
  }

  isConcluido(s: StatusPedido): boolean {
    if (!this.pedido) return false;
    return this.statusIndex(s) < this.statusIndex(this.pedido.status as StatusPedido);
  }

  async confirmarEntrega(): Promise<void> {
    if (!this.pedido) return;
    const firestoreId = (this.pedido as any).firestoreId;
    if (firestoreId) {
     await this.pedidoService.atualizarStatus(firestoreId, 'Entregue');
    }
    this.avaliacaoAberta = true;
  }

  selecionarEstrela(n: number): void { this.estrelasSelecionadas = n; }
  hoverEstrela(n: number): void      { this.estrelasHover = n; }
  sairHover(): void                  { this.estrelasHover = 0; }

  enviarAvaliacao(): void {
    this.avaliacaoEnviada = true;
    setTimeout(() => this.router.navigate(['/pedidos']), 2000);
  }

  voltar(): void { this.router.navigate(['/home']); }
}