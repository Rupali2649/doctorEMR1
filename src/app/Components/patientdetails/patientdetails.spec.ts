import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Patientdetails } from './patientdetails';

describe('Patientdetails', () => {
  let component: Patientdetails;
  let fixture: ComponentFixture<Patientdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Patientdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Patientdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
