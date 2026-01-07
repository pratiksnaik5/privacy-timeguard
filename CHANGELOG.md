# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.1] - 2026-01-07

### Changed

- Updated README with author information (Pratik Naik)
- Updated LICENSE with copyright holder name
- Fixed package.json exports order for better TypeScript compatibility

## [1.0.0] - 2026-01-07

### Added

- Initial release of privacy-timeguard
- `isAllowedNow()` function for simple boolean time window checks
- `checkTime()` function for detailed time validation with reasons
- Timezone support using native `Intl.DateTimeFormat` API
- Support for multiple allowed time windows per configuration
- Overnight time range support (e.g., 22:00-06:00)
- Zero-dependency implementation
- Full TypeScript support with type definitions
- Comprehensive test suite with edge case coverage
- Tree-shakeable ESM and CJS builds via tsup
- Complete API documentation in README

### Features

- Timezone-aware time validation across 400+ IANA timezones
- Edge case handling for exact start/end times
- Next available window calculation when blocked
- Custom date injection for testing purposes
- Detailed error messages for invalid inputs

[Unreleased]: https://github.com/pratiksnaik5/privacy-timeguard/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/pratiksnaik5/privacy-timeguard/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/pratiksnaik5/privacy-timeguard/releases/tag/v1.0.0
