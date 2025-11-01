import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  const res = http.get('http://localhost:8080/hello');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has correct message': (r) => r.json('message') === 'Hello, world!',
    'response time < 300ms': (r) => r.timings.duration < 300,
  });

  sleep(0.5);
}