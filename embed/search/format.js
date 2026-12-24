export function formatResult(item) {
  return `<a href="/docs/${item.slug}">${item.title}</a>`;
}

export function formatTotal(count) {
  return count === 1 ? "1 page" : `${count} pages`;
}
