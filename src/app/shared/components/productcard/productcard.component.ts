import { AllProductsResponse } from './../../models/Iproduct';
import { CheckplateformService } from './../../services/checkplateform/checkplateform.service';
import { Component, ElementRef, inject, Input, input, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
import { Product } from '../../models/Iproduct';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../features/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/services/wishlist/wishlist.service';
import { TranslatePipe } from '@ngx-translate/core';
import { ProductService } from '../../../features/services/product/product.service';
import { ProductData } from '../../models/Iproductpage/iproductpage';
import { WishData } from '../../models/Iwish';

@Component({
  selector: 'app-productcard',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './productcard.component.html',
  styleUrl: './productcard.component.scss',
})
export class ProductcardComponent implements OnInit {
  productService: ProductService = inject(ProductService)
  checkplateformService: CheckplateformService = inject(CheckplateformService)
  isInWishList = input<boolean>(false);
  @ViewChild('i') i!: ElementRef;

  wishList: WishlistService = inject(WishlistService);
  toaster = inject(ToastrService)
  product = input<Product>({} as Product);
  cartService: CartService = inject(CartService);
  addProductToCart(productId: string) {
    this.cartService.addProductToCart(productId).subscribe((res) => {
      console.log(res);
      this.toaster.success(res.message, '', {
        timeOut: 3000,
        progressBar: true,
        positionClass: 'toast-bottom-right',
      })
      this.cartService.NumOfCartItems.next(res.numOfCartItems);

    })
  }

  hello(){
    console.log(this.isInWishList());
  }

  addProductToWish(id: string) {
    if( this.isInWishList() ){
      this.wishList.removeProductFromWishList(id).subscribe(res=>{
        console.log(res);
      })
    }
    this.wishList.addProductToWishList(id).subscribe(res => {
      this.i.nativeElement.classList.add('text-red-500')
    })
  }


  ngOnInit(): void {

  }
}
