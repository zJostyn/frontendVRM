import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class OrderDetailComponent implements OnInit {
  @Input() orden: any; // Recibimos la orden completa

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() { }

  close() {
    this.modalCtrl.dismiss();
  }

  getShortId(id: any): string {
    if (!id) return '';
    return String(id).slice(-6).toUpperCase();
  }
}