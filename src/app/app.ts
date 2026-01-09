import { Component } from '@angular/core';
import { ContactForm } from './contact/contact-form/contact-form';
import { Contact } from './contact/contact/contact';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ContactForm,
    Contact,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App { }
