import { Routes } from '@angular/router';
import { Proto } from './layout/proto/proto';
import { Service } from './layout/service/service';
import { Contact } from './layout/contact/contact';
import { About } from './layout/about/about';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { Admin } from './dashboard/admin/admin';
import { Dashcontact } from './dashboard/dashcontact/dashcontact';
import { Dashabout } from './dashboard/dashabout/dashabout';
import { Dashservice } from './dashboard/dashservice/dashservice';
import { Dashhome } from './dashboard/dashhome/dashhome';
import { Headerfooter } from './dashboard/headerfooter/headerfooter';

export const routes: Routes = [
{path:'',component:Layout,children:[
  {path:'',redirectTo:"proto",pathMatch:"full"},
{path:"proto",component:Proto},
{path:"service",component:Service},
{path:"contact",component:Contact},
{path:"about",component:About}
]},
{path:'dashboard',component:Dashboard,children:[
  {path:'',redirectTo:"proto",pathMatch:"full"},
  {path:"admin",component:Admin},
  {path:"dashservice",component:Dashservice},
  {path:"dashcontact",component:Dashcontact},
  {path:"dashabout",component:Dashabout},
  {path:"dashhome",component:Dashhome},
  {path:'headefooter',component:Headerfooter}
]},
{path:'**',redirectTo:"proto",pathMatch:"full" }

];
