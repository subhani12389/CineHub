import { config } from '../../config/env';

export interface BudgetEstimateInput {
  storyline: string;
  genre: string;
  language: string;
  format: string;
  durationMinutes?: number;
  productionScale: string;
  castCount: number;
  knownActorsCount: number;
  crewCount: number;
  locationsCount: number;
  shootingDays: number;
  vfxRequirement: string;
  city: string;
}

export interface BudgetEstimateOutput {
  estimatedMin: number;
  estimatedMax: number;
  currency: string;
  confidence: 'LOW' | 'MEDIUM' | 'HIGH';
  breakdown: Array<{
    category: string;
    percentage: number;
    estimatedMinAmount: number;
    estimatedMaxAmount: number;
  }>;
  budgetDrivers: string[];
  disclaimer: string;
}

export interface WhatIfInput {
  baseEstimate: BudgetEstimateOutput;
  shootingDaysChange?: number;
  castTierChange?: 'EMERGING' | 'STAR' | 'HYBRID';
  vfxReductionPercentage?: number;
  cityChange?: string;
}

export interface StoryAssistantInput {
  title?: string;
  logline?: string;
  synopsis?: string;
  scriptExcerpt?: string;
  genre?: string;
  mode: 'IM_STUCK' | 'CONFLICT_ESCALATION' | 'PLOT_HOLES' | 'CHARACTER_DEVELOPMENT' | 'SCENE_SUGGESTIONS';
}

export interface StoryAssistantOutput {
  critique: string;
  suggestions: string[];
  alternativeDirections: string[];
  characterArcs?: string[];
  pacingNotes?: string;
}

export interface TrailerBlueprintInput {
  title: string;
  logline: string;
  synopsis: string;
  genre: string;
}

export interface TrailerBlueprintOutput {
  openingHook: string;
  first20Seconds: string;
  characterIntro: string;
  conflictTease: string;
  emotionalPeak: string;
  montageBeats: string[];
  finalHook: string;
  titleRevealStyle: string;
  voiceoverScript: string;
  shotSequence: Array<{
    shotNumber: number;
    shotType: string;
    description: string;
    audio: string;
  }>;
}

export interface AIProvider {
  estimateBudget(input: BudgetEstimateInput): Promise<BudgetEstimateOutput>;
  simulateWhatIf(input: WhatIfInput): Promise<{ modifiedEstimate: BudgetEstimateOutput; deltaExplanation: string }>;
  assistStory(input: StoryAssistantInput): Promise<StoryAssistantOutput>;
  generateTrailerBlueprint(input: TrailerBlueprintInput): Promise<TrailerBlueprintOutput>;
}

export class MockAIProvider implements AIProvider {
  async estimateBudget(input: BudgetEstimateInput): Promise<BudgetEstimateOutput> {
    const days = input.shootingDays || 30;
    const baseDayRate = input.city === 'Mumbai' ? 180000 : input.city === 'Hyderabad' ? 140000 : 120000;
    const castFactor = 1 + (input.knownActorsCount || 0) * 0.4 + (input.castCount || 0) * 0.05;
    const vfxFactor = input.vfxRequirement === 'HEAVY' ? 1.5 : input.vfxRequirement === 'MODERATE' ? 1.25 : 1.0;

    const baseCost = days * baseDayRate * castFactor * vfxFactor;
    const minEst = Math.max(2500000, Math.round((baseCost * 0.85) / 100000) * 100000);
    const maxEst = Math.max(3500000, Math.round((baseCost * 1.2) / 100000) * 100000);

    return {
      estimatedMin: minEst,
      estimatedMax: maxEst,
      currency: 'INR',
      confidence: (input.shootingDays && input.shootingDays > 0) ? 'HIGH' : 'MEDIUM',
      breakdown: [
        { category: 'Cast', percentage: 32, estimatedMinAmount: Math.round(minEst * 0.32), estimatedMaxAmount: Math.round(maxEst * 0.32) },
        { category: 'Locations & Travel', percentage: 18, estimatedMinAmount: Math.round(minEst * 0.18), estimatedMaxAmount: Math.round(maxEst * 0.18) },
        { category: 'Crew', percentage: 16, estimatedMinAmount: Math.round(minEst * 0.16), estimatedMaxAmount: Math.round(maxEst * 0.16) },
        { category: 'Post-Production & VFX', percentage: 12, estimatedMinAmount: Math.round(minEst * 0.12), estimatedMaxAmount: Math.round(maxEst * 0.12) },
        { category: 'Equipment & Grip', percentage: 10, estimatedMinAmount: Math.round(minEst * 0.10), estimatedMaxAmount: Math.round(maxEst * 0.10) },
        { category: 'Marketing & PR', percentage: 7, estimatedMinAmount: Math.round(minEst * 0.07), estimatedMaxAmount: Math.round(maxEst * 0.07) },
        { category: 'Contingency', percentage: 5, estimatedMinAmount: Math.round(minEst * 0.05), estimatedMaxAmount: Math.round(maxEst * 0.05) },
      ],
      budgetDrivers: [
        `Principal cast composition (${input.knownActorsCount || 0} star/known cast members)`,
        `Shooting duration of ${days} days in ${input.city || 'Hyderabad'}`,
        `VFX requirements rated as ${input.vfxRequirement || 'MODERATE'}`
      ],
      disclaimer: 'AI-generated estimate based on historical production data. Actual production costs may differ.'
    };
  }

