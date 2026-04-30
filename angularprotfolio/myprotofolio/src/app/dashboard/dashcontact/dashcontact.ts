import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';
import { Ibasics } from '../../core/models/contact.model';
import { ContactService } from '../../core/service/contact.service';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
@Component({
  selector: 'app-dashcontact',
  imports: [FormsModule],
  templateUrl: './dashcontact.html',
  styleUrl: './dashcontact.css',
})
export class Dashcontact implements OnInit {
 dashContacts!:Ibasics[];
  activeField:string='';
  successMsg: string = '';
  originalData!: Ibasics;
  constructor(private _ContactService:ContactService ,
    private _cdr:ChangeDetectorRef) {}
setFocus(fieldName:string){

        this.activeField =fieldName;
    }
    ngOnInit(){this._ContactService.getbasics().subscribe({
        next:(res)=>{
          this.dashContacts=res;
          this.originalData = { ...res[0] };
          this._cdr.detectChanges();
        },error:(err)=>{
          console.log(err)
        }

      })

    }

submitOne(form:NgForm){
      if(!this.activeField){
        alert('please select section to update')
        return;

      };
      this._ContactService.putbasics(this.dashContacts[0]._id,form.value).subscribe({
        next:(data)=>{this.successMsg ='edite done';
      setTimeout(() => this.successMsg = '', 1000);
    }
        ,
  error:(err)=>{this.successMsg = 'edite not done';
      setTimeout(() => this.successMsg = '', 3000);}
      });


    }

    submitall(form:NgForm){
      const item =this.dashContacts[0]
       const hasChanges =
  String(item.title_bs) !== String(this.originalData.title_bs) ||
  String(item.p_bs) !== String(this.originalData.p_bs) ||
  String(item.lc_bs) !== String(this.originalData.lc_bs)||
  String(item.email_bs) !== String(this.originalData.email_bs)||
  String(item.ph_bs) !== String(this.originalData.ph_bs)||
  String(item.fb_bs) !== String(this.originalData.fb_bs)||
  String(item.tw_bs) !== String(this.originalData.tw_bs)||
  String(item.in_bs) !== String(this.originalData.in_bs)||
  String(item.Li_bs) !== String(this.originalData.Li_bs);
  if (!hasChanges) {
    this.successMsg = 'لم يتم إجراء أي تغييرات';
    setTimeout(() => this.successMsg = '', 3000);
    return;
  }
      this._ContactService.putbasics(item._id,item).subscribe({
        next: (data)=>{
          {this.successMsg ='edite done';
      setTimeout(() => this.successMsg = '', 3000);
          };
        },
        error:(err)=>{this.successMsg = 'edite not done';
        setTimeout(() => this.successMsg = '', 3000);}


      });


    }
}
