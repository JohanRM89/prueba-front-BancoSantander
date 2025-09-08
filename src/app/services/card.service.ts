import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { CreateCard } from '../models/cards.models';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  private apiUrl = `${environment.apiUrl}/card/`;

  constructor(private http: HttpClient) {}

  getNumber(num: number): Observable<any> {
    return this.http.get(`${this.apiUrl}${num}/number`);
  }

  createCard(data: CreateCard): Observable<any> {
    return this.http.post(`${this.apiUrl}create`, data);
  }
  getAllCards(): Observable<any> {
    return this.http.get(`${this.apiUrl}all`);
  }
  getCardsByClientId(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}user/${id}`);
  }
  blockCard(num: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${num}`);
  }
  descCard(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}enroll`, data);
  }
}
