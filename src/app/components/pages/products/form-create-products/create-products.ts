import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpCategory } from '../../../../core/service/http-category';
import { HttpPproduct } from '../../../../core/service/http-pproduct';


@Component({
  selector: 'app-create-products',
  imports: [ReactiveFormsModule,],
  templateUrl: './create-products.html',
  styleUrl: './create-products.css',
})
export class Products {

  categorias:any[]=[];
  formData!: FormGroup
  types: string[] = ['Camisetas',"Mugs","Gorras","Personalizados"];

  constructor(private httpCategory:HttpCategory,
    private httpProducts:HttpPproduct
  ) {
    // Definido el formulario y sus controles aquí
    this.formData = new FormGroup({
      nombre: new FormControl('',[ Validators.required, Validators.minLength(3)]),
      descripcion: new FormControl('',),
      precio: new FormControl('', [Validators.required, Validators.min(0)]),
      categoria: new FormControl('', [Validators.required]),
      stock: new FormControl(0, [Validators.required, Validators.min(1)]),
      estado: new FormControl(true),
    });

  }
  onSubmit() {
    console.log(this.formData.value);
    this.httpProducts.createProduct(this.formData.value).subscribe({
      next: (data) => {
        console.log('Producto creado exitosamente', data);
      },
      error: (err) => {
        console.error('Error al crear el producto', err);
      },
      complete: () => {
        this.onReset();
      }
    });
  }

  onReset() {
    this.formData.setValue({
      nombre: '',
      descripcion: '',
      precio: '',
      categoria: '',
      stock: '',
      estado: true
    });
  }

  ngOnInit(): void {

    this.httpCategory.getAllcategories().subscribe({
      next: (data: any) => {
        console.log(data);
        this.categorias = data.categorias;
      },
      error: (err) => {
        console.error('Error al obtener las categorias', err);
      },
      complete: () => {
        console.log('Solicitud de categorias completada');
      }
    });
  }
}
