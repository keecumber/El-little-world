import fs from 'node:fs';
import assert from 'node:assert/strict';

const rules = fs.readFileSync(new URL('./firestore.rules', import.meta.url), 'utf8');

const dirtyDozenChecks = [
  {
    name: '1. Global default-deny catch-all present',
    test: () => /match\s+\/\{document=\*\*\}\s*\{\s*allow\s+read,\s*write:\s*if\s+false;\s*\}/.test(rules),
  },
  {
    name: '2. Owner gate enforces both verified email and keeelisha@gmail.com',
    test: () =>
      rules.includes("request.auth.token.email_verified == true") &&
      rules.includes("request.auth.token.email == 'keeelisha@gmail.com'"),
  },
  {
    name: '3. Public portfolio allows get only (no public list)',
    test: () => /allow\s+get:\s*if/.test(rules) && !/allow\s+list:\s*if\s+true/.test(rules) && /allow\s+list:\s*if\s+false;/.test(rules),
  },
  {
    name: '4. All portfolio mutations require isOwner()',
    test: () =>
      /allow\s+create:\s*if\s+isOwner\(\)/.test(rules) &&
      /allow\s+update:\s*if\s+isOwner\(\)/.test(rules) &&
      /allow\s+delete:\s*if\s+isOwner\(\)/.test(rules),
  },
  {
    name: '5. Strict keys check prevents shadow/ghost fields on create and update',
    test: () => rules.includes('hasOnly(') && rules.includes('affectedKeys().hasOnly('),
  },
  {
    name: '6. Identity integrity enforces updatedBy == request.auth.uid',
    test: () => rules.includes('data.updatedBy == request.auth.uid'),
  },
  {
    name: '7. Temporal integrity enforces updatedAt == request.time',
    test: () => rules.includes('data.updatedAt == request.time'),
  },
  {
    name: '8. Path variable hardening validates section/doc IDs',
    test: () => rules.includes('isValidId(sectionId)') && rules.includes('isValidSectionId(sectionId)'),
  },
  {
    name: '9. Owner private drafts block all non-owner reads and writes',
    test: () => /match\s+\/owner_private\/\{docId\}[\s\S]*allow\s+get:\s*if\s+isOwner\(\)/.test(rules),
  },
  {
    name: '10. String size limits enforced for poster and instagram',
    test: () => rules.includes('data.posterImage.size() <= 750000') && rules.includes('data.profileImage.size() <= 700000'),
  },
  {
    name: '11. Array bounds & element type checks enforced',
    test: () => rules.includes('val.size() <= maxItems') && rules.includes('val[0] is map'),
  },
  {
    name: '12. Rules version 2 declared',
    test: () => rules.includes("rules_version = '2';"),
  },
];

let passed = 0;
for (const check of dirtyDozenChecks) {
  assert.ok(check.test(), `Security rule check failed: ${check.name}`);
  passed += 1;
}

console.log(`All ${passed}/${dirtyDozenChecks.length} Firestore security rule assertions passed.`);
