# DSA warm-up labs: TA files

This repo keeps only the TA files for the Python warm-up labs of DSA (SIIE).
Keep it **private**: it holds the answer keys.

The student materials (website, lab sheets, starter files, tests, build tool) moved to the course repo
**DSA_AIEE**, folder `docs/`:

```
DSA_AIEE/docs/
  index.html, site.js, site-config.js, lab-data.js
  flowchart-web/  guide-web/  lab-web/
  lab01/ ... lab04/     labNN.md, labNN_p1.py ... labNN_p6.py, test_labNN.py
  tools/build_lab_data.py
```

## What is here

```
ta-only/
  labNN_solution/   answer key, one file per problem (same names as the starter files)
  labNN_flowcharts/ answer flowcharts for problems 1-2 (open them in the Sandbox)
  ta-notes.md       common mistakes and coaching questions (Labs 01-04)
docs/               design notes: spec, UX research, wireframes, deploy steps
flowchart-web/wireframe-options.html   layout drafts for the Flowchart Lab
CLAUDE.md, TODO.md  working notes
```

## Checking an answer key

Copy the six files of `ta-only/labNN_solution/` and `DSA_AIEE/docs/labNN/test_labNN.py` into a scratch folder,
then run `python test_labNN.py`. Expected: `Score: 6/6`.

Never commit the answer keys to DSA_AIEE.
