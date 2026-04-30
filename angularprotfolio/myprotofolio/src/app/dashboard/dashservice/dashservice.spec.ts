import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashservice } from './dashservice';

describe('Dashservice', () => {
  let component: Dashservice;
  let fixture: ComponentFixture<Dashservice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashservice],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashservice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
