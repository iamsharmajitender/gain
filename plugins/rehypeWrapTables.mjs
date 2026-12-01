import {visit} from 'unist-util-visit';

function textContent(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.children) {
    return node.children.map(textContent).join('');
  }
  return '';
}

const SHORT_COL2_HEADERS = new Set([
  'example',
  'example value',
  'blast',
  'type',
  'max tokens',
]);

function maxBodyColumnLength(table, index) {
  const bodies = table.children?.filter((child) => child.tagName === 'tbody') ?? [];
  let max = 0;
  for (const body of bodies) {
    const rows = body.children?.filter((child) => child.tagName === 'tr') ?? [];
    for (const row of rows) {
      const cells =
        row.children?.filter(
          (child) => child.tagName === 'td' || child.tagName === 'th',
        ) ?? [];
      const length = textContent(cells[index]).replace(/\s+/g, ' ').trim().length;
      if (length > max) max = length;
    }
  }
  return max;
}

/** Wraps markdown tables in .gain-table-wrap for styled layout and horizontal scroll. */
export default function rehypeWrapTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (parent && index != null && node.tagName === 'table') {
        const thead = node.children?.find((c) => c.tagName === 'thead');
        const headerRow =
          thead?.children?.find((c) => c.tagName === 'tr') ??
          node.children?.find((c) => c.tagName === 'tr');
        const headerCells =
          headerRow?.children?.filter(
            (c) => c.tagName === 'th' || c.tagName === 'td',
          ) ?? [];
        const columnCount = headerCells.length;

        const className = ['gain-table-wrap'];

        const firstHeader = textContent(headerCells[0]).trim().toLowerCase();
        const secondHeader = textContent(headerCells[1]).trim().toLowerCase();
        const isApiTable =
          (columnCount === 3 || columnCount === 4) &&
          firstHeader === 'method' &&
          secondHeader === 'path';

        // Column-count classes drive width recipes. Do not apply the 3-col
        // compare recipe to 4+ col tables (it wastes space and forces wrapping).
        if (columnCount === 2) {
          className.push('gain-table-cols-2');
        } else if (columnCount === 3 && !isApiTable) {
          className.push('gain-table-compare');
        } else if (columnCount === 4) {
          className.push('gain-table-cols-4');
          if (!isApiTable) {
            // Scroll inside the card instead of shrinking until words break.
            // A short second column keeps the narrow proportion.
            className.push('gain-table-scroll');
            const headers = headerCells.map((cell) =>
              textContent(cell).trim().toLowerCase(),
            );
            const col2Length = maxBodyColumnLength(node, 1);
            const shortColumn =
              SHORT_COL2_HEADERS.has(secondHeader) || col2Length <= 40;
            if (shortColumn) {
              className.push('gain-table-short-col2');
            }
            if (
              headers.includes('aws') &&
              headers.includes('azure') &&
              headers.some((header) => header.includes('google'))
            ) {
              className.push('gain-table-clouds');
            }
          }
        } else if (columnCount >= 5) {
          className.push('gain-table-cols-wide');
        }

        if (
          columnCount === 4 &&
          (secondHeader === 'example value' || secondHeader === 'example')
        ) {
          className.push('gain-table-narrow-col2');
        }
        // Short ID column (FR-1, …): shrink to the label, do not split 50/50.
        if (columnCount === 2 && firstHeader === 'id') {
          className.push('gain-table-fit-col1');
        }
        // API tables: Method shrinks to GET/POST; Path gets room for the URL.
        if (isApiTable) {
          className.push('gain-table-api');
        }

        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: {className},
          children: [node],
        };
      }
    });
  };
}
