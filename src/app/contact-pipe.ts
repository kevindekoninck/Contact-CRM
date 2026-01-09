import { Pipe, PipeTransform } from '@angular/core';
import { Contacts } from './contact/models/contact.model';

const CONTACT_LABELS: Record<string, string> = {
  "ET": "Etudiant",
  "E": "Entreprise",
  "P": "Prof",
};

@Pipe({
  name: 'contactPipe',
  standalone: true
})
export class ContactPipe implements PipeTransform {

  transform(value: Contacts | string): string {
    if (typeof value === 'string') {
      return CONTACT_LABELS[value] ?? 'Inconnu';
    }

    return CONTACT_LABELS[value.categoryId] ?? 'Inconnu';
  }

}
