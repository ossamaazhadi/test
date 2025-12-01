import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-acces-restreint',
  standalone: true,
  imports: [],
  templateUrl: './acces-restreint.component.html',
  styleUrl: './acces-restreint.component.css'
})
export class AccesRestreintComponent {
  errorUrl: string;
  
  constructor(private router: Router) {
    this.errorUrl = this.router.url;
  }
}
