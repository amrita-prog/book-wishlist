import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'book-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-item.html',
  styleUrl: './book-item.css'
})
export class BookItem {
  @Input() book: any;
  @Output() delete = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();

}
