import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PedidoClienteService } from '../../services/pedido-cliente.service';
import { Pedido } from '../../models/cliente.models';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pedidos.html',
  styleUrls: ['./pedidos.css'],
})
export class PedidosComponent implements OnInit {
  pedidos: Pedido[] = [];
  private readonly pedidoService = inject(PedidoClienteService);
  private readonly router        = inject(Router);

  ngOnInit() { this.pedidoService.pedidos$.subscribe(p => this.pedidos = p); }

  rastrear(pedido: Pedido): void {
    this.pedidoService.setPedidoAtual(pedido);
    this.router.navigate(['/rastreamento']);
  }

  navegar(rota: string): void { this.router.navigate([rota]); }

  getStatusClass(s: string): string {
    const m: Record<string,string> = {
      'Em Entrega':'status-entrega', 'Entregue':'status-entregue',
      'Preparando':'status-prep', 'Aguardando':'status-aguard', 'Pronto':'status-pronto'
    };
    return m[s] || '';
  }
}