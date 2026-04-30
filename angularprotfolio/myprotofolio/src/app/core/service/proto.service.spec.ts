import { TestBed } from '@angular/core/testing';

import { ProtoService } from './proto.service';

describe('ProtoService', () => {
  let service: ProtoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProtoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
