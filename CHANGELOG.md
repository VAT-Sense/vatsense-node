# Changelog

## [0.7.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.6.1...v0.7.0) (2026-11-30)


### Features

* confirmations lookup and confirmation_number on validate ([#18](https://github.com/VAT-Sense/vatsense-node/issues/18)) ([d2b0929](https://github.com/VAT-Sense/vatsense-node/commit/d2b092971b49a7b9f3b892331e0583be8a9b847a))

## [0.6.1](https://github.com/VAT-Sense/vatsense-node/compare/v0.6.0...v0.6.1) (2026-11-30)


### Bug Fixes

* **batches:** read list rows from batches and result rows from results ([#16](https://github.com/VAT-Sense/vatsense-node/issues/16)) ([758428d](https://github.com/VAT-Sense/vatsense-node/commit/758428db99bd1a8ae06ad08e9d8d40a919d4016a))

## [0.6.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.5.0...v0.6.0) (2026-11-22)


### Features

* **api:** batches, consultation_optional, confirmation_number and webhook signatures ([#14](https://github.com/VAT-Sense/vatsense-node/issues/14)) ([9cedbef](https://github.com/VAT-Sense/vatsense-node/commit/9cedbeffd6043e587fb8b871125e7f763feae1f0))

## [0.5.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.4.1...v0.5.0) (2026-11-05)


### Features

* **api:** company matching, provinces filter, Idempotency-Key and credit notes ([#12](https://github.com/VAT-Sense/vatsense-node/issues/12)) ([787574f](https://github.com/VAT-Sense/vatsense-node/commit/787574f2e318ec13990aae52daaa6a5cf8892cbe))

## 0.4.1 (2026-09-04)

Full Changelog: [v0.4.0...v0.4.1](https://github.com/VAT-Sense/vatsense-node/compare/v0.4.0...v0.4.1)

## 0.4.0 (2026-07-18)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.3.0...v0.4.0)

### Features

* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([3b47933](https://github.com/VAT-Sense/vatsense-node/commit/3b47933ea5c910255870be0e6aa56d74f52a3dd8))

## 0.3.0 (2026-07-12)

Full Changelog: [v0.2.2...v0.3.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.2.2...v0.3.0)

### Features

* **api:** api update ([6bca528](https://github.com/VAT-Sense/vatsense-node/commit/6bca528b990bc1458dd28f6c2958b3cd397018a7))

## 0.2.2 (2026-07-11)

Full Changelog: [v0.2.1...v0.2.2](https://github.com/VAT-Sense/vatsense-node/compare/v0.2.1...v0.2.2)

### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([c507c2a](https://github.com/VAT-Sense/vatsense-node/commit/c507c2a96de16c18f9d9c94ee186435b61afdb69))
* **client:** send content-type header for requests with an omitted optional body ([4773bdf](https://github.com/VAT-Sense/vatsense-node/commit/4773bdf147c71cca21f3e966727f11b9c5969066))

## 0.2.1 (2026-05-19)

Full Changelog: [v0.2.0...v0.2.1](https://github.com/VAT-Sense/vatsense-node/compare/v0.2.0...v0.2.1)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([5274b08](https://github.com/VAT-Sense/vatsense-node/commit/5274b08a61f5d36c7804dc8f8714032cebad923f))


### Chores

* redact api-key headers in debug logs ([23bd0ce](https://github.com/VAT-Sense/vatsense-node/commit/23bd0cedacb6af956e8744cf66a392debb339575))
* **tests:** remove redundant File import ([be28c4f](https://github.com/VAT-Sense/vatsense-node/commit/be28c4f7d85248fa5d8b89ceaf23597311aa28ac))

## 0.2.0 (2026-05-01)

Full Changelog: [v0.1.1...v0.2.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.1.1...v0.2.0)

### Features

* support setting headers via env ([2734374](https://github.com/VAT-Sense/vatsense-node/commit/2734374a3f34f2257dbc134f2cd101f15280a5eb))


### Chores

* **format:** run eslint and prettier separately ([e9d127c](https://github.com/VAT-Sense/vatsense-node/commit/e9d127c2ab767a9886f9c8e770b97e9800e0df00))
* **formatter:** run prettier and eslint separately ([cb74804](https://github.com/VAT-Sense/vatsense-node/commit/cb74804c408e47b688d3e4dccac49b7477d09486))
* **internal:** codegen related update ([b215a57](https://github.com/VAT-Sense/vatsense-node/commit/b215a5758ae626465ae9aa97524405252a6a6ace))
* **internal:** codegen related update ([da26aca](https://github.com/VAT-Sense/vatsense-node/commit/da26acab4db9785c74652b38c6aa0673984a5c77))
* **internal:** more robust bootstrap script ([7c9f2fe](https://github.com/VAT-Sense/vatsense-node/commit/7c9f2fec404604fbb3fac01a31e332fd151d8f47))

## 0.1.1 (2026-03-25)

Full Changelog: [v0.1.0...v0.1.1](https://github.com/VAT-Sense/vatsense-node/compare/v0.1.0...v0.1.1)

### Chores

* **ci:** skip lint on metadata-only changes ([6f3499f](https://github.com/VAT-Sense/vatsense-node/commit/6f3499f768b3b3e056ce2c983de47427972c7bad))
* **internal:** update gitignore ([46b29f4](https://github.com/VAT-Sense/vatsense-node/commit/46b29f4149d599770d4f04e8e891f89a4ed8a37d))


### Documentation

* **readme:** tailor README to VAT Sense use cases ([fcdde6e](https://github.com/VAT-Sense/vatsense-node/commit/fcdde6e342832970977eee6afb7dc24d8ce3b328))

## 0.1.0 (2026-03-18)

Full Changelog: [v0.0.3...v0.1.0](https://github.com/VAT-Sense/vatsense-node/compare/v0.0.3...v0.1.0)

### Features

* **api:** api update ([a1e72fe](https://github.com/VAT-Sense/vatsense-node/commit/a1e72fee97fa36de7260f51921fcbe51ffdff495))

## 0.0.3 (2026-03-18)

Full Changelog: [v0.0.2...v0.0.3](https://github.com/VAT-Sense/vatsense-node/compare/v0.0.2...v0.0.3)

### Chores

* configure new SDK language ([14b5f51](https://github.com/VAT-Sense/vatsense-node/commit/14b5f51dd4388a944a0abdc0eb6507319c6e7909))
* update SDK settings ([c63416d](https://github.com/VAT-Sense/vatsense-node/commit/c63416d04d5c3aecd8777b9f71938d28c0fc9a34))
* update SDK settings ([ddbac2d](https://github.com/VAT-Sense/vatsense-node/commit/ddbac2d7a4740f42e063f0870e060fbadda2741b))

## 0.0.2 (2026-03-18)

Full Changelog: [v0.0.1...v0.0.2](https://github.com/VAT-Sense/vatsense-node/compare/v0.0.1...v0.0.2)

### Chores

* configure new SDK language ([14b5f51](https://github.com/VAT-Sense/vatsense-node/commit/14b5f51dd4388a944a0abdc0eb6507319c6e7909))
* update SDK settings ([c63416d](https://github.com/VAT-Sense/vatsense-node/commit/c63416d04d5c3aecd8777b9f71938d28c0fc9a34))
* update SDK settings ([ddbac2d](https://github.com/VAT-Sense/vatsense-node/commit/ddbac2d7a4740f42e063f0870e060fbadda2741b))
