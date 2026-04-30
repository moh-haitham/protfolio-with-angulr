import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { HeaderfooterService } from '../../../core/service/headerfooter.service';
import { Iheaderfooter } from '../../../core/models/headerfooter.model';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
    HFList!:Iheaderfooter[];


constructor(private _Headerfooterservice:HeaderfooterService,
 private _cdr:ChangeDetectorRef
){}
ngOnInit(){
this._Headerfooterservice.getHF().subscribe({
  next:(res)=>{
    this.HFList=res;
    this._cdr.detectChanges();
  },error:(err)=>{
    console.log(err)
  }
})

}
}
