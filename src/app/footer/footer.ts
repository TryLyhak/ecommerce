import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ShopMenu } from '../services/shop-menu.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  // The header loads the menu; the footer shows the same links
  readonly menu = inject(ShopMenu);
  readonly currentYear = new Date().getFullYear();
}
