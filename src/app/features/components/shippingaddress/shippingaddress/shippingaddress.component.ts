import { OrderService } from './../../../services/order/order.service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth/auth.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CartService } from '../../../services/cart/cart.service';

@Component({
  selector: 'app-shippingaddress',
  imports: [ReactiveFormsModule , TranslatePipe],
  templateUrl: './shippingaddress.component.html',
  styleUrl: './shippingaddress.component.scss',
})
export class ShippingaddressComponent {
  activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  router: Router = inject(Router)
  authService: AuthService = inject(AuthService);
  // cartService: CartService = inject(CartService);
  fb: FormBuilder = inject(FormBuilder)
  orderService: OrderService = inject(OrderService)
  shippingAddressForm: FormGroup = this.fb.group({
    details: [null, [Validators.required, Validators.minLength(10)]],
    phone: [null, [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: [null, [Validators.required, Validators.minLength(4)]]
  })


  submitShippingAddressForm() {

    if (this.shippingAddressForm.valid) {
      this.activatedRoute.params.subscribe(data => {
        this.orderService.createCashOrder(data['id'], this.shippingAddressForm.value).subscribe(res => {
         console.log(this.authService.decodeUserData());
         
          this.router.navigate(['allorders',this.authService.decodeUserData().id])
        })
      })
      
    }

    console.log(this.shippingAddressForm.value);

  }

  submitShippingAddressFormOnline(){
    
    if(this.shippingAddressForm.valid){
      this.activatedRoute.paramMap.subscribe({
        next: data => {
          this.orderService.checkOut(data.get('id')! , this.shippingAddressForm.value).subscribe({
            next: res => {
              window.open(res.session.url,'_self')
            }
          })
        }
      })
    }
  }

}
