import { Component, computed, signal } from '@angular/core';



type product ={
  id:number,
  name:string,
  price:number,
  quantity:number,
  img:string
};


@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

  products = signal<product[]>([
    { id : 1 , name : "xbox" , price : 1000 , quantity : 0 , img : "xbox.jpg"},
    { id : 2 , name : "Headphones" , price : 100 , quantity : 0 , img : "headphone.jpg"},
    { id : 3 , name : "Keyboard" , price : 50 , quantity : 0 , img : "keyboard.jpg"},
    { id : 4 , name : "Mouse" , price : 30 , quantity : 0 , img : "mouse.jpg"},
  ])


  totalItems = computed(()=>{
    return this.products().reduce((total , product) =>{
      return total + product.quantity
    } , 0)
  })

  totalPrice = computed(() => {
    return this.products().reduce((total , product) =>{
      return total + (product.quantity * product.price)
    },0 )
  })

  AddProduct(productId:number){
    this.products.update((val)=>{
      return val.map((product) => {
        if(product.id == productId){
          product.quantity++
          return product;
        }else{
          return product;
        }
      })
    })
  }

  removeProduct(productId:number){
    this.products.update((val)=>{
      return val.map((product) => {
        if(product.id == productId && product.quantity>0){
          product.quantity--
          return product;
        }else{
          return product;
        }
      })
    })
  }

}
