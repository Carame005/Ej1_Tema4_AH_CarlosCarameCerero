import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { EarthService } from '../../services/earth.service';
import { Feature } from '../../model/earthquake.model';

@Component({
  standalone: true,
  selector: 'app-earth',
  templateUrl: './earth.page.html',
  imports: [CommonModule, IonicModule]
})
export class EarthPage {

  quake?: Feature;

  constructor(private earthService: EarthService) {}

  loadLastEarthquake() {
    this.earthService.getLastEarthquake().subscribe(data => {
      this.quake = data;
    });
  }
}
