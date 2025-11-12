import { Routes } from '@angular/router';
import { PrincipalComponent } from './principal/principal.component';
import { SecundarioComponent } from './secundario/secundario.component';

export const routes: Routes = [
    { path: '', component: PrincipalComponent },
    { path: 'navegacion-hijo', component: SecundarioComponent },
    { path: '**', redirectTo: '' }
];
