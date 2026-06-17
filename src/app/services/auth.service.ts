import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Usuario } from '../models/cliente.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _usuario$ = new BehaviorSubject<Usuario | null>(null);
  readonly usuario$ = this._usuario$.asObservable();

  get usuario(): Usuario | null { return this._usuario$.value; }
  get logado(): boolean         { return !!this._usuario$.value; }

  async loginGoogle(): Promise<void> {
    this._usuario$.next({
      nome: 'Usuário Google', email: 'usuario@gmail.com', foto: '', endereco: '',
    });
  }

  async loginEmail(email: string, _senha: string): Promise<boolean> {
    if (!email) return false;
    this._usuario$.next({ nome: email.split('@')[0], email, foto: '', endereco: '' });
    return true;
  }

  async cadastrar(nome: string, email: string, _senha: string): Promise<boolean> {
    this._usuario$.next({ nome, email, foto: '', endereco: '' });
    return true;
  }

  async logout(): Promise<void> { this._usuario$.next(null); }
}