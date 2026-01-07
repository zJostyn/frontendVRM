import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-alert',
  templateUrl: './success-alert.component.html',
  styleUrls: ['./success-alert.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class SuccessAlertComponent implements OnInit {
  @Input() titulo: string = '';
  @Input() mensaje: string = '';
  @Input() textoBoton: string = '';

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {}

  cerrar() {
    this.modalCtrl.dismiss();
  }
}