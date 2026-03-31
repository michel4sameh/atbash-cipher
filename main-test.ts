import { encode, decode } from './main';

function assertEqual(actual: string, expected: string, testName: string): void {
  if (actual !== expected) {
    console.log(`FAIL: ${testName}`);
    console.log(`  expected: ${expected}`);
    console.log(`  actual:   ${actual}`);
  } else {
    console.log(`PASS: ${testName}`);
  }
}

assertEqual(encode("abc"), "expected result here", "encode simple letters");
assertEqual(decode("expected result here"), "abc", "decode simple letters");