import { inject, Service } from '@angular/core';
import { BusRoute, BusRouteFormModel } from '../models/bus-route';
import { toKey } from '../utils/text';
import { Database, DatabaseChanges } from './database';

type StoredRoute = Omit<BusRoute, 'id'>;

@Service()
export class RouteService {
  private readonly database = inject(Database);

  public async getAll(): Promise<BusRoute[]> {
    const routes = await this.database.get<Record<string, StoredRoute>>('routes');
    return Object.entries(routes ?? {})
      .map(([id, route]) => ({ ...route, id }))
      .sort((a, b) => a.route_number.localeCompare(b.route_number, 'lt', { numeric: true }));
  }

  public async get(id: string): Promise<BusRoute | null> {
    const route = await this.database.get<StoredRoute>('routes', id);
    return route && { ...route, id };
  }

  /** Ar numerį jau naudoja kitas maršrutas (ne ownId). */
  public async isNumberTaken(routeNumber: string, ownId = ''): Promise<boolean> {
    const existing = await this.database.get<string>('route_numbers', toKey(routeNumber.trim()));
    return existing !== null && existing !== ownId;
  }

  /** Sukuria naują maršrutą arba, jei perduotas previous, jį pakeičia. */
  public async save(form: BusRouteFormModel, company: string, previous?: BusRoute): Promise<void> {
    const id = previous?.id ?? crypto.randomUUID();
    const route: StoredRoute = {
      route_number: form.route_number.trim(),
      fwd: form.fwd.map((stop) => stop.trim()),
      back: form.back.map((stop) => stop.trim()),
      company,
    };
    const key = toKey(route.route_number);
    const changes: DatabaseChanges = {
      [`routes/${id}`]: route,
      [`route_numbers/${key}`]: id,
      [`companies/${company}/routes/${id}`]: true,
    };
    if (previous && toKey(previous.route_number) !== key) {
      changes[`route_numbers/${toKey(previous.route_number)}`] = null;
    }
    await this.database.update(changes);
  }

  public async delete(route: BusRoute): Promise<void> {
    await this.database.update({
      [`routes/${route.id}`]: null,
      [`route_numbers/${toKey(route.route_number)}`]: null,
      [`companies/${route.company}/routes/${route.id}`]: null,
    });
  }
}
