import { APP_INITIALIZER,  NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TaskComponent } from './task/task.component';
import { HttpClientModule } from '@angular/common/http';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AvionComponent } from 'src/app/avion/avion.component'
import { AngularMaterialModule } from './angular-material.module';
import { FormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { EquipementComponent } from './equipement/equipement.component';
import { DemandeurComponent } from './demandeur/demandeur.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';  // For date functionality
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { HomeComponent } from './home/home.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FullCalendarModule } from '@fullcalendar/angular'; ; 
import { ServicesService } from './task/services.service';
import { ScheduleModule, RecurrenceEditorModule,DayService,WeekService,WorkWeekService,MonthService,MonthAgendaService } from '@syncfusion/ej2-angular-schedule';
import { AppareilComponent } from './appareil/appareil.component';
import { MethodeComponent } from './methode/methode.component';
import { ExecutionListComponent } from './execution-list/execution-list.component';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { ExecutionTaskComponent } from './execution-task/execution-task.component';
import { ParametreComponent } from './parametre/parametre.component';
import { PvComponent } from './pv/pv.component';
import { ManageAppareilComponent } from './manage-appareil/manage-appareil.component';
import { PlaningComponent } from './planing/planing.component';

import { BaseChartDirective } from 'ng2-charts';



function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: 'http://localhost:8080',
        realm: 'cnd-project',
        clientId: 'cnd-client'
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri:
          window.location.origin + '/assets/silent-check-sso.html'
      }
    });
}


@NgModule({
  declarations: [PlaningComponent,ManageAppareilComponent,ExecutionListComponent,PvComponent,HomeComponent ,ParametreComponent,EquipementComponent,AppComponent,MethodeComponent, TaskComponent ,DemandeurComponent,AvionComponent, EquipementComponent, DemandeurComponent,HomeComponent,AppareilComponent,ExecutionTaskComponent],
  imports: [CalendarModule.forRoot({
    provide: DateAdapter,
    useFactory: adapterFactory
  }),
  BrowserAnimationsModule,MatDatepickerModule,MatNativeDateModule,AppRoutingModule, 
   BrowserModule, KeycloakAngularModule,HttpClientModule,MatSelectModule,MatFormFieldModule,
   AngularMaterialModule,FormsModule,MatInputModule, ReactiveFormsModule, NgbModule,FullCalendarModule, ScheduleModule, RecurrenceEditorModule,BaseChartDirective],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService]
    },ServicesService,DayService,WeekService,WorkWeekService,MonthService,MonthAgendaService,
  ],
  
  bootstrap: [AppComponent],
  

})
export class AppModule {}