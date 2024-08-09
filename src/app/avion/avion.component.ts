import { Component, OnInit } from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Component({
  selector: 'app-avion',
  templateUrl: './avion.component.html',
  styleUrls: ['./avion.component.css']
})
export class AvionComponent implements OnInit {
  public  avions : any;
  constructor(private http : HttpClient) {
    

}  ngOnInit(): void {
  this.http.get("http://localhost:8089/avion/avions").subscribe({
    next : data => {
      this.avions = data;
    },
    error : err => {
      console.log(err);
    }
  })
}
}
