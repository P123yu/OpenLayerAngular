import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OpenLayerMap } from "./open-layer-map/open-layer-map";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, OpenLayerMap],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('openlayer-project');
}
