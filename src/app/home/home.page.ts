import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AlertController,
  IonicModule,
  ModalController,
  RefresherCustomEvent,
} from '@ionic/angular';
import { AnimechanService } from '../services/animechan.service';
import { Quote } from '../models/quote';
import { CardComponentComponent } from '../card-component/card-component.component';
import { QuoteModalComponent } from '../quote-modal/quote-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule, CardComponentComponent],
})
export class HomePage {
  quote?: Quote;
  anime = '';
  carregando = false;
  erro = '';
  historico: Quote[] = [];

  constructor(
    private animechanService: AnimechanService,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  ngOnInit(): void {
    this.buscarAleatoria();
  }

  buscarAleatoria(): void {
    this.carregando = true;
    this.erro = '';

    this.animechanService.getRandomQuote().subscribe({
      next: (quote) => this.definirQuote(quote),
      error: () => {
        this.carregando = false;
        this.erro = 'Não foi possível carregar uma frase. Tente novamente.';
        this.mostrarAlerta('Erro', this.erro);
      },
    });
  }

  buscarPorAnime(): void {
    if (!this.anime.trim()) {
      this.erro = 'Digite o nome de um anime.';
      this.mostrarAlerta('Atenção', this.erro);
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.animechanService.getRandomQuoteByAnime(this.anime).subscribe({
      next: (quote) => this.definirQuote(quote),
      error: () => {
        this.carregando = false;
        this.erro = 'Não encontrei uma frase para esse anime.';
        this.mostrarAlerta('Busca sem resultado', this.erro);
      },
    });
  }

  atualizar(event: RefresherCustomEvent): void {
    this.erro = '';

    this.animechanService.getRandomQuote().subscribe({
      next: (quote) => {
        this.definirQuote(quote);
        event.target.complete();
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Não foi possível atualizar a frase.';
        event.target.complete();
        this.mostrarAlerta('Erro ao atualizar', this.erro);
      },
    });
  }

  async selecionarQuote(quote: Quote): Promise<void> {
    this.quote = quote;

    const modal = await this.modalController.create({
      component: QuoteModalComponent,
      componentProps: { quote },
    });

    await modal.present();
  }

  async confirmarLimparHistorico(): Promise<void> {
    const alerta = await this.alertController.create({
      header: 'Limpar histórico?',
      message: 'As últimas frases serão removidas da lista.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Limpar',
          role: 'destructive',
          handler: () => {
            this.historico = this.quote ? [this.quote] : [];
          },
        },
      ],
    });

    await alerta.present();
  }

  private async mostrarAlerta(header: string, message: string): Promise<void> {
    const alerta = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });

    await alerta.present();
  }

  private definirQuote(quote: Quote): void {
    this.quote = quote;
    this.carregando = false;

    this.historico = [
      quote,
      ...this.historico.filter(
        (item) =>
          item.data.content !== quote.data.content ||
          item.data.character.id !== quote.data.character.id
      ),
    ].slice(0, 5);
  }
}
