import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RenderService } from '../../services/render.service';

@Component({
  standalone: true,
  selector: 'app-render',
  templateUrl: './render.page.html',
  imports: [CommonModule, IonicModule]
})
export class RenderPage {

  usuarios: any[] = [];

  constructor(private renderService: RenderService) {}

  loadData() {
    this.renderService.getUsuarios().subscribe(res => {
      this.usuarios = res;
    });
  }
}
