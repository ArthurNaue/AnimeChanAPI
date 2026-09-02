import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Quote } from '../models/quote';

@Injectable({
  providedIn: 'root',
})
export class AnimechanService {
  private readonly baseUrl = 'https://api.animechan.io/v1';

  constructor(private http: HttpClient) {}

  getRandomQuote(): Observable<Quote> {
    return this.http.get<Quote>(`${this.baseUrl}/quotes/random`);
  }

  getRandomQuoteByAnime(anime: string): Observable<Quote> {
    const params = new HttpParams().set('anime', anime.trim());
    return this.http.get<Quote>(`${this.baseUrl}/quotes/random`, { params });
  }
}
