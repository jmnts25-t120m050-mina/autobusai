import { TestBed } from '@angular/core/testing';
import { BusRoute } from '../models/bus-route';
import { Database, DatabaseChanges } from './database';
import { RouteService } from './route-service';

describe('RouteService', () => {
  const stops = ['Stotis', 'Centras'];
  const route: BusRoute = { id: 'r1', route_number: '1A', fwd: stops, back: stops, company: 'c1' };
  const update = vi.fn<(changes: DatabaseChanges) => Promise<void>>();
  const get = vi.fn<(...path: string[]) => Promise<unknown>>();
  let service: RouteService;

  beforeEach(() => {
    update.mockReset().mockResolvedValue();
    get.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: Database, useValue: { update, get } }],
    });
    service = TestBed.inject(RouteService);
  });

  it('should release the old number when it changes', async () => {
    await service.save(
      { route_number: ' 2B ', fwd: [' Stotis ', 'Centras'], back: stops },
      'c1',
      route,
    );
    expect(update).toHaveBeenCalledWith({
      'routes/r1': { route_number: '2B', fwd: stops, back: stops, company: 'c1' },
      'route_numbers/2b': 'r1',
      'route_numbers/1a': null,
      'companies/c1/routes/r1': true,
    });
  });

  it('should keep the number when only its case changes', async () => {
    await service.save({ route_number: '1a', fwd: stops, back: stops }, 'c1', route);
    expect(update.mock.calls[0][0]['route_numbers/1a']).toBe('r1');
  });

  it('should delete the route together with its references', async () => {
    await service.delete(route);
    expect(update).toHaveBeenCalledWith({
      'routes/r1': null,
      'route_numbers/1a': null,
      'companies/c1/routes/r1': null,
    });
  });

  it('should treat the own number as free', async () => {
    get.mockResolvedValue('r1');
    expect(await service.isNumberTaken('1A', 'r1')).toBe(false);
    expect(await service.isNumberTaken('1A')).toBe(true);
  });
});
