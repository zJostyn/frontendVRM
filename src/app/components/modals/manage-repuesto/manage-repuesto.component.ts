import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RepuestosService } from 'src/app/services/repuestos.service';

@Component({
  selector: 'app-manage-repuesto',
  templateUrl: './manage-repuesto.component.html',
  styleUrls: ['./manage-repuesto.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class ManageRepuestoComponent implements OnInit {
  @Input() repuesto: any; // Si viene, es modo EDICIÓN. Si es null, es CREACIÓN.
  form: FormGroup;
  isEditMode = false;

  constructor(
    private modalCtrl: ModalController,
    private fb: FormBuilder,
    private repuestoService: RepuestosService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      categoria: ['Motor', Validators.required],
      precio: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      imagen: ['']
    });
  }

  ngOnInit() {
    if (this.repuesto) {
      this.isEditMode = true;
      this.form.patchValue(this.repuesto);
    }
  }

  cerrar() {
    this.modalCtrl.dismiss();
  }

  guardar() {
    if (this.form.invalid) return;

    if (this.isEditMode) {
      // ACTUALIZAR
      this.repuestoService.updateRepuesto(this.repuesto._id, this.form.value).subscribe({
        next: () => this.modalCtrl.dismiss({ reload: true }), // Avisamos que recargue
        error: (e) => console.error(e)
      });
    } else {
      // CREAR
      this.repuestoService.createRepuesto(this.form.value).subscribe({
        next: () => this.modalCtrl.dismiss({ reload: true }),
        error: (e) => console.error(e)
      });
    }
  }
}