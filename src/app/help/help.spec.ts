import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { TranslocoTestingModule } from '@jsverse/transloco';
import en from '../../../public/i18n/en.json';
import km from '../../../public/i18n/km.json';
import { HELP_PARTS, Help, HelpTopic } from './help';

type Part = { title: string; text: string };

describe('Help pages', () => {
  const words = (element: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  const open = (topic: HelpTopic, lang: 'en' | 'km' = 'en') => {
    TestBed.configureTestingModule({
      imports: [
        Help,
        TranslocoTestingModule.forRoot({
          langs: { en, km },
          translocoConfig: { availableLangs: ['en', 'km'], defaultLang: lang },
          preloadLangs: true,
        }),
      ],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { snapshot: { data: { topic } } } }],
    });
    const fixture = TestBed.createComponent(Help);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  for (const topic of Object.keys(HELP_PARTS) as HelpTopic[]) {
    for (const [lang, all] of [['en', en], ['km', km]] as const) {
      it(`/${topic} shows every part in "${lang}", in order`, () => {
        const page = open(topic, lang);
        const texts = all.help[topic] as unknown as Record<string, Part> & { title: string };
        expect(words(page.querySelector('h1'))).toBe(texts.title);

        const sections = [...page.querySelectorAll('.help-body > section:not(.help-more)')];
        expect(sections.map((section) => [words(section.querySelector('h2')), words(section.querySelector('p'))])).toEqual(
          HELP_PARTS[topic].map((part) => [texts[part].title, texts[part].text]),
        );
        // A text in the file that no page shows would be forgotten
        const written = Object.keys(texts).filter((key) => key !== 'title' && key !== 'intro');
        expect(written.sort()).toEqual([...HELP_PARTS[topic]].sort());
      });
    }

    it(`/${topic}: "More help" links to the other two pages and to Contact`, () => {
      const links = [...open(topic).querySelectorAll('.help-more a')].map((link) => link.getAttribute('href'));
      const others = ['faq', 'returns', 'privacy'].filter((other) => other !== topic).map((other) => '/' + other);
      expect(links).toEqual([...others, '/contact']);
    });
  }

  // The pages quote buttons and labels of the shop: when a label changes, its quote must change too
  it('quotes the labels exactly as the shop shows them, in both languages', () => {
    for (const all of [en, km]) {
      const { faq, returns } = all.help;
      expect(faq.pay.text).toContain(`"${all.checkout.notAvailable}"`);
      expect(faq.delivery.text).toContain(`"${all.product.delivery.title}"`);
      expect(faq.track.text).toContain(`"${all.nav.trackOrder}"`);
      expect(faq.cancel.text).toContain(`"${all.orders.status.pending}"`);
      expect(faq.cancel.text).toContain(`"${all.orders.cancel}"`);
      expect(faq.points.text).toContain(`"${all.account.pointsLink}"`);
      expect(returns.problem.text).toContain(`"${all.footer.contactUs}"`);
      expect(returns.problem.text).toContain(`"${all.orders.title}"`);
      expect(returns.problem.text).toContain(`"${all.orders.return.ask}"`);
      expect(returns.before.text).toContain(`"${all.orders.return.status.approved}"`);
      expect(returns.before.text).toContain(`"${all.orders.return.status.refused}"`);
      expect(returns.refund.text).toContain(`"${all.orders.timeline.refundApproved}"`);
      expect(returns.refund.text).toContain(`"${all.orders.timeline.refunded}"`);
    }
  });

  it('promises only what the shop can do today', () => {
    const { faq, returns, privacy } = en.help;
    expect(returns.problem.text).toContain('text messages only'); // the chat has no picture upload
    expect(returns.problem.text).toContain('photos to our email address');
    expect(returns.before.text).toContain('does not mean that it is accepted');
    expect(returns.policy.text).toContain('within 7 days'); // the API's shop.return_days
    expect(km.help.returns.policy.text).toContain('7 ថ្ងៃ');
    expect(returns.policy.text).toContain('for the whole order'); // the shop has no partial refunds
    expect(privacy.choices.text).toContain('deactivating');
    expect(privacy.choices.text).not.toMatch(/delet|eras/i); // nothing in the shop deletes an account
    expect(faq.expired.text).toContain('15 minutes');
    expect(km.help.faq.expired.text).toContain('15');
  });
});
