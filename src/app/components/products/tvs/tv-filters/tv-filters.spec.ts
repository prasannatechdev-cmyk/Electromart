import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TvFilters } from './tv-filters';

describe('TvFilters', () => {
  let component: TvFilters;
  let fixture: ComponentFixture<TvFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TvFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TvFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