  async simulateWhatIf(input: WhatIfInput): Promise<{ modifiedEstimate: BudgetEstimateOutput; deltaExplanation: string }> {
    let multiplier = 1.0;
    const explanations: string[] = [];

    if (input.shootingDaysChange) {
      const pct = (input.shootingDaysChange / 30) * 0.4;
      multiplier += pct;
      explanations.push(`Adjusted shooting days by ${input.shootingDaysChange} days (${input.shootingDaysChange < 0 ? 'saving' : 'adding'} location & crew day-rates).`);
    }

    if (input.vfxReductionPercentage) {
      const vfxSaved = (input.vfxReductionPercentage / 100) * 0.12;
      multiplier -= vfxSaved;
      explanations.push(`Reduced VFX workload by ${input.vfxReductionPercentage}%, saving post-production expenses.`);
    }

    if (input.castTierChange === 'EMERGING') {
      multiplier -= 0.15;
      explanations.push('Switched principal cast to emerging talent, significantly lowering upfront remuneration.');
    }

    const modifiedMin = Math.round((input.baseEstimate.estimatedMin * multiplier) / 100000) * 100000;
    const modifiedMax = Math.round((input.baseEstimate.estimatedMax * multiplier) / 100000) * 100000;

    const modifiedEst: BudgetEstimateOutput = {
      ...input.baseEstimate,
      estimatedMin: modifiedMin,
      estimatedMax: modifiedMax,
      breakdown: input.baseEstimate.breakdown.map(b => ({
        ...b,
        estimatedMinAmount: Math.round(modifiedMin * (b.percentage / 100)),
        estimatedMaxAmount: Math.round(modifiedMax * (b.percentage / 100))
      })),
      budgetDrivers: [
        ...explanations,
        `Original range was ₹${(input.baseEstimate.estimatedMin/100000).toFixed(1)}L - ₹${(input.baseEstimate.estimatedMax/100000).toFixed(1)}L`
      ]
    };

    return {
      modifiedEstimate: modifiedEst,
      deltaExplanation: explanations.join(' ') || 'Modified budget assumptions recalculated.'
    };
  }

  async assistStory(input: StoryAssistantInput): Promise<StoryAssistantOutput> {
    if (input.mode === 'IM_STUCK') {
      return {
        critique: 'The narrative momentum plateaus towards the mid-second act. The protagonist has confronted initial obstacles but lacks an escalating ticking clock.',
        suggestions: [
          'Introduce a betrayal by a trusted secondary character to shatter the hero’s safety net.',
          'Inject a deadline constraint (e.g., 48 hours before the antagonist completes the transaction).',
          'Add a sub-plot reveal connecting the antagonist’s motive directly to the protagonist’s past trauma.'
        ],
        alternativeDirections: [
          'Option A (Dark Thriller): The protagonist discovers they were unwittingly assisting the antagonist all along.',
          'Option B (Emotional Drama): Shift focus to internal conflict—the protagonist surrenders their pride to save a team member.',
          'Option C (High-Concept Twist): Uncover an insider leak within the law enforcement unit.'
        ],
        pacingNotes: 'Increase scene transition tempo in Act 2B by cutting dialogue length and emphasizing visual action beats.'
      };
    }

    return {
      critique: 'Story outline possesses strong atmospheric potential in the setting, but scene transitions require punchier hooks.',
      suggestions: [
        'Ensure every scene ends on an unresolved question or emotional shift.',
        'Strengthen dialogue subtext during emotional confrontations.'
      ],
      alternativeDirections: [
        'Streamline the opening prologue directly into the incisive incident.'
      ]
    };
  }

  async generateTrailerBlueprint(input: TrailerBlueprintInput): Promise<TrailerBlueprintOutput> {
    const title = input.title || 'Untitled Project';
    return {
      openingHook: `Deep atmospheric bass drop over extreme wide shot of quiet urban landscape. Cold color grade.`,
      first20Seconds: `Quick montage of high-tension glances, footsteps in dark corridors, and ticking time indicators establishing immediate suspense.`,
      characterIntro: `Hero character highlighted in high-contrast rim lighting, uttering a memorable core philosophy line.`,
      conflictTease: `Antagonist voiceover begins: "Every secret leaves a shadow." Visual cuts intensify in pace.`,
      emotionalPeak: `Climactic standoff sequence—silence falls for 2 seconds before explosive collision sound design.`,
      montageBeats: [
        'Beat 1: High speed car chase cut on action.',
        'Beat 2: Dramatic rain sequence with key dialogue burst.',
        'Beat 3: Character running through lit corridor.',
        'Beat 4: Close up reaction shot showing vulnerability.'
      ],
      finalHook: `Sudden blackout beat. Single chilling dialogue whisper followed by title drop.`,
      titleRevealStyle: `Bold metallic typography with gold accent line shattering into frame with sub-bass impact.`,
      voiceoverScript: `"In a world where truth is buried deep, one decision changes everything. CineHub presents: ${title}."`,
      shotSequence: [
        { shotNumber: 1, shotType: 'Extreme Wide', description: 'Sun setting over Hyderabad skyline silhouette', audio: 'Low ambient drone' },
        { shotNumber: 2, shotType: 'Close Up', description: 'Protagonist eyes opening sharply', audio: 'Sharp heartbeat pulse' },
        { shotNumber: 3, shotType: 'Medium Tracking', description: 'Rain falling on car windshield', audio: 'Heavy rainfall sfx' },
        { shotNumber: 4, shotType: 'Macro Shot', description: 'Revolver cylinder locking into place', audio: 'Metallic click & sub drop' },
        { shotNumber: 5, shotType: 'Title Card', description: title.toUpperCase(), audio: 'Full cinematic brass hit' }
      ]
    };
  }
}

export const aiProvider: AIProvider = new MockAIProvider();
