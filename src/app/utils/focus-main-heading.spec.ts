import { focusMainHeading } from './focus-main-heading';

describe('focusMainHeading (after Logout)', () => {
  let main: HTMLElement;

  beforeEach(() => {
    jasmine.clock().install();
    (document.activeElement as HTMLElement | null)?.blur();
    main = document.createElement('main');
    document.body.appendChild(main);
  });

  afterEach(() => {
    main.remove();
    jasmine.clock().uninstall();
  });

  it('waits for the page heading to arrive, then focuses it', () => {
    focusMainHeading();
    main.innerHTML = '<h1>Thoughtful finds</h1>'; // the home page finished loading
    jasmine.clock().tick(100);

    const heading = main.querySelector('h1')!;
    expect(document.activeElement).toBe(heading);
    expect(heading.getAttribute('tabindex')).toBe('-1');
  });

  it('uses <main> when the page has no heading after 3 seconds', () => {
    focusMainHeading();
    jasmine.clock().tick(3100);

    expect(document.activeElement).toBe(main);
  });

  it('leaves the focus alone when the visitor already moved on', () => {
    focusMainHeading();
    const link = document.createElement('a');
    link.href = '/cart';
    document.body.appendChild(link);
    link.focus(); // pressed Tab while the page was loading
    main.innerHTML = '<h1>Thoughtful finds</h1>';
    jasmine.clock().tick(200);

    expect(document.activeElement).toBe(link);
    link.remove();
  });
});
