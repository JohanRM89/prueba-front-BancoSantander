import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Client, CreditCard, StatusResponse } from '../../models/client.models';
import { ClientService } from '../../services/client.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CardService } from '../../services/card.service';
import { AlertService } from '../../utils/alerts/alerts';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  clients: Client[] = [];
  cards: CreditCard[] = [];

  showAddClientModal = false;
  showAddCardModal = false;
  selectedClient: Client | null = null;
  clientCardsCount: Record<string, number> = {};

  newClient = {
    name: '',
    username: '',
    password: '',
  };

  newCard = {
    cardHolderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardType: '' as 'credit' | 'debit' | '',
    balance: 0,
    creditLimit: 0,
  };

  constructor(
    private authService: AuthService,
    private clientService: ClientService,
    private router: Router,
    private cardService: CardService,
    private alertService: AlertService
  ) {}

  ngOnInit() {
    this.getAllUsers();
    this.getAllCards();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  openAddClientModal(): void {
    this.showAddClientModal = true;
    this.newClient = { name: '', username: '', password: '' };
  }

  closeAddClientModal(): void {
    this.showAddClientModal = false;
  }

  addClient(): void {
    this.authService.addClient(this.newClient).subscribe({
      next: (data: StatusResponse) => {
        if (data.status === 200) {
          this.getAllUsers();
        }
      },
      error: (err: any) => {
        this.alertService.showMessage('Error', err.error.message, 'error');
      },
    });
    this.closeAddClientModal();
  }

  openCardModal(client: Client): void {
    this.selectedClient = client;
    this.showAddCardModal = true;
    this.newCard = {
      cardHolderName: client.name,
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardType: '',
      balance: 0,
      creditLimit: 0,
    };
  }

  closeAddCardModal(): void {
    this.showAddCardModal = false;
    this.selectedClient = null;
  }

  addCard(): void {
    if (!this.selectedClient) return;
    const dataSend = {
      userId: this.selectedClient._id,
      productId: this.newCard.cardType === 'credit' ? '654321' : '123456',
      cardNumber: this.newCard.cardNumber,
      cardHolder: this.newCard.cardHolderName,
      balance: this.newCard.creditLimit,
      cvv: parseInt(this.newCard.cvv),
    };
    this.cardService.createCard(dataSend).subscribe({
      next: (value: StatusResponse) => {
        if (value.status === 200) {
          this.getAllCards();
          this.closeAddCardModal();
          this.alertService.showMessage('Guarado con éxito', 'Se gurado la información', 'success');
        }
      },
      error: (err: any) => {
        this.alertService.showMessage('Error', err.error.message, 'error');
      },
    });
  }

  formatCardNumber(event: any): void {
    let value = event.target.value.replace(/\s/g, '').replace(/\D/g, '');
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    event.target.value = value;
    this.newCard.cardNumber = value;
  }

  formatCardNumberPreview(cardNumber: string): string {
    if (!cardNumber) return '';
    const cleaned = cardNumber.replace(/\s/g, '');
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  updateCardPreview(): void {
    if (this.newCard.cardType !== '') {
      let id: number = 0;
      if (this.newCard.cardType === 'credit') {
        id = 654321;
      } else if (this.newCard.cardType === 'debit') {
        id = 123456;
      }
      this.cardService.getNumber(id).subscribe({
        next: (value: StatusResponse) => {
          this.newCard.cardNumber = value.data;
        },
        error: (err: any) => {
          this.alertService.showMessage('Error', err.error.message, 'error');
        },
      });
    }
  }
  getAllCards() {
    this.cardService.getAllCards().subscribe({
      next: (value: StatusResponse) => {
        if (value.status === 200) {
          this.cards = value.data;
        }
      },
    });
  }

  async toggleBlockCard(card: string) {
    const result = await this.alertService.showConfirm('¿Estás seguro?','', 'warning');

    if (result.isConfirmed) {
      this.cardService.blockCard(card).subscribe({
        next: (value: StatusResponse) => {
          if (value.status === 200) {
            this.alertService.showMessage('Actualizado', value.message, 'success');

            this.getAllCards();
          }
        },
        error: (err: any) => {
          this.alertService.showMessage('Error', err.error.message, 'error');
        },
      });
    }
  }

  async toggleActiveCard(card: string) {
    const result = await this.alertService.showConfirm('¿Estás seguro?','', 'warning');

    if (result.isConfirmed) {
      const sendData = {
        cardId: card,
      };
      this.cardService.descCard(sendData).subscribe({
        next: (value: StatusResponse) => {
          if (value.status === 200) {
            this.alertService.showMessage('Actualizado', value.message, 'success');
            this.getAllCards();
          }
        },
        error: (err: any) => {
          this.alertService.showMessage('Error', err.error.message, 'error');
        },
      });
    }
  }

  getAllUsers() {
    this.clientService.getAllClients().subscribe({
      next: (data: StatusResponse) => {
        if (data.status === 200) {
          this.clients = data.data;
        }
      },
    });
  }
}
