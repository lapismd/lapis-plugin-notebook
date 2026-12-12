# Compiler bundle qualification

Notebook's worker lazily imports TypeScript for notebook evaluation. The
Storybook peer-driven move from5.8.3 to5.9.3 therefore affects the distributed
compiler and carries a patch Changeset; it is not only catalog tooling.
LN-NB-026/028 lazy loading, ESM rewriting and injected execution contracts remain.

The original Svelte CSF startup failure was reproduced. The framework factory
regression failed1 of17 before repair; all17 parity cases pass afterward.
Full quality/types and591 unit tests pass. All9 catalog files pass across three
fresh groups:13+19+37=69 stories, with no accessibility/fatal-console failures.
The first broad shell run had one Run inputs timeout; the unchanged60-second
exact retest and the final complete groups pass. That failed attempt remains
recorded in the task logs and the earlier source receipt.

Build, publint and static Storybook pass. The clean npm artifact passes its
public declaration check and fresh development and production browser consumers;
its receipt is192d982cef5a090462296761f3992867cc649f3160d0340a1d8ab61124fd7cdd.
Specification lanes and App ownership pass. Hosted final-head CI and a new
immutable patch release remain separate gates; do not replace0.3.0 artifacts.
No visual baseline is changed.
