/**
 * Condition-grading rules for seller items. Edit here when the team agrees the scheme.
 *
 * The AI service returns defect counts and a confidence. The rules below turn that
 * into a grade and decide whether a human must review it first.
 *
 * NOTE: thresholds are placeholders until the grading rules are confirmed.
 */

/** Below this confidence the result goes to Manual Review instead of being auto-accepted. */
export const CONFIDENCE_THRESHOLD = 0.7

/** Total defects (holes + spots) at or below which an item grades as like_new / good. */
export const GRADE_BANDS = [
  { maxDefects: 0, grade: 'like_new' },
  { maxDefects: 2, grade: 'good' },
  { maxDefects: Infinity, grade: 'fair' },
]

/** Grades that may be sold as a ReSell listing. Anything else goes to ReGive or repair. */
export const RESALE_GRADES = ['like_new', 'good']
