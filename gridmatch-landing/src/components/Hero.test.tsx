import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Hero } from './Hero';

describe('Hero language selection', () => {
  it('renders Indonesian match review copy', () => {
    const markup = renderToStaticMarkup(<Hero lang="id" />);

    expect(markup).toContain('Jeda Babak Cuma');
    expect(markup).toContain('Lawan membuat 3 dari 5 tembakan');
  });

  it('renders English match review copy', () => {
    const markup = renderToStaticMarkup(<Hero lang="en" />);

    expect(markup).toContain('Halftime Is Only');
    expect(markup).toContain('Three of the opponent’s five shots');
  });
});
