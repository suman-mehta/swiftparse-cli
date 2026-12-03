# SwiftParse CLI
Fast, Zero‑Dependency Data Parsing, Serialization & Scraping Utility

[![Node.js >=20](https://img.shields.io/badge/Node.js-%3E%3D20-brightgreen)](https://nodejs.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![Version 1.0.0](https://img.shields.io/badge/Version-1.0.0-lightgrey)](#)
[![Stars — —](https://img.shields.io/badge/Stars-—-yellow)](#)
[![Issues Open‑0](https://img.shields.io/badge/Issues-0-success)](#)

## Installation

```bash
git clone https://github.com/yourname/swiftparse-cli.git
cd swiftparse-cli
node src/index.js --help
```

## Quick Start

```bash
# Parse a JSON file
node src/index.js parse-json data.json

# Scrape a web page
node src/index.js scrape https://example.com
```

## Architecture

```mermaid
flowchart TD
    A["User invokes swiftparse"] --> B["Argument parser"]
    B --> C["parse-json branch"]
    B --> D["scrape branch"]
    C --> E["Read file & JSON.parse"]
    D --> F["HTTPS GET request"]
    E --> G["Pretty‑print JSON"]
    F --> G["Stream response to stdout"]
    G --> H["process.exit(0)"]
```

## Test Results

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# Subtest: parse-json command outputs formatted JSON
not ok 1 - parse-json command outputs formatted JSON
  ---
  duration_ms: 31.232361
  location: './test/index.test.js:12:1'
  failureType: 'testCodeFailure'
  error: |-
    Expected values to be strictly equal:
    
    1 !== 0
    
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected: 0
  actual: 1
  operator: 'strictEqual'
  stack: |-
    TestContext.<anonymous> (file://./test/index.test.js:17:10)
    async Test.run (node:internal/test_runner/test:797:9)
    async Test.processPendingSubtests (node:internal/test_runner/test:526:7)
  ...
1..1
# tests 1
# suites 0
# pass 0
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 75.170205
```

## License

MIT License (c) 2026 Suman Mehta