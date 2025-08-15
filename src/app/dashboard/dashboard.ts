import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  @Input() books: any[] = [];

  get totalBooks(): number {
    return this.books?.length || 0;
  }

  get readBooks(): number {
    return this.books?.filter(b => b && b.read).length || 0;
  }

  get unreadBooks(): number {
    return this.books?.filter(b => b && !b.read).length || 0;
  }
}
