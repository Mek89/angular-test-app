import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MastheadComponent } from './components/masthead/masthead.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MastheadComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aldi-test');
}
