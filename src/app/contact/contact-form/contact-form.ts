import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';
import { Contacts } from '../models/contact.model';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.css']

})
export class ContactForm {

  newContact: Contacts = {
    id: uuidv4(),
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    categoryId: 'A',
    favorite: false,
    notes: '',
    createAt: new Date(),
    updateAt: new Date()
  };

  saveContact() {
    const storedContacts = localStorage.getItem('contacts');
    const contacts = storedContacts ? JSON.parse(storedContacts) : [];

    this.newContact.id = uuidv4();
    this.newContact.createAt = new Date();
    this.newContact.updateAt = new Date();

    contacts.push(this.newContact);

    localStorage.setItem('contacts', JSON.stringify(contacts));

    this.newContact = {
      id: uuidv4(),
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      categoryId: 'A',
      favorite: false,
      notes: '',
      createAt: new Date(),
      updateAt: new Date()
    };

    alert('Contact ajouté');
  }
}
