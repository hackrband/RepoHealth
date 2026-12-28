# RepoHealth
A command-line tool that uses the GitHub API to score a repo out of 4.

## Checks
- Has a license
- Has a README
- Has no issues open for over a year
- Has a description

## Requirements
Node.js 18 or newer

## Usage
    node index.js owner/name

## Example
    node index.js python/cpython

    PASS: license
    PASS: README
    FAIL: old issues
    PASS: description
    python/cpython score: 3/4
