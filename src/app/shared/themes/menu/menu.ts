import {Component, OnInit} from '@angular/core';
import {Menubar} from 'primeng/menubar';
import {MenuItem} from 'primeng/api';

@Component({
  selector: 'app-menu',
  imports: [
    Menubar
  ],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {
  items: MenuItem[];

  ngOnInit(): void {
    this.carregarMenus();
  }

  private carregarMenus() {
    this.items = [
      {
        label: 'Página Inicial',
        icon: 'pi pi-home',
        routerLink: '/'
      },
      {
        label: 'Livros',
        icon: 'pi pi-book',
        routerLink: '/pages/livros'
      },
      {
        label: 'Autores',
        icon: 'pi pi-book',
        routerLink: '/pages/autores'
      },
      {
        label: 'Assuntos',
        icon: 'pi pi-book',
        routerLink: '/pages/assuntos'
      }
    ];
  }
}
