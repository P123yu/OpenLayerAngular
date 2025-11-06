import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import { fromLonLat } from 'ol/proj';
import { OSM } from 'ol/source';

@Component({
  selector: 'app-open-layer-map',
  imports: [],
  templateUrl: './open-layer-map.html',
  styleUrl: './open-layer-map.scss',
})
export class OpenLayerMap implements AfterViewInit {

  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;
  map!: Map;

  ngAfterViewInit(): void {
    this.map = new Map({
      target: this.mapContainer.nativeElement, // attach map to HTML element
      layers: [
        new TileLayer({
          source: new OSM(), // base map layer
        }),
      ],
      view: new View({
        center: fromLonLat([77.5946, 12.9716]), // (lon, lat) -> Bengaluru, India
        zoom: 8,
      }),
    });
  }

}
