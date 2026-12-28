export interface BusRoute {
  id: string;
  route_number: string;
  fwd: string[];
  back: string[];
  company: string;
}

export type BusRouteFormModel = Pick<BusRoute, 'route_number' | 'fwd' | 'back'>;

export const emptyRoute = (): BusRouteFormModel => ({
  route_number: '',
  fwd: ['', ''],
  back: ['', ''],
});
