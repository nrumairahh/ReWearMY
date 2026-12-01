/**
 * NGO request settings. Edit here when the team agrees the lists.
 * Clothing types reuse CATEGORIES (config/listings.js), sizes reuse SIZES and
 * conditions reuse CONDITION_CONFIG (config/condition.js), so the three sides stay in step.
 */
export const PRIORITY_CONFIG = {
  normal: { label: 'Normal' },
  high: { label: 'High' },
  urgent: { label: 'Urgent' },
}

/** Organisation verification states shown to the NGO and the admin. */
export const VERIFICATION_STEPS = ['unverified', 'pending', 'verified', 'rejected']
