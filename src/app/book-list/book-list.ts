import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookItem } from '../book-item/book-item';

@Component({
  selector: 'book-list',
  standalone: true,
  imports: [CommonModule,FormsModule,BookItem],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList {
  @Input() books : any[] = [];
  @Output() onAdd = new EventEmitter<string>();
  @Output() onDelete = new EventEmitter<number>();
  @Output() onToggle = new EventEmitter<number>();

  newBook = '';

  addBook(){
    if (this.newBook.trim()){
      this.onAdd.emit(this.newBook.trim());
      this.newBook = '';
    }
  }
}
