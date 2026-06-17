import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email = '';
  senha = '';
  mostrarSenha = false;
  erro = '';
  carregando = false;

  private readonly authService = inject(AuthService);
  private readonly router      = inject(Router);

  loginGoogle(): void {
    this.authService.loginGoogle();
    this.router.navigate(['/checkout']);
  }

  loginApple(): void {
    this.authService.loginEmail('usuario@icloud.com', '123').then(() => {
      this.router.navigate(['/checkout']);
    });
  }

  async loginEmail(): Promise<void> {
    if (!this.email || !this.senha) { this.erro = 'Preencha e-mail e senha.'; return; }
    this.carregando = true;
    try {
      const ok = await this.authService.loginEmail(this.email, this.senha);
      if (ok) this.router.navigate(['/checkout']);
      else this.erro = 'Credenciais inválidas.';
    } finally {
      this.carregando = false;
    }
  }

  irParaCadastro(): void { this.router.navigate(['/cadastro']); }
  voltar(): void { this.router.navigate(['/home']); }
}