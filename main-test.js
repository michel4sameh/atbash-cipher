//import { encode, decode } from './main';
import { encode, decode } from './main.js';
function assertEqual(actual, expected, testName) {
    if (actual === expected) {
        console.log(`PASS: ${testName}`);
    }
    else {
        console.log(`FAIL: ${testName}`);
        console.log(`  expected: "${expected}"`);
        console.log(`  actual:   "${actual}"`);
    }
}
function runTests() {
    assertEqual(encode("Truth is fiction."), "gifgs rhurx grlm", "encode Truth is fiction.");
    assertEqual(encode("Testing,1 2 3, testing."), "gvhgr mt123 gvhgr mt", "encode Testing,1 2 3, testing.");
    assertEqual(encode("OMG"), "lnt", "encode OMG");
    assertEqual(decode("lnt"), "omg", "decode lnt");
    const original = "example text 123";
    const encoded = encode(original);
    const decoded = decode(encoded);
    console.log("round trip result:", decoded);
}
runTests();
