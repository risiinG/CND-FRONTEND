  import { NgModule } from '@angular/core';
  import { RouterModule, Routes } from '@angular/router';
  import { AvionComponent } from './avion/avion.component';
  import { AuthGuard } from './guards/authentification.guard';
  import { TaskComponent } from './task/task.component';
  import { EquipementComponent } from './equipement/equipement.component';
  import { ExecutionTaskComponent } from './execution-task/execution-task.component';
import { HomeComponent } from './home/home.component';
import { AppareilComponent } from './appareil/appareil.component';
import { AppComponent } from './app.component';
import { MethodeComponent } from './methode/methode.component';
import { DemandeurComponent } from './demandeur/demandeur.component';
import { ParametreComponent } from './parametre/parametre.component';
import { PvComponent } from './pv/pv.component';
import { ExecutionListComponent } from './execution-list/execution-list.component';
import { ManageAppareilComponent } from './manage-appareil/manage-appareil.component';
import { PlaningComponent } from './planing/planing.component';
const routes: Routes = [
  {path : "avions", component : AvionComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN',]}},
  {path : "equipements", component : EquipementComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : "tasks", component : TaskComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  
  {path : "tasks", component : TaskComponent, canActivate : [AuthGuard], data :{ roles :['INSPECTEUR']}},
  
  {path : "appareils", component : AppareilComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : "demandeurs", component : DemandeurComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : "methodes", component : MethodeComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : "parametres", component : ParametreComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : "executions", component : ExecutionListComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : 'manageapp', component : ManageAppareilComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path : 'planings', component : PlaningComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}},
  {path: '', component: HomeComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']} }, 
  { path: 'pv/:id', component: PvComponent },
  {path : "workorder", component : ExecutionTaskComponent, canActivate : [AuthGuard], data :{ roles :['ADMIN']}}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
