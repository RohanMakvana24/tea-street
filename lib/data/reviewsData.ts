import type { CameraSectionId } from '@/lib/three/sceneState';

export interface CustomerReview {
  id: string;
  reviewerName: string;
  initials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  reviewText: string;
  reviewDate?: string;
  profileImage?: string;
  source: string;
  /** True for demo placeholder entries until verified TeaStreet customer reviews are supplied */
  isDemoPlaceholder: boolean;
  /** Associated 3D seating area camera stop for synchronized scroll & hover focus */
  cameraWaypoint: CameraSectionId;
  tableLabel: string;
}

/**
 * Centralized TeaStreet Café Customer Reviews Data.
 *
 * NOTE: The entries below are clearly labeled demo review placeholders for layout
 * and interaction preview. Replace them with verified TeaStreet guest reviews
 * (and set `isDemoPlaceholder: false`) whenever genuine review records are provided.
 * The 3D characters in the courtyard represent general café ambiance and are not
 * depictions of any real reviewer.
 */
export const CUSTOMER_REVIEWS_DATA: CustomerReview[] = [
  {
    id: 'demo-review-01',
    reviewerName: 'Guest Preview 01',
    initials: 'G1',
    rating: 5,
    reviewText:
      'Replace with a verified TeaStreet guest review highlighting evening masala chai, warm lantern ambiance, and fresh gathiya and jalebi.',
    reviewDate: 'Demo Placeholder',
    source: 'Verified Review Slot',
    isDemoPlaceholder: true,
    cameraWaypoint: 'reviewStop1',
    tableLabel: 'Couple Courtyard Table',
  },
  {
    id: 'demo-review-02',
    reviewerName: 'Guest Preview 02',
    initials: 'G2',
    rating: 5,
    reviewText:
      'Replace with a verified TeaStreet guest review highlighting late-evening hangouts over wood-fired pizza, burgers, fries, and cold coffee.',
    reviewDate: 'Demo Placeholder',
    source: 'Verified Review Slot',
    isDemoPlaceholder: true,
    cameraWaypoint: 'reviewStop2',
    tableLabel: 'Boys Group Terrace Table',
  },
  {
    id: 'demo-review-03',
    reviewerName: 'Guest Preview 03',
    initials: 'G3',
    rating: 5,
    reviewText:
      'Replace with a verified TeaStreet guest review highlighting family-friendly open-air seating, hot parathas, Gujarati snacks, lassi, and fresh juices.',
    reviewDate: 'Demo Placeholder',
    source: 'Verified Review Slot',
    isDemoPlaceholder: true,
    cameraWaypoint: 'reviewStop3',
    tableLabel: 'Family Courtyard Table',
  },
  {
    id: 'demo-review-04',
    reviewerName: 'Guest Preview 04',
    initials: 'G4',
    rating: 5,
    reviewText:
      'Replace with a verified TeaStreet guest review highlighting relaxed open-air conversations over chai, cold coffee, and evening snacks.',
    reviewDate: 'Demo Placeholder',
    source: 'Verified Review Slot',
    isDemoPlaceholder: true,
    cameraWaypoint: 'reviewStop4',
    tableLabel: 'Girls Group Courtyard Table',
  },
];
