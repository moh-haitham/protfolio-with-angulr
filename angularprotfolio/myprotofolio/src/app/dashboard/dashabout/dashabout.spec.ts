import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashabout } from './dashabout';

describe('Dashabout', () => {
  let component: Dashabout;
  let fixture: ComponentFixture<Dashabout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashabout],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashabout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
