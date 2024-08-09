import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AvionComponent } from './avion/avion.component';
import { AuthGuard } from './guards/authentification.guard';

const routes: Routes = [
  {path : "avions", component : AvionComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
