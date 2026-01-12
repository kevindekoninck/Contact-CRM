import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { v4 as uuidv4 } from "uuid";
import { Contacts } from '../models/contact.model';
import { ContactPipe } from '../../contact-pipe';


@Component({
  selector: 'app-contact',
  imports: [DatePipe, ContactPipe],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {

  Contact: Contacts = {
    id: 'uuidv4',
    firstName: 'Kévin',
    lastName: 'De Koninck',
    email: 'test@test.com',
    phone: '06 12 01 01 23',
    company: 'Pas encore',
    jobTitle: 'Pas encore',
    categoryId: 'E',
    favorite: false,
    notes: 'test',
    createAt: new Date(),
    updateAt: new Date(),
  }

}

