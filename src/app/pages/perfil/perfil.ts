import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css'],
})
export class PerfilComponent {
  private readonly authService = inject(AuthService);
  private readonly router      = inject(Router);

  get usuario() { return this.authService.usuario; }

  sair(): void { this.authService.logout(); this.router.navigate(['/home']); }
  navegar(rota: string): void { this.router.navigate([rota]); }
}