import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonAvatar, IonList, IonItem, IonIcon, IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, locationOutline, codeSlashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, IonList, IonItem, IonIcon, IonLabel]
})
export class Tab2Page {
  constructor() {
    // Registramos los íconos que usaste en tu HTML
    addIcons({ mailOutline, locationOutline, codeSlashOutline });
  }
}
