import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headerfooter } from './headerfooter';

describe('Headerfooter', () => {
  let component: Headerfooter;
  let fixture: ComponentFixture<Headerfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headerfooter],
    }).compileComponents();

    fixture = TestBed.createComponent(Headerfooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
