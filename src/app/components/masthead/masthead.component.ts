import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-masthead',
  imports: [
    RouterModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './masthead.component.html',
  styleUrl: './masthead.component.css'
})
export class MastheadComponent {
}
