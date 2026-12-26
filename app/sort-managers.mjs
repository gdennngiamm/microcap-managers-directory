// Sorting for the directory list.
//
// "Research order" is the numeric `sourceRow`: the row the record came from in
// the source sheet, ascending. app/page.js numbers discovered managers from
// 100000 so they land after the researched rows. A value that is not a finite
// number sorts after every numbered row and keeps its position in the input,
// so a text value can never silently compare as NaN and leave the list unsorted.

export function researchKey(manager) {
  const value = Number(manager?.sourceRow);
  return Number.isFinite(value) ? value : Number.POSITIVE_INFINITY;
}

export function sortManagers(list, mode = 'source') {
  const rows = list.map((manager, index) => ({ manager, index }));
  rows.sort((a, b) => {
    if (mode === 'name') {
      const byName = String(a.manager?.name ?? '').localeCompare(String(b.manager?.name ?? ''));
      if (byName !== 0) return byName;
    } else {
      const left = researchKey(a.manager);
      const right = researchKey(b.manager);
      if (left !== right) return left < right ? -1 : 1;
    }
    return a.index - b.index;
  });
  return rows.map((row) => row.manager);
}
