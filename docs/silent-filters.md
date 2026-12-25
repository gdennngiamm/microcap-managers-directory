# Silent filters make a number look complete

Failure mode found on 25 December 2026, while adding the first record of a new class.

`app/page.js` filtered snapshot rows to `capScope === 'Microcap'` before the directory component ever saw them. The page rendered "105 microcap managers", and 105 was read, in reports and in the lane notes, as "all records". It was not. It was "all microcap records". A record of any other class was dropped with no error, no console message, and no count anywhere that disagreed.

The shape to watch for: a filter that runs upstream of the thing being counted. The count stays arithmetically correct and becomes semantically false, and it stays that way until someone adds a record the filter excludes. Nothing in the page or the data said so.

## The check

Two numbers, every time, and they have to be explainable against each other:

- rows in `data/managers.json`
- rows the page renders

If they differ, the difference must be a filter you can name, and the page should say which filter it is. When a class or a scope is added, add one row of that class and confirm it appears under its own filter before trusting any count that includes it.

The class change itself was the regression test: the first preview rendered 105 and no fund count, which is exactly what a silently dropped row looks like.
