// =========================================
// LA VISTA DE LA PERSONA: "LOS OJOS Y LAS MANOS"
// =========================================
// Este archivo se encarga exclusivamente de mirar la pantalla (el HTML)
// y saber dónde están las cajitas de texto y los botones de la "Ventanita emergente".
// No hace cálculos, solo lee lo que el usuario escribe o muestra cosas en pantalla.
import { I_vPersona } from "../interfaces/I_vPersona.js";

declare var bootstrap: any;

export default class Cl_vPersona implements I_vPersona {
  // Aquí declaramos las variables que representarán a cada elemento de la pantalla
  private inNombre: HTMLInputElement;
  private inSexo: HTMLSelectElement;
  private inEdad: HTMLInputElement;
  private inPeso: HTMLInputElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;
  private modal: any;

  // El "Constructor" se ejecuta al iniciar. Su trabajo es ir al archivo HTML (la pantalla)
  // y buscar cada elemento por su "ID" para conectarlos con este archivo.
  constructor() {
    // Busca la cajita donde escriben el nombre
    this.inNombre = document.getElementById("persona_inNombre") as HTMLInputElement;

    // Busca la lista desplegable del sexo
    this.inSexo = document.getElementById("persona_inSexo") as HTMLSelectElement;

    // Busca la cajita donde escriben la edad
    this.inEdad = document.getElementById("persona_inEdad") as HTMLInputElement;

    // Busca la cajita donde escriben el peso
    this.inPeso = document.getElementById("persona_inPeso") as HTMLInputElement;

    // Busca el botón gris de cancelar
    this.btCancelar = document.getElementById("persona_btCancelar") as HTMLButtonElement;

    // Busca el botón verde de aceptar
    this.btAceptar = document.getElementById("persona_btAceptar") as HTMLButtonElement;

    // Inicializar modal con Bootstrap
    const elementoModal = document.getElementById("persona");
    this.modal = new bootstrap.Modal(elementoModal);
  }

  // =========================================
  // LEER Y ESCRIBIR EN LA PANTALLA
  // =========================================

  // Si alguien pregunta "get nombre", leemos qué texto hay en la cajita del nombre
  get nombre(): string {
    return this.inNombre.value;
  }
  // Si queremos escribir algo en la cajita del nombre ("set nombre")
  set nombre(nombre: string) {
    this.inNombre.value = nombre;
  }

  // Lo mismo para el sexo...
  get sexo(): string {
    return this.inSexo.value;
  }
  set sexo(sexo: string) {
    this.inSexo.value = sexo;
  }

  // Y lo mismo para la edad. Nota que al leer (get) lo convertimos en un número (parseInt)
  set edad(edad: number) {
    this.inEdad.value = `${edad}`;
  }
  get edad(): number {
    return parseInt(this.inEdad.value);
  }

  set peso(peso: number) {
    this.inPeso.value = `${peso}`;
  }
  get peso(): number {
    return parseInt(this.inPeso.value);
  }

  // =========================================
  // MOSTRAR Y OCULTAR LA VENTANA
  // =========================================

  // Esta función llama a la API de Bootstrap para mostrar la ventana
  mostrar(): void {
    // Limpiamos los campos al abrir si fuera necesario (opcional)
    this.modal.show();
  }

  // Esta función llama a la API de Bootstrap para ocultar la ventana
  ocultar(): void {
    this.modal.hide();
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }
}
