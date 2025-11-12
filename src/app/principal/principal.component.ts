import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SecundarioComponent } from '../secundario/secundario.component';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [RouterLink, SecundarioComponent], 
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.css'
})
export class PrincipalComponent {}