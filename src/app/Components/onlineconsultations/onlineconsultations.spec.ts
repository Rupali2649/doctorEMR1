import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Onlineconsultations } from './onlineconsultations';

describe('Onlineconsultations', () => {
  let component: Onlineconsultations;
  let fixture: ComponentFixture<Onlineconsultations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Onlineconsultations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Onlineconsultations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
