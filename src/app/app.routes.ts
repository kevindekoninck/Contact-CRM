import { Routes } from '@angular/router';
import { Contact } from './contact/contact/contact';
import { ContactForm } from './contact/contact-form/contact-form';
import { ContactDetailComponent } from './contact/contact-detail-component/contact-detail-component';
import { ContactFormComponent } from './contact/contact-form-component/contact-form-component';
import { CategoriesListComponent } from './contact/categories-list-component/categories-list-component';
import { CategoryFormComponent } from './contact/category-form-component/category-form-component';
import { CategoryContactsComponent } from './contact/category-contacts-component/category-contacts-component';
import { FavoritesComponent } from './contact/favorites-component/favorites-component';


export const routes: Routes = [
    { path: 'contacts', component: Contact },
    { path: 'contacts/new', component: ContactForm },
    { path: 'contacts/:id', component: ContactDetailComponent },
    { path: 'contacts/:id/edit', component: ContactFormComponent },
    { path: 'categories', component: CategoriesListComponent },
    { path: 'categories/new', component: CategoryFormComponent },
    { path: 'categories/:id', component: CategoryContactsComponent },
    { path: 'favorites', component: FavoritesComponent },


];
