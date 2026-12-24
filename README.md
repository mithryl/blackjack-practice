# 21 · Blackjack Practice

21 is a blackjack trainer for practicing basic strategy and the Hi-Lo count. Choose a play against the dealer’s upcard, get feedback on the decision and track your streak.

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

### Train

Choose **Hard**, **Soft** or **Pairs** to focus on a type of hand, or use **All** for a mixed drill. If you miss a decision, the trainer explains the recommended play.

### Chart

Find your hand in the left column and the dealer’s upcard across the top. The tables use multi-deck rules with the dealer standing on soft 17, doubling allowed after splits and late surrender.

### Count

Choose one, two, six or eight decks. Use **Next Card** to deal manually or **Auto** to deal at a set pace. Enter your running count and choose **Check** to compare it with the trainer’s count.

## How the drills work

The [strategy module](src/data/strategy.ts) supplies both the drills and the charts. The tests cover deck composition, Hi-Lo balance, pair decisions and the fallback play when surrender is unavailable.

## Reporting an issue

For a strategy question, include both player cards, the dealer’s upcard and the play the trainer recommended. For a counting issue, include the deck count and dealing speed.

## License

[MIT](LICENSE) · Mithryl Labs. Third-party dependencies retain their own licenses.
