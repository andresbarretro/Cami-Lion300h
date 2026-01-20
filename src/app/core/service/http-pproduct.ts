import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',

})
export class HttpPproduct {

  // private http = Inject(HttpClient);

 // mejor para la inyección de dependencias (clases)
  constructor( private httpClient: HttpClient) {}
     createProduct(productData: any) {
      return this.httpClient.post<any>('http://localhost:3000/api/v1/products', productData);

  }

}

