/**
 * Step 10: Publication
 * Write the final article to content collection and optionally commit to git
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import config from '../config.js';

/**
 * Publish the article to content collection
 */
export async function publishArticle(state, finalArticle) {
  const { keyword, slug, type } = state;

  console.log(`\n📤 Step 10: Publication for "${keyword}"`);
  console.log('─'.repeat(60));

  // Determine content type directory
  const contentDir = path.join(config.paths.content, `${type}s`); // guides, comparisons, playbooks
  const filename = `${slug}.md`;
  const filepath = path.join(contentDir, filename);

  // Ensure content directory exists
  if (!fs.existsSync(contentDir)) {
    fs.mkdirSync(contentDir, { recursive: true });
    console.log(`✓ Created directory: ${contentDir}`);
  }

  // Write the file
  console.log(`📝 Writing article to: ${filepath}`);
  fs.writeFileSync(filepath, finalArticle.content, 'utf-8');
  console.log(`✓ Article written successfully`);

  // Git operations (if auto-publish enabled)
  if (config.workflow.autoPublish) {
    console.log(`\n🔧 Auto-publish enabled, committing to git...`);

    try {
      // Git add
      execSync(`git add "${filepath}"`, { cwd: path.join(config.paths.content, '..', '..') });
      console.log(`✓ Git add: ${filename}`);

      // Git commit
      const commitMessage = `Add ${type}: ${finalArticle.frontmatter.title}`;
      execSync(`git commit -m "${commitMessage}"`, { cwd: path.join(config.paths.content, '..', '..') });
      console.log(`✓ Git commit: ${commitMessage}`);

      // Git push
      execSync(`git push`, { cwd: path.join(config.paths.content, '..', '..') });
      console.log(`✓ Git push: pushed to remote`);

      console.log(`\n✅ Article published and deployed!`);
    } catch (error) {
      console.error(`\n⚠️  Git operations failed:`, error.message);
      console.log(`   Article was written but not committed.`);
      console.log(`   You can manually commit with:`);
      console.log(`     git add ${filepath}`);
      console.log(`     git commit -m "Add ${type}: ${finalArticle.frontmatter.title}"`);
      console.log(`     git push`);
    }
  } else {
    console.log(`\n⏸️  Auto-publish disabled (config.workflow.autoPublish = false)`);
    console.log(`   Article written to: ${filepath}`);
    console.log(`   To publish, run:`);
    console.log(`     git add ${filepath}`);
    console.log(`     git commit -m "Add ${type}: ${finalArticle.frontmatter.title}"`);
    console.log(`     git push`);
  }

  return {
    filepath,
    published: config.workflow.autoPublish,
  };
}
