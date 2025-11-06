import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenLayerMap } from './open-layer-map';

describe('OpenLayerMap', () => {
  let component: OpenLayerMap;
  let fixture: ComponentFixture<OpenLayerMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenLayerMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenLayerMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
