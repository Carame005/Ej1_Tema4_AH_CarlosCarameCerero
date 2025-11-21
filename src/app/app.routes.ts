import { Routes } from '@angular/router';
import { EarthPage } from './pages/earth/earth.page';
import { RenderPage } from './pages/render/render.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'earth',
    pathMatch: 'full'
  },
  {
    path: 'earth',
    component: EarthPage
  },
  {
    path: 'render',
    component: RenderPage
  }
];
