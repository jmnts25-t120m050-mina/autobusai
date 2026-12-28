import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] });
  });

  it('should render the navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const links = [...element.querySelectorAll('.nav-link')].map((link) => link.textContent.trim());
    expect(links).toEqual(['Naujas autobusas', 'Autobusai', 'Vartotojas']);
    expect(element.querySelector('.btn-secondary')?.textContent).toContain('Prisijungti');
  });
});
