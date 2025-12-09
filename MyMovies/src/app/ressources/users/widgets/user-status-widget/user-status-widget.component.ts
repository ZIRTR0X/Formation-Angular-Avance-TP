import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-status-widget',
  imports: [],
  template: `<p>Statut : {{ status() }}</p>`,
  styleUrl: './user-status-widget.component.css',
})
export class UserStatusWidgetComponent {
  status = input.required<string>();
}
