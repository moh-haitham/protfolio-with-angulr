import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { ProtoService } from '../../core/service/proto.service';
import { IProto } from '../../core/models/proto.model';

@Component({
  selector: 'app-proto',
  imports: [RouterLink],
  templateUrl: './proto.html',
  styleUrl: './proto.css',
})
export class Proto implements OnInit {
  protoDatas!: IProto[] ;

  constructor(private _protoService: ProtoService ,
    private _cdr:ChangeDetectorRef){}

  ngOnInit(){

    this._protoService.getHomeData().subscribe({
      next:(res)=>{
        this.protoDatas= res;
        this._cdr.detectChanges();
      },
      error:(err)=>{
        console.log(err);
      }

  })
}
}
