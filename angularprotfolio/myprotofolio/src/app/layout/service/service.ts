import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Igall, Iserv } from '../../core/models/service.model';
import { ServiceService } from '../../core/service/service.service';


@Component({
  selector: 'app-service',
  imports: [],
  templateUrl: './service.html',
  styleUrl: './service.css',
})
export class Service implements OnInit {
ServiceLists!:Iserv[] ;
gallLists!:Igall[];

constructor(private _serviceservice : ServiceService ,
  private _cdr :ChangeDetectorRef){}

ngOnInit() {

this._serviceservice.getServices().subscribe({
next:(res)=>{
  this.ServiceLists=res;
  this._cdr.detectChanges();
},error:(err)=>{
  console.log(err)
}
})
this._serviceservice.getGall().subscribe({
next:(res)=>{
this.gallLists=res;
this._cdr.detectChanges();
},error:(err)=>{

  console.log(err);
}
})
}
}










