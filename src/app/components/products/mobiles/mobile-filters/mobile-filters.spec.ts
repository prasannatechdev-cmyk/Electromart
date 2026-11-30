import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileFilters } from './mobile-filters';

describe('MobileFilters', () => {
  let component: MobileFilters;
  let fixture: ComponentFixture<MobileFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MobileFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
