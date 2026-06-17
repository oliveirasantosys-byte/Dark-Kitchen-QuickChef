import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho.service';
import { AuthService } from '../../services/auth.service';
import { PedidoClienteService } from '../../services/pedido-cliente.service';
import { ItemCarrinho } from '../../models/cliente.models';

type Step = 'pagamento' | 'endereco';
type MetodoPagamento = 'pix' | 'cartao';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class CheckoutComponent implements OnInit {
  step: Step = 'pagamento';
  itens: ItemCarrinho[] = [];
  total = 0;

  // Pagamento
  metodo: MetodoPagamento = 'cartao';
  cartaoNumero = '';
  cartaoNome = '';
  cartaoValidade = '';
  cartaoCvv = '';
  pixGerado = false;
  pixCopiado = false;
  readonly pixChave = 'quickchef@pix.com.br';
  readonly pixCodigo = '00020126580014BR.GOV.BCB.PIX0136quickchef@pix.com.br5204000053039865802BR5913QuickChef Dark6008Sao Paulo62070503***6304ABCD';

  // Endereço
  cep = '';
  rua = '';
  numero = '123';
  complemento = '';
  bairro = '';
  cidade = 'São Paulo';
  estado = 'SP';
  buscandoCep = false;
  cepErro = '';

  private readonly carrinhoService = inject(CarrinhoService);
  private readonly authService     = inject(AuthService);
  private readonly pedidoService   = inject(PedidoClienteService);
  private readonly router          = inject(Router);

  ngOnInit() {
    this.itens = this.carrinhoService.itens;
    this.total = this.carrinhoService.total;
    if (this.itens.length === 0) this.router.navigate(['/home']);
  }

  // ── Pagamento ─────────────────────────────────────
  selecionarMetodo(m: MetodoPagamento) {
    this.metodo = m;
    if (m === 'pix') this.pixGerado = true;
  }

  copiarPix() {
    navigator.clipboard?.writeText(this.pixCodigo).catch(() => {});
    this.pixCopiado = true;
    setTimeout(() => this.pixCopiado = false, 2000);
  }

  formatarCartao(e: Event) {
    const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 16);
    this.cartaoNumero = v.replace(/(.{4})/g, '$1 ').trim();
  }

  formatarValidade(e: Event) {
    const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 4);
    this.cartaoValidade = v.length > 2 ? v.slice(0,2) + '/' + v.slice(2) : v;
  }

  get pagamentoValido(): boolean {
    if (this.metodo === 'pix') return true;
    return this.cartaoNumero.replace(/\s/g,'').length === 16
      && this.cartaoNome.trim().length > 2
      && this.cartaoValidade.length === 5
      && this.cartaoCvv.length >= 3;
  }

  avancarParaEndereco() {
    if (this.pagamentoValido) this.step = 'endereco';
  }

  // ── Endereço + CEP ────────────────────────────────
  async buscarCep() {
    const cep = this.cep.replace(/\D/g, '');
    if (cep.length !== 8) return;
    this.buscandoCep = true;
    this.cepErro = '';
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) { this.cepErro = 'CEP não encontrado.'; return; }
      this.rua     = data.logradouro || '';
      this.bairro  = data.bairro     || '';
      this.cidade  = data.localidade || '';
      this.estado  = data.uf         || '';
    } catch { this.cepErro = 'Erro ao buscar CEP. Preencha manualmente.'; }
    finally  { this.buscandoCep = false; }
  }

  formatarCep(e: Event) {
    const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 8);
    this.cep = v.length > 5 ? v.slice(0,5) + '-' + v.slice(5) : v;
    if (v.length === 8) this.buscarCep();
  }

  get enderecoValido(): boolean {
    return this.rua.trim().length > 0 && this.numero.trim().length > 0;
  }

  async confirmarPedido() {
    if (!this.enderecoValido) return;
    const endereco = `${this.rua}, ${this.numero}${this.complemento ? ' ' + this.complemento : ''} - ${this.bairro}, ${this.cidade} - ${this.estado}`;
    await this.pedidoService.criarPedido(this.itens, this.total, endereco);
    this.carrinhoService.limpar();
    this.router.navigate(['/rastreamento']);
  }

  voltar() {
    if (this.step === 'endereco') { this.step = 'pagamento'; return; }
    this.router.navigate(['/home']);
  }
}