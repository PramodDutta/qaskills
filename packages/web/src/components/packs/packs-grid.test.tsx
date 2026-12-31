import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { PacksGrid } from './packs-grid';

vi.stubGlobal('React', React);
afterAll(() => vi.unstubAllGlobals());

vi.mock('@clerk/nextjs', () => ({ useAuth: () => ({ isLoaded: true, isSignedIn: true }) }));
vi.mock('@/components/auth/signup-gate', () => ({ SignupGate: () => null }));
vi.mock('@/lib/utils', () => ({ formatNumber: String }));
vi.mock('@/lib/analytics', () => ({ trackPackAction: vi.fn() }));
vi.mock('@/components/ui/badge', () => ({ Badge: 'span' }));
vi.mock('@/components/ui/card', () => ({
  Card: 'article',
  CardContent: 'div',
  CardDescription: 'p',
  CardFooter: 'footer',
  CardHeader: 'header',
  CardTitle: 'h2',
}));
vi.mock('@/components/skills/install-button', () => ({
  InstallButton: ({ skillSlug }: { skillSlug: string }) => <code>add {skillSlug}</code>,
}));

function renderPack(skills: string[]) {
  const pack = {
    name: 'Complete Playwright Suite',
    slug: 'playwright-suite',
    description: 'Playwright testing',
    skills,
    skillCount: skills.length,
    installs: 10,
    featured: false,
  };
  return renderToStaticMarkup(<PacksGrid packs={[pack]} />);
}

describe('Pack install commands', () => {
  it('uses each member skill instead of the pack slug', () => {
    const html = renderPack(['playwright-e2e', 'playwright-api']);
    expect(html).toContain('add playwright-e2e');
    expect(html).toContain('add playwright-api');
    expect(html).not.toContain('add playwright-suite');
  });

  it('offers no install command for an empty pack', () => {
    expect(renderPack([])).not.toContain('<code>');
  });
});
