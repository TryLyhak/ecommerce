import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';

// The contact page: a message form, the shop's address, phone and email, and a map.
// (The form does not send anything yet: there is no contact API.)
@Component({
  selector: 'app-contact',
  imports: [TranslocoPipe, PageHeader, Breadcrumbs],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {}
