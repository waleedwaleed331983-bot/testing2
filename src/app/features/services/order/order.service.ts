import {  ShippingAddress } from './../../../shared/models/order';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environment/environment';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class OrderService {  
  http: HttpClient = inject(HttpClient)

  createCashOrder(cartId: string, data: ShippingAddress): Observable<any> {
    return this.http.post(`${environment.baseUrl}/api/v1/orders/${cartId}`, {
      shippingAddress: data
    }
    )
  }

  checkOut(cartId: string, data: ShippingAddress): Observable<any> {
    return this.http.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${environment.domain}`,
      {
        shippingAddress: data
      },
      {
        headers: {
          token: localStorage.getItem('userToken')!
        }
      }
    )
  }

  

}
