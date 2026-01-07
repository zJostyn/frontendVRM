import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-confirm-alert',
  templateUrl: './confirm-alert.component.html',
  styleUrls: ['./confirm-alert.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ConfirmAlertComponent implements OnInit {
  // Recibimos los textos como parámetros
  @Input() titulo: string = '';
  @Input() mensaje: string = '';
  @Input() textoConfirmar: string = '';

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {}

  cancelar() {
    // Cerramos el modal sin devolver nada (o devolviendo false)
    this.modalCtrl.dismiss(false);
  }

  confirmar() {
    // Cerramos el modal devolviendo 'true' para indicar que se aceptó
    this.modalCtrl.dismiss(true);
  }
}