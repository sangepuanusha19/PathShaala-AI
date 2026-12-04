import { describe, expect, it } from 'vitest';
import {
  DEMO_CLASS_10_TG_PROFILE,
  VERIFIED_ELIGIBILITY_RULES,
  VERIFIED_LEARNING_PLATFORMS,
  VERIFIED_PORTALS,
  computeMissingDataAdvisories,
  generateAgentTasks,
  generateOpportunities,
  generatePathways,
  generateRoadmapStages,
  generateSevenDayPlan,
} from './knowledgeBase';

describe('knowledgeBase', () => {
  it('creates TG and AP pathways for the demo profile', () => {
    expect(generatePathways(DEMO_CLASS_10_TG_PROFILE, 'TG').length).toBeGreaterThan(0);
    expect(generatePathways(DEMO_CLASS_10_TG_PROFILE, 'AP').length).toBeGreaterThan(0);
  });

  it('generates a non-empty 8-stage roadmap', () => {
    const pathways = generatePathways(DEMO_CLASS_10_TG_PROFILE, 'TG');
    const stages = generateRoadmapStages(DEMO_CLASS_10_TG_PROFILE, 'TG', pathways[0]);

    expect(stages).toHaveLength(8);
    expect(stages.every((stage) => stage.milestones.length > 0)).toBe(true);
  });

  it('generates seven unique daily learning tasks', () => {
    const pathways = generatePathways(DEMO_CLASS_10_TG_PROFILE, 'TG');
    const plan = generateSevenDayPlan(DEMO_CLASS_10_TG_PROFILE, pathways[0]);

    expect(plan).toHaveLength(7);
    expect(new Set(plan.map((day) => day.day)).size).toBe(7);
  });

  it('generates agent tasks and opportunities for both states', () => {
    const pathways = generatePathways(DEMO_CLASS_10_TG_PROFILE, 'TG');
    expect(generateAgentTasks(DEMO_CLASS_10_TG_PROFILE, 'TG', pathways[0]).length).toBeGreaterThan(0);
    expect(generateOpportunities('TG').length).toBeGreaterThan(0);
    expect(generateOpportunities('AP').length).toBeGreaterThan(0);
  });

  it('reports missing marks and preferences as structured advisories', () => {
    const advisories = computeMissingDataAdvisories(DEMO_CLASS_10_TG_PROFILE);
    expect(advisories.length).toBeGreaterThan(0);
    expect(advisories.every((advisory) => advisory.field && advisory.status && advisory.impact)).toBe(true);
  });

  it('uses HTTPS official links for portals and learning platforms', () => {
    const urls = [
      ...VERIFIED_PORTALS.map((portal) => portal.url),
      ...VERIFIED_LEARNING_PLATFORMS.map((platform) => platform.url),
      ...VERIFIED_ELIGIBILITY_RULES.map((rule) => rule.portalUrl),
    ];

    expect(urls.length).toBeGreaterThan(0);
    expect(urls.every((url) => url.startsWith('https://'))).toBe(true);
  });
});
