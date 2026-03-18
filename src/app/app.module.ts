import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { VotosComponent } from './votos/votos.component';
import { FormularioComponent } from './formulario/formulario.component';
import { votosReducer } from './store/votos.reducer';

// Configuración de rutas con redirect y component
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },  // redirect
  { path: 'home', component: HomeComponent },            // component
  { path: 'votos', component: VotosComponent }           // component
];

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    VotosComponent,
    FormularioComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ votos: votosReducer })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
