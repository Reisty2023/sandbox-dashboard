export function addToUrl(idKey, idValue) {
  const url = new URL(window.location.href);
  url.searchParams.set(idKey, idValue);

  window.history.replaceState({}, '', url);
}

export function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}