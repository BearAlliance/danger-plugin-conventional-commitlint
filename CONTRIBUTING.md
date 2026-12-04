## Development

Install [Node.js](https://nodejs.org/) at the version in `.nvmrc`, and install the dependencies with `npm ci`.

Run the [Jest](https://jestjs.io/) test suite with `npm test`.

This project uses [semantic-release](https://github.com/semantic-release/semantic-release) for automated NPM package publishing.

The main caveat: instead of running `git commit`, run `npm run commit` and follow the prompts to input a conventional changelog message via [commitizen](https://github.com/commitizen/cz-cli).

:heart:
