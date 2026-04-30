import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Proto } from './proto';

describe('Proto', () => {
  let component: Proto;
  let fixture: ComponentFixture<Proto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Proto],
    }).compileComponents();

    fixture = TestBed.createComponent(Proto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
