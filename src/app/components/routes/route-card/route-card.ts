import { Component, inject, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusRoute } from '../../../models/bus-route';
import { RouteService } from '../../../services/route-service';
import { errorMessage } from '../../../utils/errors';
import { Spinner } from '../../shared/spinner';

@Component({
  imports: [RouterLink, Spinner],
  selector: 'app-route-card',
  templateUrl: './route-card.html',
})
export class RouteCard {
  private readonly routeService = inject(RouteService);

  public readonly route = input.required<BusRoute>();
  /** Ar vartotojas dirba įmonėje, kuriai priklauso maršrutas. */
  public readonly editable = input(false);
  public readonly deleted = output<BusRoute>();

  protected readonly deleting = signal(false);
  protected readonly error = signal('');

  protected async delete() {
    this.error.set('');
    this.deleting.set(true);
    try {
      await this.routeService.delete(this.route());
      this.deleted.emit(this.route());
    } catch (error) {
      this.error.set(errorMessage(error));
      this.deleting.set(false);
    }
  }
}
