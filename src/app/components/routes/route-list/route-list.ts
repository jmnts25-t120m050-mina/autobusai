import {
  Component,
  computed,
  ElementRef,
  inject,
  resource,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { BusRoute } from '../../../models/bus-route';
import { AuthService } from '../../../services/auth-service';
import { RouteService } from '../../../services/route-service';
import { toSearchable } from '../../../utils/text';
import { Spinner } from '../../shared/spinner';
import { RouteCard } from '../route-card/route-card';

@Component({
  imports: [FormField, RouteCard, Spinner],
  selector: 'app-route-list',
  templateUrl: './route-list.html',
})
export class RouteList {
  private readonly routeService = inject(RouteService);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly companyId = inject(AuthService).companyId;
  protected readonly routes = resource({ loader: () => this.routeService.getAll() });
  protected readonly search = form(signal(''));
  protected readonly deletedNumber = signal('');

  /** Maršrutai, kurių bent viena stotelė atitinka paieškos tekstą. */
  protected readonly filteredRoutes = computed(() => {
    const routes = this.routes.hasValue() ? this.routes.value() : [];
    const text = toSearchable(this.search().value());
    if (!text) return routes;
    return routes.filter((route) =>
      [...route.fwd, ...route.back].some((stop) => toSearchable(stop).includes(text)),
    );
  });

  protected onDeleted(deleted: BusRoute) {
    this.routes.update((routes) => routes?.filter((route) => route.id !== deleted.id));
    this.deletedNumber.set(deleted.route_number);
    // Ištrinta kortelė dingsta kartu su fokusu, todėl jį perkeliame.
    this.heading().nativeElement.focus();
  }
}
