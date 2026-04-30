import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProto} from '../models/proto.model';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class ProtoService {
constructor(private _http:HttpClient) {}

private apiURL = 'http://localhost:3000/home';

getHomeData() : Observable<IProto[]>{
  return this._http.get<IProto[]>(`${this.apiURL}/get-home`);
}
putHomeData( id:string , data:IProto ) :Observable<IProto>{
return this._http.put<IProto>(`${this.apiURL}/edite-home/${id}`,data)
}









}
