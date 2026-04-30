import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Iheaderfooter } from '../../core/models/headerfooter.model';
import { HeaderfooterService } from '../../core/service/headerfooter';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-headerfooter',
  imports: [FormsModule],
  templateUrl: './headerfooter.html',
  styleUrl: './headerfooter.css',
})
export class Headerfooter implements OnInit {
  dashHFs!:Iheaderfooter[];
  activeField:string='';
  successMsg: string = '';
  originalData!: Iheaderfooter;

  constructor(private _HeaderfooterService:HeaderfooterService
    , private _cdr:ChangeDetectorRef){}

     setFocus(fieldName:string){

        this.activeField =fieldName;
    }


    ngOnInit() {

       this._HeaderfooterService.getHF().subscribe({
        next:(res)=>{
          this.dashHFs=res;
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
      this._HeaderfooterService.putHF(this.dashHFs[0]._id,form.value).subscribe({
        next:(data)=>{this.successMsg ='edite done';
      setTimeout(() => this.successMsg = '', 1000);
    }
        ,
  error:(err)=>{this.successMsg = 'edite not done';
      setTimeout(() => this.successMsg = '', 3000);}
      });


    }

    submitall(form:NgForm){
      const item =this.dashHFs[0]
       const hasChanges =
  String(item.icon_header) !== String(this.originalData.icon_header) ||
  String(item.btn_header) !== String(this.originalData.btn_header) ||
  String(item.P_footer) !== String(this.originalData.P_footer);
  if (!hasChanges) {
    this.successMsg = 'لم يتم إجراء أي تغييرات';
    setTimeout(() => this.successMsg = '', 3000);
    return;
  }
      this._HeaderfooterService.putHF(item._id,item).subscribe({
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








