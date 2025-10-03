import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addpatientdetails } from './addpatientdetails';

describe('Addpatientdetails', () => {
  let component: Addpatientdetails;
  let fixture: ComponentFixture<Addpatientdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addpatientdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addpatientdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
