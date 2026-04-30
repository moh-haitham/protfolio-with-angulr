import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Iheaderfooter } from '../../../core/models/headerfooter.model';
import { HeaderfooterService } from '../../../core/service/headerfooter.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header  implements OnInit{

  HFLists!:Iheaderfooter[];


constructor(private _Headerfooterservice:HeaderfooterService,
 private _cdr:ChangeDetectorRef
){}
ngOnInit(){
this._Headerfooterservice.getHF().subscribe({
  next:(res)=>{
    this.HFLists=res;
    this._cdr.detectChanges();
  },error:(err)=>{
    console.log(err)
  }
})









}




}

