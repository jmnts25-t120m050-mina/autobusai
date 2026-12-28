import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BusRoute } from '../../../models/bus-route';
import { AuthService } from '../../../services/auth-service';
import { RouteService } from '../../../services/route-service';
import { RouteList } from './route-list';

describe('RouteList', () => {
  const routes: BusRoute[] = [
    {
      id: 'a',
      route_number: '1',
      fwd: ['Stotis', 'Centras'],
      back: ['Centras', 'Stotis'],
      company: 'c1',
    },
    {
      id: 'b',
      route_number: '2',
      fwd: ['Žirmūnai', 'Centras'],
      back: ['Centras', 'Oro uostas'],
      company: 'c2',
    },
  ];
  let fixture: ComponentFixture<RouteList>;
  let element: HTMLElement;

  const titles = () =>
    [...element.querySelectorAll('.card-title')].map((title) => title.textContent.trim());

  async function search(text: string) {
    const input = element.querySelector<HTMLInputElement>('#search')!;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [RouteList],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { companyId: signal('c1') } },
        { provide: RouteService, useValue: { getAll: async () => routes } },
      ],
    });
    fixture = TestBed.createComponent(RouteList);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should filter by stops in both directions', async () => {
    expect(titles()).toEqual(['1', '2']);
    await search('zirm');
    expect(titles()).toEqual(['2']);
    await search('ORO');
    expect(titles()).toEqual(['2']);
    await search('centr');
    expect(titles()).toEqual(['1', '2']);
    await search('nėra');
    expect(titles()).toEqual([]);
    expect(element.textContent).toContain('Maršrutų nerasta');
  });

  it('should show edit and delete only for own company routes', () => {
    const cards = [...element.querySelectorAll('app-route-card')];
    expect(cards.map((card) => card.querySelectorAll('.btn').length)).toEqual([2, 0]);
  });
});
