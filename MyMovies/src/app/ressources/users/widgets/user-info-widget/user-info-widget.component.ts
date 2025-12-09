import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-info-widget',
  imports: [],
  template: `<p>{{ name() }} — {{ email() }}</p>`,
  styleUrl: './user-info-widget.component.css',
})
export class UserInfoWidgetComponent {
  name = input.required<string>();
  email = input.required<string>();
}
