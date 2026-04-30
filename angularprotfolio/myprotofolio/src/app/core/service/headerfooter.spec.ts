import { TestBed } from '@angular/core/testing';

import { Headerfooter } from './headerfooter';

describe('Headerfooter', () => {
  let service: Headerfooter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Headerfooter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
