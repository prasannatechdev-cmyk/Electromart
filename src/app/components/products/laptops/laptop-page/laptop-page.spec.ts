import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaptopPage } from './laptop-page';

describe('LaptopPage', () => {
  let component: LaptopPage;
  let fixture: ComponentFixture<LaptopPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaptopPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaptopPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
