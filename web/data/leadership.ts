/**
 * Leadership profiles for the About page. The section stays hidden until at least
 * one approved profile is added here.
 *
 * Example:
 * {
 *   name: 'Full Name',
 *   title: 'Founder & Principal',
 *   bio: 'Two or three sentences: background, investment philosophy, experience.',
 *   photo: '/images/team/full-name.jpg', // place an approved portrait in /public/images/team
 * }
 */
export type Leader = {
  name: string;
  title: string;
  bio: string;
  photo?: string;
};

export const LEADERSHIP: Leader[] = [];
