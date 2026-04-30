import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashcontact } from './dashcontact';

describe('Dashcontact', () => {
  let component: Dashcontact;
  let fixture: ComponentFixture<Dashcontact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashcontact],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashcontact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
