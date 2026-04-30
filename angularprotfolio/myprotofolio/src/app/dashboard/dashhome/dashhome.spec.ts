import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashhome } from './dashhome';

describe('Dashhome', () => {
  let component: Dashhome;
  let fixture: ComponentFixture<Dashhome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashhome],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashhome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
