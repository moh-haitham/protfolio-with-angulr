import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { IProto } from '../../core/models/proto.model';

import { ProtoService } from '../../core/service/proto.service';

import { FormsModule, NgForm } from '@angular/forms';

import { formatDate } from '@angular/common';



@Component({

  selector: 'app-dashhome',

  imports: [FormsModule],

  templateUrl: './dashhome.html',

  styleUrl: './dashhome.css',

})

export class Dashhome  implements OnInit{



  dashHomes!:IProto[];

  activeField:string='' //ده اللي هيعرف انا فين

    successMsg: string = '';

    originalData!: IProto;

  constructor( private _protoService:ProtoService ,

    private _cdr:ChangeDetectorRef){}



    setFocus(fieldName:string){



        this.activeField =fieldName;

    }







    ngOnInit(){

      this._protoService.getHomeData().subscribe({

        next:(res)=>{

          this.dashHomes=res;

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

      this._protoService.putHomeData(this.dashHomes[0]._id,form.value).subscribe({

        next:(data)=>{this.successMsg ='edite done';

      setTimeout(() => this.successMsg = '', 1000);

    },

  error:(err)=>{this.successMsg = 'edite not done';

      setTimeout(() => this.successMsg = '', 3000);}

      });





    }



    submitall(form:NgForm){

        const item =this.dashHomes[0]

        const hasChanges =

  String(item.title_home) !== String(this.originalData.title_home) ||

  String(item.p_home) !== String(this.originalData.p_home) ||

  String(item.btn_Service) !== String(this.originalData.btn_Service)||

  String(item.btn_About) !== String(this.originalData.btn_About);

  if (!hasChanges) {

    this.successMsg = 'لم يتم إجراء أي تغييرات';

    setTimeout(() => this.successMsg = '', 3000);

    return;

  }

      this._protoService.putHomeData(item._id,item).subscribe({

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
