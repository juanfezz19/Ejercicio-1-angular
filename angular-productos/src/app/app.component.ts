import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title: string = 'Lista de Productos';
  today = new Date();
  currentDate: string = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  totalProductos: number = 4;
  productosDisponibles: number = 4;
  totalCategorias: number = 3;
  nuevoProducto: string = '';
  categoriaSeleccionada: string = '';

  productos: string[] = [
    "Asus ROG Strix - Laptop Gamer",
    "Razer Viper V3 - Mouse Inalámbrico", 
    "Aula F75 Pro - Teclado Mecánico",
    "Monitor LG 30'' Ultrawide"
  ];

  agregarProducto() {
    if (this.nuevoProducto.trim()) {
      this.productos.push(this.nuevoProducto);
      this.totalProductos = this.productos.length;
      this.nuevoProducto = '';
    }
  }
}