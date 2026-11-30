import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_HOSPITAL_DATA } from '../../../testing/hospital-data.mock';
import { NAV_LINKS } from '../../core/constants/navigation';
import { HospitalData } from '../../core/models/hospital.model';
import { HospitalDataService } from '../../core/services/hospital-data.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;
  const data = signal<HospitalData | undefined>(MOCK_HOSPITAL_DATA);

  const toggler = () => element.querySelector<HTMLButtonElement>('.navbar-toggler')!;
  const menu = () => element.querySelector<HTMLElement>('#primary-nav')!;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideRouter([]),
        {
          provide: HospitalDataService,
          useValue: { data, hospitalName: signal(MOCK_HOSPITAL_DATA.name) },
        },
      ],
    });
    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    document.body.querySelectorAll('section[data-test]').forEach((section) => section.remove());
  });

  it('shows the hospital name and tagline', () => {
    const brand = element.querySelector('.navbar-brand')!.textContent;

    expect(brand).toContain('Arvind ENT Hospitals');
    expect(brand).toContain('Ear · Nose · Throat');
  });

  it('renders a link to each home page section', () => {
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('.nav-link'));

    expect(links.map((link) => link.textContent?.trim())).toEqual(
      NAV_LINKS.map((link) => link.label),
    );
    expect(links[1].getAttribute('href')).toBe('/#about');
  });

  it('toggles the mobile menu and closes it when a link is clicked', async () => {
    expect(menu().classList).not.toContain('show');

    toggler().click();
    await fixture.whenStable();
    expect(menu().classList).toContain('show');
    expect(toggler().getAttribute('aria-expanded')).toBe('true');

    element.querySelector<HTMLAnchorElement>('.nav-link')!.click();
    await fixture.whenStable();
    expect(menu().classList).not.toContain('show');
    expect(toggler().getAttribute('aria-expanded')).toBe('false');
  });

  it('highlights the nav link of the section scrolled into view', async () => {
    for (const [id, offsetTop] of [
      ['home', 0],
      ['services', 400],
    ] as const) {
      const section = document.createElement('section');
      section.id = id;
      section.dataset['test'] = '';
      Object.defineProperty(section, 'offsetTop', { value: offsetTop });
      document.body.appendChild(section);
    }

    Object.defineProperty(window, 'scrollY', { value: 350, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();

    const active = element.querySelector('.nav-link.active');
    expect(active?.textContent?.trim()).toBe('Services');
    expect(active?.getAttribute('aria-current')).toBe('true');
  });
});
