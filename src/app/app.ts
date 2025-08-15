import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { BookList } from './book-list/book-list';
import { BookItem } from './book-item/book-item';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookList,Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  public title = 'book-wishlist';
  books = [
    {id : 1, title : 'The Secret History',read : false},
    {id : 2, title : 'Powerless',read : true},
    {id : 3, title : 'Shatter Me',read : false},
    {id : 4, title : 'Beach Read',read : false},
    {id : 5, title : 'Happy Place',read : false}
  ]

  handleAdd(title : string){
    const newID = this.books.length + 1;
    this.books.push({id : newID, title : title, read : false});
  }

  handleDelete(id : number){
    this.books = this.books.filter(b => b.id !== id);
  }

  handleToggle(id : number){
    const book = this.books.find(b => b.id === id);
    if (book) book.read = !book.read;
  }
}
