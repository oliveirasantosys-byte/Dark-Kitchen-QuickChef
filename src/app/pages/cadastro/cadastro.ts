import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.html',
  styleUrls: ['./cadastro.css'],
})
export class CadastroComponent {
  nome = '';
  email = '';
  senha = '';
  mostrarSenha = false;
  erro = '';
  carregando = false;

  private readonly authService = inject(AuthService);
  private readonly router      = inject(Router);

  async loginGoogle(): Promise<void> {
    this.carregando = true;
    try {
      await this.authService.loginGoogle();
      this.router.navigate(['/checkout']);
    } catch { this.erro = 'Erro ao entrar com Google.'; }
    finally  { this.carregando = false; }
  }

  loginApple(): void { this.router.navigate(['/checkout']); }

  async criarConta(): Promise<void> {
    if (!this.nome.trim())     { this.erro = 'Informe seu nome.'; return; }
    if (!this.email.trim())    { this.erro = 'Informe seu e-mail.'; return; }
    if (this.senha.length < 6) { this.erro = 'Senha deve ter ao menos 6 caracteres.'; return; }
    this.carregando = true;
    try {
      const ok = await this.authService.cadastrar(this.nome, this.email, this.senha);
      if (ok) this.router.navigate(['/checkout']);
      else this.erro = 'Este e-mail já está em uso.';
    } finally { this.carregando = false; }
  }

  voltar(): void { this.router.navigate(['/login']); }
}