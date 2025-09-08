export interface Client {
  createdAt: string;
  isActive: boolean;
  role: string;
  updatedAt: string;
  username: string;
  __v: number;
  _id: string;
  name: string;
}
export interface CreditCard {
  _id: string;
  cardNumber: string;
  productId: string;
  cardHolder: string;
  balance: number;
  isActive: boolean;
  isBlocked: boolean;
  currency: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  expirationDate: string;
  __v: number;
}

export interface AddClient {
  name: string;
  username: string;
  password: string;
}

export interface StatusResponse{
    status:number,
    message:string,
    data:any | any[]
}
