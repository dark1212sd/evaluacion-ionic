import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necesario para capturar datos de inputs
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonInput, IonTextarea, IonButton, IonIcon,
  ToastController // Herramienta para crear notificaciones nativas
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { send, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  // ¡No olvides agregar FormsModule aquí abajo!
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonInput, IonTextarea, IonButton, IonIcon,
    FormsModule
  ],
})
export class Tab3Page {

  // Objeto que almacenará en tiempo real lo que el usuario escriba
  datosFormulario = {
    nombre: '',
    email: '',
    mensaje: ''
  };

  // Inyectamos el ToastController en el constructor
  constructor(private toastController: ToastController) {
    addIcons({ send, checkmarkCircleOutline });
  }

  // Cambiamos la función a 'async' porque el Toast requiere una pequeña animación de carga
  async enviarMensaje() {
    // 1. Mostramos en consola los datos reales que capturamos
    console.log("Enviando datos al servidor:", this.datosFormulario);

    // 2. Creamos y mostramos la notificación Toast
    const toast = await this.toastController.create({
      message: `¡Gracias ${this.datosFormulario.nombre}! Tu mensaje ha sido enviado.`,
      duration: 3000, // Desaparece en 3 segundos
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // 3. Limpiamos el formulario después de enviar
    this.datosFormulario = { nombre: '', email: '', mensaje: '' };
  }
}
