import { Component, ViewEncapsulation } from '@angular/core';

// Loads the admin's shared CSS:
// - admin-shared.css: the new admin colours (.admin-new) and rules that many admin pages had
//   copied word for word (badges, error text, form grids...);
// - admin-list.css: the shared rules of the list pages (.admin-list: heading, filters, table,
//   pagination). It comes second, so it wins when two rules are equally specific.
//
// ViewEncapsulation.None makes these rules reach every admin page. Angular adds them when the
// admin layout appears and removes them again when you leave the admin area, so the shop
// never sees them. Every rule starts with ".admin-main", ".admin-new" or ".admin-list".
@Component({
  selector: 'app-admin-shared-styles',
  template: '',
  styleUrls: ['./admin-shared.css', './admin-list.css'],
  encapsulation: ViewEncapsulation.None,
})
export class AdminSharedStyles {}
