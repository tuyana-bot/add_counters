#!/usr/bin/node
import { readFileSync, writeFileSync } from 'fs';
//iconst path = require('path');


// Parse CLI arguments
const inputPath = process.argv[2];
const outputPath = process.argv[3];

// Show help if needed
if (!inputPath || !outputPath || inputPath === '--help' || inputPath === '-h') {
    console.log(`
Usage: node addCountersToFasta.js <input.fasta> <output.fasta>

This script adds a unique counter to each FASTA header (lines starting with '>').

Example:
  >sequenceA  →  >sequenceA_1
  >sequenceB  →  >sequenceB_2

Arguments:
  <input.fasta>   Path to the input FASTA file
  <output.fasta>  Path to save the modified output
`);
    process.exit(0);
}

// Read input file
const input = readFileSync(inputPath, 'utf8');
const lines = input.split('\n');

let counter = 1;
const result = lines.map(line => {
  if (line.startsWith('>')) {
    const parts = line.split(' ');
    parts[0] = parts[0] + `_${counter++}`;
    return parts.join(' ');
  }
  return line;
});

// Write output file
writeFileSync(outputPath, result.join('\n'), 'utf8');
console.log(`✅ Done. Output written to: ${outputPath}`);
