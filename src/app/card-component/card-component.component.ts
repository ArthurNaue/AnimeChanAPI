import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Quote } from '../models/quote';

@Component({
  selector: 'app-card-component',
  templateUrl: './card-component.component.html',
  styleUrls: ['./card-component.component.scss'],
  imports: [CommonModule, IonicModule],
})
export class CardComponentComponent {
  @Input() quote?: Quote;
  @Output() selecionar = new EventEmitter<Quote>();

  selecionarQuote(quote: Quote): void {
    this.selecionar.emit(quote);
  }
}
