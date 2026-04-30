import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Proto } from './proto/proto';
import { Service } from './service/service';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Header } from "./shared/header/header";
import { Footer } from "./shared/footer/footer";

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Proto, Service, Contact, About, Header, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
