import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Lista de Productos'); // 
  });

  it('should render the main title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('LISTA DE PRODUCTOS'); // 
  });

  it('should have products array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.productos).toBeDefined();
    expect(app.productos.length).toBe(4);
  });

  it('should add new product', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const initialLength = app.productos.length;
    
    app.nuevoProducto = 'Nuevo Producto Test';
    app.agregarProducto();
    
    expect(app.productos.length).toBe(initialLength + 1);
    expect(app.productos[app.productos.length - 1]).toBe('Nuevo Producto Test');
  });

  it('should have current date', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.currentDate).toBeDefined();
    expect(typeof app.currentDate).toBe('string');
  });
});