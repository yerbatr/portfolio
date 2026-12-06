import '@testing-library/jest-dom/vitest';

// JSDOM cannot create WebGL or Canvas contexts; browser rendering is verified separately.
Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  value: () => null,
});

if (!document.querySelector('meta[name="description"]')) {
  const description = document.createElement('meta');
  description.name = 'description';
  description.content = 'Yerbatyr Nursultan — Software Engineering student at KBTU.';
  document.head.append(description);
}
