import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-error-alert',
  templateUrl: './error-alert.component.html',
  styleUrls: ['./error-alert.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ErrorAlertComponent implements OnInit {
  @Input() titulo: string = '';
  @Input() mensaje: string = '';

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {}

  cerrar() {
    this.modalCtrl.dismiss();
  }
}