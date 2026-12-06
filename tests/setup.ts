import '@testing-library/jest-dom/vitest';

if (!document.querySelector('meta[name="description"]')) {
  const description = document.createElement('meta');
  description.name = 'description';
  description.content = 'Yerbatyr Nursultan — Software Engineering student at KBTU. I make it happen.';
  document.head.append(description);
}
