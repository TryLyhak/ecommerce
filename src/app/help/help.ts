import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { PageHeader } from '../ui/page-header/page-header';

export type HelpTopic = 'faq' | 'returns' | 'privacy';

// The parts of each help page, in order. The texts are in public/i18n: help.<topic>.<part>.title / .text
export const HELP_PARTS: Record<HelpTopic, string[]> = {
  faq: ['pay', 'delivery', 'account', 'track', 'cancel', 'expired', 'points'],
  returns: ['problem', 'before', 'policy', 'cancel', 'refund'],
  privacy: ['keep', 'public', 'use', 'password', 'browser', 'choices'],
};

// One page for the three help topics: /faq, /returns and /privacy (the topic comes from the route)
@Component({
  selector: 'app-help',
  imports: [Breadcrumbs, PageHeader, RouterLink, TranslocoPipe],
  templateUrl: './help.html',
  styleUrl: './help.css',
})
export class Help {
  readonly topic = inject(ActivatedRoute).snapshot.data['topic'] as HelpTopic;
  readonly parts = HELP_PARTS;
  readonly topics: HelpTopic[] = ['faq', 'returns', 'privacy'];
}
