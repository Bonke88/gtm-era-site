/**
 * Workflow Engine - State management and orchestration
 */

import fs from 'fs';
import path from 'path';
import config from '../config.js';

/**
 * Create a new workflow state
 */
export function createWorkflowState(keyword, type) {
  const slug = slugify(keyword);

  const state = {
    keyword,
    type,
    slug,
    startTime: new Date().toISOString(),
    completedSteps: [],
    currentStep: null,
    artifacts: {},
    costs: {},
    metadata: {},
  };

  return state;
}

/**
 * Save workflow state to disk
 */
export function saveState(state) {
  const stateFile = path.join(config.paths.state, `${state.slug}.json`);
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log(`💾 State saved: ${stateFile}`);
}

/**
 * Load workflow state from disk
 */
export function loadState(slug) {
  const stateFile = path.join(config.paths.state, `${slug}.json`);

  if (!fs.existsSync(stateFile)) {
    throw new Error(`State file not found: ${stateFile}`);
  }

  const state = JSON.parse(fs.readFileSync(stateFile, 'utf-8'));
  console.log(`📂 State loaded: ${stateFile}`);
  return state;
}

/**
 * Mark a step as completed
 */
export function completeStep(state, stepName, artifactPath = null) {
  state.completedSteps.push(stepName);
  state.currentStep = null;

  if (artifactPath) {
    state.artifacts[stepName] = artifactPath;
  }

  saveState(state);
}

/**
 * Mark a step as in progress
 */
export function startStep(state, stepName) {
  state.currentStep = stepName;
  console.log(`\n▶ Starting: ${stepName}`);
  saveState(state);
}

/**
 * Save an artifact (intermediate result) to cache
 */
export function saveArtifact(slug, stepName, data) {
  const filename = `${slug}-${stepName}.json`;
  const filepath = path.join(config.paths.cache, filename);

  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
  console.log(`💾 Artifact saved: ${filepath}`);

  return filepath;
}

/**
 * Load an artifact from cache
 */
export function loadArtifact(slug, stepName) {
  const filename = `${slug}-${stepName}.json`;
  const filepath = path.join(config.paths.cache, filename);

  if (!fs.existsSync(filepath)) {
    throw new Error(`Artifact not found: ${filepath}`);
  }

  return JSON.parse(fs.readFileSync(filepath, 'utf-8'));
}

/**
 * Check if a step has been completed
 */
export function isStepCompleted(state, stepName) {
  return state.completedSteps.includes(stepName);
}

/**
 * Convert string to URL-friendly slug
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Print workflow progress
 */
export function printProgress(state, totalSteps = 10) {
  const completed = state.completedSteps.length;
  const progress = ((completed / totalSteps) * 100).toFixed(0);

  console.log('\n' + '='.repeat(60));
  console.log(`📊 WORKFLOW PROGRESS: ${progress}%`);
  console.log('='.repeat(60));
  console.log(`Keyword: ${state.keyword}`);
  console.log(`Type: ${state.type}`);
  console.log(`Slug: ${state.slug}`);
  console.log(`Completed: ${completed}/${totalSteps} steps`);

  if (state.currentStep) {
    console.log(`Current: ${state.currentStep}`);
  }

  console.log('\nCompleted Steps:');
  state.completedSteps.forEach((step, i) => {
    console.log(`  ${i + 1}. ✓ ${step}`);
  });

  console.log('='.repeat(60) + '\n');
}
