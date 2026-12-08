import { TestBed } from '@angular/core/testing';
import { Servei1 } from './servei1';

describe('Servei1', () => {
  let service: Servei1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servei1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
