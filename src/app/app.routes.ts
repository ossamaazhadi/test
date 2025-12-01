import { Routes } from '@angular/router';
import { AccesRestreintComponent } from './acces-restreint/acces-restreint.component';
import { AccueilComponent } from './composant/accueil/accueil.component';
import { POneComponent } from './composant/p-one/p-one.component';
import { PTwoComponent } from './composant/p-two/p-two.component';
import { PThreeComponent } from './composant/p-three/p-three.component';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'K8ioIlDVSQ7MAaIFIhFJC'
      },
      {
        path: 'acces-restreint', component: AccesRestreintComponent
      },
      {
        path: '', component: AccueilComponent,
        children: [
          {
            path: 'K8ioIlDVSQ7MAaIFIhFJC',
            component: POneComponent,
          },
          {
            path: 'whyr8TkHxKEMbCrOh5ndV',
            component: PTwoComponent,
          }
          ,
          {
            path: 'OM8wl1RN5KH0Nn5rXwdtd',
            component: PThreeComponent,
          }
        ]
      },
      {
        path: '**',
        redirectTo: 'K8ioIlDVSQ7MAaIFIhFJC',
        pathMatch: 'full'
      },
];
