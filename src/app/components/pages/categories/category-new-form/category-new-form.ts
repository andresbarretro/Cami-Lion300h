import { HttpCategory } from './../../../../core/service/http-category';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-category-new-form',
  imports: [ReactiveFormsModule],
  templateUrl: './category-new-form.html',
  styleUrl: './category-new-form.css',
})
export class CategoryNewForm {
  //Se define la estructura del formulario
  formdata!: FormGroup;

  constructor(private httpCategory: HttpCategory) {

    //Inicialización del formulario
    this.formdata = new FormGroup({
      //Definición de controles del formulario
      nombre: new FormControl('', [Validators.required]),
      descripcion: new FormControl('', [Validators.required]),
    });
  }

  onSubmit(){

    this.httpCategory.createCategory(this.formdata.value).subscribe({
     // esta accion se ejecuta cuando se recibe una respuesta exitosa
      next: (data) => {

        console.log('Categoria creada exitosamente', data);
      },
      // esta accion se ejecuta cuando ocurre un error
      error: (err) => {
        console.error('Error al crear la categoria', err);
      },
      // esta accion se ejecuta al finalizar la solicitud, independientemente de si fue exitosa o no
      complete:() => {
        this.formdata.reset();
      }
    });

  }
}
