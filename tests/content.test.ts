import { describe, expect, it } from 'vitest';
import { INITIAL_FURNITURE_SERVICES } from '../src/data/furnitureServices';
import { profile } from '../src/data/profile';
import { project04 } from '../src/data/project04';
import { FEATURE_TRANSLATIONS, UI_COPY } from '../src/data/translations';
import {
  getVisibleChannels,
  getVisibleContribution,
  getVisibleStatus,
  isLinkValid,
} from '../src/lib/visibility';

const BANNED_WORDS = [
  'expert',
  'guru',
  'ninja',
  'rockstar',
  '10x',
  'world-class',
  'revolutionary',
  'cutting-edge',
  'best-in-class',
  'the best',
  'passionate',
  'synergy',
  'ahli',
  'terbaik',
  'revolusioner',
  '100% satisfaction',
];

describe('Project 04 content and visibility rules', () => {
  it('uses valid slug, summary <= 160 chars, and confirmed In Progress status badge', () => {
    expect(project04.slug).toBe('sahabad-solution');
    expect(project04.summary.length).toBeLessThanOrEqual(160);
    expect(project04.statusConfirmed).toBe(true);
    expect(getVisibleStatus(project04)).toBe('In Progress');
    expect(project04.contributionConfirmed).toBe(false);
    expect(getVisibleContribution(project04)).toBeNull();
  });

  it('qualifies developer-reported progress and lists all 8 planned features', () => {
    expect(project04.progress.evidence).toBe('reported');
    expect(project04.progress.statement).toContain('70%');
    expect(project04.progress.statement).toContain('30%');
    expect(project04.progress.statement.toLowerCase()).toContain('reported');
    expect(project04.features).toHaveLength(8);
    expect(project04.features.every((f) => f.state === 'planned')).toBe(true);
  });

  it('contains no banned hype words or confidential reference names across EN/ID data', () => {
    const serialized = JSON.stringify({
      profile,
      project04,
      INITIAL_FURNITURE_SERVICES,
      FEATURE_TRANSLATIONS,
      UI_COPY,
    });
    for (const word of BANNED_WORDS) {
      expect(serialized.toLowerCase()).not.toMatch(
        new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
      );
    }
    expect(serialized).not.toMatch(
      /\b(enesis|loginusa|taspen|digisign|ark\s*tms|arkfe|arkservice)\b/i,
    );
  });

  it('validates contact schemes and keeps GitHub hidden by default', () => {
    expect(profile.showGithub).toBe(false);
    expect(getVisibleChannels(profile).map((c) => c.id)).toEqual([
      'email',
      'whatsapp',
      'linkedin',
      'instagram',
    ]);
    expect(isLinkValid('mailto:andikaibnumubarok1@gmail.com', 'email')).toBe(true);
    expect(isLinkValid('https://wa.me/6281384271014', 'whatsapp')).toBe(true);
    expect(isLinkValid('https://wa.me/+6281384271014', 'whatsapp')).toBe(false);
  });
});
