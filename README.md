# IronIQ

[Launch IronIQ ↗](https://aangell1.github.io/angell-labs/#iron-iq)

Track your big three, spot flat stretches and experiment with four-week strength goals.

Open index.html in a recent browser. No install, server or network access is required.

## How it works

One-rep estimates use weight × (1 + reps / 30) for sets above one rep. Session index drives an ordinary least squares trend. A range below 3 lb over three estimates flags a possible plateau. Target increments are user inputs. Personal logs are browser-local.

[Epley formula](https://www.rcp.ac.uk/media/j1llw4ul/pr_faqs_v51_aug_2025.pdf)

## Read a training log

Pick **Bench** in the example log. The last three sets have the same estimate and trigger the plateau flag. Switch to **My sessions** to keep the example separate. Add a set and undo it to inspect the state transition.

## How reliable is the next-set estimate?

The trend uses one point per logged set. For each of up to 30 recent predictions, it fits a line only to the preceding points, starting with three. It reports the mean absolute difference from the subsequent estimate in pounds. The first error appears after four sets. The four-week scenario uses your chosen increments independently of the trend.

A single rep uses its actual weight. The big-three total combines separate historical maxima. Rest, effort, injuries and elapsed time are absent from this model. Treat the output as a log exploration tool. Clearing browser data removes saved sets.

## Development

The standalone page includes its styles, data and JavaScript. Look between the ENGINE START and ENGINE END comments in [index.html](index.html) for the calculation exercised by [the tests](engine.test.cjs). Run the following from the repository root with Node.js 22 or later.

```sh
node --test engine.test.cjs
```

GitHub Actions runs these tests on pushes and pull requests. The [portfolio browser suite](https://github.com/aangell1/angell-labs/blob/main/smoke.cjs) exercises the embedded version. The portfolio uses a published snapshot, so changing this repository alone does not update the live demo.
