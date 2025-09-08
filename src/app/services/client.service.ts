import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {  Client, CreditCard } from '../models/client.models';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
      private apiUrl = `${environment.apiUrl}/users/`;

  constructor( private http : HttpClient) {
  }

  getAllClients(): Observable<any>{
    return this.http.get<any>(`${this.apiUrl}clients`);
  }

 
}