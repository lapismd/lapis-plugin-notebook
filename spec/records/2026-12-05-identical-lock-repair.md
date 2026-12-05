# Duplicate lock entry repair

GitHub admission CI47549304785 failed frozen installation because current main
d8542e56 repeats the Babel runtime7.29.16 mapping. Source admission does not
change dependency versions. Remove only identical package/snapshot duplicates
and preserve the complete semantic graph. The source guard accepts this exact
historical repair while parsing candidates strictly; conflicting duplicates,
settings duplicates and any graph delta reject. Dedicated regressions cover
all of these cases. Complete qualification runs in GitHub CI.
