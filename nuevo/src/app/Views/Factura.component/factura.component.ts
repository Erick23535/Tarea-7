import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common'; // solo si llegas a usar *ngFor

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [NgFor],
  templateUrl: './factura.component.html',
  styleUrls: ['./factura.component.css']
})
export class FacturaComponent implements OnInit {

  nombre: string = '';
  apellido: string = '';
  email: string = '';
  estado: string = '';
  fecha: string = '';

  ngOnInit(): void {

    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.nombre = usuario.nombre || 'Desconocido';
    this.apellido = usuario.apellido || '';
    this.email = usuario.email || '';
    this.estado = usuario.activo ? 'Usuario Activo' : 'Usuario Inactivo';
    this.fecha = new Date().toLocaleDateString();
  }

  imprimir(): void {
    window.print();
  }
}


