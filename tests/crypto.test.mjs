import assert from "node:assert/strict";
import { affineProcess } from "../src/utils/affine.js";
import { enigmaProcess } from "../src/utils/enigma.js";
import { hillProcess } from "../src/utils/hill.js";
import { playfairProcess } from "../src/utils/playfair.js";
import { vigenereProcess } from "../src/utils/vigenere.js";

const enigmaConfig = {
  selectedRotors: ["I", "II", "III"],
  positions: "AAA",
  rings: "AAA",
  plugboard: "",
  reflectorKey: "B",
};

const affinePlaintext = "Hello, World!";
const affineCiphertext = affineProcess(affinePlaintext, 7, -87);
assert.equal(affineProcess(affineCiphertext, 7, -87, true), affinePlaintext);

const vigenerePlaintext = "ATTACKATDAWN";
const vigenereCiphertext = vigenereProcess(vigenerePlaintext, "LEMON");
assert.equal(vigenereCiphertext, "LXFOPVEFRNHR");
assert.equal(vigenereProcess(vigenereCiphertext, "LEMON", "standard", true), vigenerePlaintext);

const hillCiphertext = hillProcess("HELP", [[3, 3], [2, 5]]);
assert.equal(hillProcess(hillCiphertext, [[3, 3], [2, 5]], "decrypt"), "HELP");

const playfairCiphertext = playfairProcess("HIDETHEGOLD", "PLAYFAIR EXAMPLE");
assert.equal(playfairCiphertext, "BMODZBXDNAGE");
assert.equal(playfairProcess(playfairCiphertext, "PLAYFAIR EXAMPLE", "decrypt"), "HIDETHEGOLDX");

const enigmaCiphertext = enigmaProcess("HELLOWORLD", enigmaConfig);
assert.equal(enigmaProcess(enigmaCiphertext, enigmaConfig), "HELLOWORLD");

console.log("Crypto calculation tests passed.");
