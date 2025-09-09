import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MontlySummaryComponent } from './montly-summary.component';

describe('MontlySummaryComponent', () => {
  let component: MontlySummaryComponent;
  let fixture: ComponentFixture<MontlySummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MontlySummaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MontlySummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
