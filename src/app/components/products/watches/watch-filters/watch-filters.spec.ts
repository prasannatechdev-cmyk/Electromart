import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchFilters } from './watch-filters';

describe('WatchFilters', () => {
  let component: WatchFilters;
  let fixture: ComponentFixture<WatchFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WatchFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
