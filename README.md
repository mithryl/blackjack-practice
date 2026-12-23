# 21 · Blackjack practice

Practice basic strategy one hand at a time. Review an explanation after a missed decision, compare hands against the charts or practice counting through a shuffled shoe.

**Next.js · React · TypeScript**

![A blackjack strategy drill with a pair of aces](assets/preview.png)

## Run locally

Use Node.js 24 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local app](http://127.0.0.1:3000). Run `npm test` for the checks and `npm run build` for a production build.

## Practice modes

- **Train** deals a hand and asks for a decision. Filter the drills by hard totals, soft totals or pairs.
- **Chart** shows the strategy tables for a multi-deck game with the dealer standing on soft 17, doubling after splits and late surrender.
- **Count** deals a six-deck shoe at an adjustable pace. Hide the running count to check yourself.

The [strategy module](src/data/strategy.ts) powers the charts and drills. Tests cover deck composition, Hi-Lo balance, pair priority and the fallback when surrender is unavailable. No accounts, real wagers or server credentials are involved.

## Contributing

Please include reproducible steps and the browser version in issue reports. Use fictional examples and leave out contact details, credentials, private logs and local file paths.

## License

[MIT](LICENSE) · Mithryl Labs. Third-party dependencies retain their own licenses.
