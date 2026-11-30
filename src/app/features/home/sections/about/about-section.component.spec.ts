import { TestBed } from '@angular/core/testing';

import { MOCK_HOSPITAL_DATA } from '../../../../../testing/hospital-data.mock';
import { AboutSectionComponent } from './about-section.component';

describe('AboutSectionComponent', () => {
  it('renders the introduction, features and stats', async () => {
    const fixture = TestBed.createComponent(AboutSectionComponent);
    fixture.componentRef.setInput('content', MOCK_HOSPITAL_DATA.about);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h2')?.textContent).toBe(MOCK_HOSPITAL_DATA.about.title);
    expect(element.querySelectorAll('.feature-list li').length).toBe(2);
    const stats = Array.from(element.querySelectorAll('.stat')).map((stat) => stat.textContent);
    expect(stats).toEqual(['10+Years of Experience', '15+Expert ENT Specialists']);
  });
});
