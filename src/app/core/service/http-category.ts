import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpCategory {
  constructor( private httpClient: HttpClient) {}

    getAllcategories() {
      return this.httpClient.get<any>(' http://localhost:3000/api/v1/categorias');
    }

    createCategory(categoryData: any) {
      return this.httpClient.post<any>('http://localhost:3000/api/v1/categorias', categoryData);
    }
  }
