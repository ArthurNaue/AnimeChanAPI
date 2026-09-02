import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { Quote } from '../models/quote';

@Component({
  selector: 'app-quote-modal',
  templateUrl: './quote-modal.component.html',
  styleUrls: ['./quote-modal.component.scss'],
  imports: [CommonModule, IonicModule],
})
export class QuoteModalComponent {
  @Input() quote?: Quote;

  constructor(private modalController: ModalController) {}

  fechar(): void {
    this.modalController.dismiss();
  }
}
