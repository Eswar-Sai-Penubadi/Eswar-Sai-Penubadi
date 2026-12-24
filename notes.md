# Engineering notes

## Why score a drive if it still has to run?

The EV classifier sees only inputs known at submission. Peak temperature and minimum voltage arrive after the run. Feeding either back into the training features would make the model appear more useful than it could be at submission time.

In the [held-out evaluation](https://github.com/Eswar-Sai-Penubadi/ev-risk-advisor#model-evaluation), eight high-risk examples received low scores. The simulation therefore stays in the loop. A next experiment is to measure how much earlier the risky jobs finish when the queue prioritizes high scores.

## How much does an average hide?

[LeadWise](https://github.com/Eswar-Sai-Penubadi/leadwise-bank-marketing) answers a ranking question. The historical top tenth responded at more than twice the overall rate. That doesn't tell us how many people subscribed **because** someone called. Measuring that effect would require a suitable comparison group.

[CapitalFlow](https://github.com/Eswar-Sai-Penubadi/capitalflow-working-capital) illustrates a similar timing problem. The March deficit is ₹38.18 lakh, but a business that arranged only that amount would have been ₹11.58 lakh short in November in the stress scenario.

## References

- [scikit-learn on preprocessing and data leakage](https://scikit-learn.org/stable/common_pitfalls.html)
- [PyTorch tutorials](https://pytorch.org/tutorials/)
- [Redis lists and queue operations](https://redis.io/docs/latest/develop/data-types/lists/)
- [pandas user guide](https://pandas.pydata.org/docs/user_guide/)
