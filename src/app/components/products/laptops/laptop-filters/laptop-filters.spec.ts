import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaptopFilters } from './laptop-filters';

describe('LaptopFilters', () => {
  let component: LaptopFilters;
  let fixture: ComponentFixture<LaptopFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaptopFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaptopFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
