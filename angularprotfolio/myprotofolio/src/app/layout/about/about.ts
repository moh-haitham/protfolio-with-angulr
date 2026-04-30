import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Iabout, Ifounder } from '../../core/models/about.model';
import { AboutService } from '../../core/service/about.service';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About  implements OnInit{
aboutDatas! : Iabout[];
aboutFounders! : Ifounder[];
constructor(private _aboutService: AboutService ,
  private _cdr:ChangeDetectorRef
){}

ngOnInit(){
  this._aboutService.getAboutData().subscribe({
    next:(res)=>{
      this.aboutDatas=res;
      this._cdr.detectChanges();
    },
    error:(err)=>{
console.log(err)


    }





  })

this._aboutService.getFounderData().subscribe({
    next:(res)=>{
      this.aboutFounders=res;
      this._cdr.detectChanges();
    },
    error:(err)=>{
console.log(err)



}
})

}
}



