import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-manage-user',
  templateUrl: './manage-user.component.html',
  styleUrls: ['./manage-user.component.scss'], // Asegúrate de crear estilos si quieres
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]
})
export class ManageUserComponent implements OnInit {
  @Input() user: any = null; // Si llega null es Crear, si llega objeto es Editar

  datos = {
    nombre: '',
    email: '',
    password: '',
    role: 'cliente'
  };

  constructor(
    private modalCtrl: ModalController,
    private usersService: UsersService
  ) { }

  ngOnInit() {
    if (this.user) {
      // Cargar datos existentes (excepto password)
      this.datos = { ...this.user, password: '' };
    }
  }

  cerrar() {
    this.modalCtrl.dismiss();
  }

  guardar() {
    // Si editamos y la password está vacía, la quitamos para no enviarla
    if (this.user && !this.datos.password) {
      delete (this.datos as any).password;
    }

    const peticion = this.user 
      ? this.usersService.update(this.user._id, this.datos)
      : this.usersService.create(this.datos);

    peticion.subscribe({
      next: (res) => {
        this.modalCtrl.dismiss({ reload: true });
      },
      error: (e) => console.error(e) // Aquí podrías mostrar un Toast de error
    });
  }
}