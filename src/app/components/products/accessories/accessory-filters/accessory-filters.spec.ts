import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessoryFilters } from './accessory-filters';

describe('AccessoryFilters', () => {
  let component: AccessoryFilters;
  let fixture: ComponentFixture<AccessoryFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessoryFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccessoryFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
