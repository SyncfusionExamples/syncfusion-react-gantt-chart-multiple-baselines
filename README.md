# Track Software Release Schedule Changes with Multiple Gantt Baselines

This React sample models a software release from scope sign-off through
implementation, integration testing, security review, staging, and production.
It presents task risk, dependencies, and three approved plan baselines in one
editable Syncfusion EJ2 Gantt view.

## Run

```sh
npm install
npm run dev
```

The project loads Syncfusion's Tailwind 3 theme stylesheet from its CDN. Use
your Syncfusion license registration when running the sample in a licensed
application.

## Release schedule workflow

Baseline 1 is captured from the original approved schedule when the demo loads.
Click **Apply customer scope change** to move development and downstream tasks
by five working days and automatically capture Baseline 2. Then click
**Approve revised timeline** to move the affected tasks three more working
days and capture Baseline 3. **Restart demo** returns the chart to its initial
schedule. You can also drag or resize taskbars, edit dates in the grid, and
capture a manual snapshot with the baseline controls. Baseline 1, 2, and 3
render in blue, orange, and green.

The three baseline date pairs are mapped to EJ2's native baseline fields,
which render separate bars for each task. CSS assigns blue, orange, and green
to the corresponding EJ2 baseline lanes.

## Field mapping

The chart uses EJ2's native baseline fields and capture methods. Baseline 1
uses the primary baseline fields; Baseline 2 and Baseline 3 use the first and
second numbered baseline field pairs. Capturing a plan snapshots both child
tasks and their calculated parent rollups.
