/**
 * ============================================================================
 *  SITE COPY that is not tied to a program: home "why us" points, About page
 *  mission/vision/values and the training-environment gallery.
 *  Edit freely. No awards, numbers or achievements are claimed here.
 * ============================================================================
 */
import { media } from './media.js'

export const whyBlackWolf = [
  { title: 'Professional coaching', text: 'Coaches who teach technique properly, explain the why and correct you as you go.' },
  { title: 'Structured programs', text: 'Every program has a clear progression, so you always know what you are working on next.' },
  { title: 'Fitness and strength', text: 'Training that builds real conditioning, strength and mobility alongside skill.' },
  { title: 'Discipline and confidence', text: 'Respect, routine and steady progress that carry into life outside the club.' },
  { title: 'Beginner-friendly', text: 'You start at the beginning. No experience or fitness level is needed for your first session.' },
  { title: 'Individual attention', text: 'Coaches track your progress and adjust training to your level and goals.' },
]

export const about = {
  intro: [
    'Black Wolf Fitness Club is a combat sports and fitness club for people who want to train with purpose. We teach Taekwondo, Boxing, Kickboxing, Mixed Martial Arts, General Fitness and Gymnastics, and run a dedicated Special Kids Training program for children who benefit from individualized support.',
    'Whatever brings you through the door, whether it is fitness, self-defence, competition or confidence, you will be coached with care, trained with structure and pushed at a level that is right for you.',
  ],
  // TODO: Add the club's story — when and why it started, and who founded it.
  story: '',
  mission:
    'To give every member, from first-timers to experienced athletes, structured, professional coaching that builds strength, skill, discipline and confidence.',
  vision:
    'A club where every member is part of the pack: training hard, supporting each other and growing stronger together, inside the gym and out.',
  philosophy: [
    { title: 'Technique before intensity', text: 'We teach movements correctly first. Intensity is added once the foundation is safe and solid.' },
    { title: 'Progress you can see', text: 'Clear levels, regular feedback and goals you set with your coach.' },
    { title: 'Respect in every session', text: 'For coaches, training partners and yourself. It is what keeps hard training safe.' },
  ],
  values: [
    { name: 'Discipline', text: 'Showing up, doing the work and doing it properly.' },
    { name: 'Respect', text: 'For every coach, partner and member, whatever their level.' },
    { name: 'Confidence', text: 'Earned through skill, progress and effort.' },
    { name: 'Consistency', text: 'Small sessions repeated over time beat occasional big ones.' },
    { name: 'Growth', text: 'Always one more skill to learn, one more level to reach.' },
  ],
}

/** Training environment gallery (About page). Real photos of the club. */
export const gallery = [
  { image: media.trophyWall, caption: 'Trophy wall', size: 'wide' },
  { image: media.hallFlags, caption: 'Training hall', size: 'tall' },
  { image: media.boxingGloves, caption: 'I can do it', size: 'tall' },
  { image: media.beltTying, caption: 'Taekwondo', size: 'square' },
  { image: media.clubBeltLineUp, caption: 'Belt line-up', size: 'square' },
  { image: media.clubPack, caption: 'The pack', size: 'wide' },
  { image: media.punchingBags, caption: 'Never give up', size: 'square' },
  { image: media.clubSquad, caption: 'The squad', size: 'square' },
]

const clubPhoto = (name) => new URL(`../assets/photos/${name}.jpg`, import.meta.url).href

/** Club moments slideshow on the home page: real photos from the club and its coaches. */
export const clubMoments = [
  { src: clubPhoto('club-thailand-gold'), ratio: 0.751, caption: 'Gold in Thailand', detail: 'International championship', alt: 'Black Wolf athlete with a gold medal beside the referee at an international championship in Thailand' },
  { src: clubPhoto('club-kids-trophies'), ratio: 1.333, caption: 'Trophies for the kids', detail: 'Junior championship', alt: 'Young Black Wolf students with trophies and certificates' },
  { src: clubPhoto('club-team-thailand'), ratio: 1.333, caption: 'With Team Thailand', detail: 'International competition', alt: 'Black Wolf athlete with members of the Thailand Taekwondo team' },
  { src: clubPhoto('club-belt-certificates'), ratio: 1.165, caption: 'Belt grading day', detail: 'Certificates and medals', alt: 'Students holding belt certificates and medals with their coach' },
  { src: clubPhoto('club-pakistan-flag'), ratio: 0.8, caption: 'Flying the flag', detail: 'Team Pakistan spirit', alt: 'Two Taekwondo athletes holding the Pakistan flag at an event' },
  { src: clubPhoto('club-podium'), ratio: 0.562, caption: 'Top of the podium', detail: 'Championship', alt: 'Young student on the top step of the podium with a medal and certificate' },
  { src: clubPhoto('club-black-belts'), ratio: 2.071, caption: 'International black belts', detail: 'Training camp', alt: 'Three Taekwondo black belts together at an international training camp' },
  { src: clubPhoto('club-national-champion'), ratio: 0.751, caption: 'National champion', detail: 'Gold medal', alt: 'Young student holding a national championship medal with his coach' },
  { src: clubPhoto('club-team-kit'), ratio: 1.0, caption: 'The squad', detail: 'Club team', alt: 'Club team members in matching kit' },
  { src: clubPhoto('club-medal-selfie'), ratio: 1.331, caption: 'Medal day', detail: 'Gold and bronze', alt: 'Black Wolf athlete wearing gold and bronze medals at a competition venue' },
  { src: clubPhoto('club-blue-belt'), ratio: 0.75, caption: 'Promoted to blue belt', detail: 'Belt promotion', alt: 'Student receiving a blue belt and certificate from her coach' },
  { src: clubPhoto('club-korean-ambassador'), ratio: 1.333, caption: 'Korean Ambassador Championship', detail: 'Junior national event', alt: 'Young students with a certificate at the Korean Ambassador junior championship' },
  { src: clubPhoto('club-trophy-black-dobok'), ratio: 0.744, caption: 'Trophy winner', detail: 'Championship', alt: 'Coach in a black uniform holding a trophy' },
  { src: clubPhoto('club-inter-school-gold'), ratio: 0.75, caption: 'Inter-school gold', detail: 'Inter school and college games', alt: 'Two students with gold medals and a certificate beside their coach' },
  { src: clubPhoto('club-young-champion'), ratio: 0.75, caption: 'Our young champion', detail: 'Silver medal and certificate', alt: 'Young Black Wolf student with a silver medal and certificate' },
  { src: clubPhoto('club-team-trophy'), ratio: 1.333, caption: 'Team trophy', detail: 'Club championship win', alt: 'The club team celebrating with a trophy and medals' },
  { src: clubPhoto('club-fight-day'), ratio: 0.75, caption: 'Fight day', detail: 'Ready to compete', alt: 'Student in sparring gear smiling with his coach' },
  { src: clubPhoto('club-international-athlete'), ratio: 0.75, caption: 'Training with the best', detail: 'International athletes', alt: 'Black Wolf athlete with an international Taekwondo athlete' },
  { src: clubPhoto('club-belt-grading'), ratio: 1.333, caption: 'Belt grading', detail: 'Certificates and promotions', alt: 'Large group of students in uniforms after a belt grading' },
  { src: clubPhoto('club-interclub'), ratio: 0.562, caption: 'Inter-Club Championship', detail: 'Kids Warrior event', alt: 'Coach receiving an award at an inter-club Taekwondo championship' },
  { src: clubPhoto('club-belt-line-up'), ratio: 1.333, caption: 'Black and blue belts', detail: 'Club line-up', alt: 'Five students in Taekwondo uniforms with arms folded' },
  { src: clubPhoto('club-trophy'), ratio: 0.75, caption: 'Trophy day', detail: 'Championship win', alt: 'Black Wolf athlete receiving a trophy' },
  { src: clubPhoto('club-azadi-combat'), ratio: 0.444, caption: 'Azadi Combat', detail: 'Belt promotion and medals', alt: 'Young student showing his medal with two coaches' },
  { src: clubPhoto('club-tkd-lovers'), ratio: 0.818, caption: 'National TKD Lovers Championship', detail: 'Silver medal', alt: 'Two athletes with a medal at a national Taekwondo championship' },
  { src: clubPhoto('club-belt-promotion'), ratio: 0.423, caption: 'Belt promotion day', detail: 'Medals and certificates', alt: 'Two young students with medals, certificates and new belts' },
  { src: clubPhoto('club-black-belts-selfie'), ratio: 0.75, caption: 'Black belt family', detail: 'Training camp', alt: 'Selfie of three Taekwondo black belts at a training camp' },
  { src: clubPhoto('club-korean-certificate'), ratio: 0.75, caption: 'Certificate of participation', detail: 'Korean Ambassador Championship', alt: 'Young student with a certificate beside a Korean coach' },
  { src: clubPhoto('club-crew'), ratio: 1.333, caption: 'The crew', detail: 'Club family', alt: 'Club members standing together with arms folded' },
  { src: clubPhoto('club-red-belt'), ratio: 0.423, caption: 'Red belt, ready', detail: 'Student spotlight', alt: 'Young student in a white uniform and red belt in guard stance' },
  { src: clubPhoto('club-coach-portrait'), ratio: 0.733, caption: 'Leading the pack', detail: 'Our coaches', alt: 'Coach in a club jacket' },
  { src: clubPhoto('club-certificate'), ratio: 0.667, caption: 'Recognised for coaching', detail: 'Certificate of appreciation', alt: 'Black Wolf coach receiving a certificate of appreciation' },
  { src: clubPhoto('club-the-pack'), ratio: 2.222, caption: 'The pack', detail: 'More than a club', alt: 'Large group of club members smiling together' },
  { src: clubPhoto('club-road-trip'), ratio: 1.067, caption: 'On the road', detail: 'Travelling to compete', alt: 'Club members together on the bus to a competition' },
]

/** Home hero slideshow: photo + the program it shows. */
export const heroSlides = [
  { image: media.heroSparring, label: 'Boxing', to: '/services/boxing', position: '62% 30%' },
  { image: media.kickboxingCoach, label: 'Kickboxing', to: '/services/kickboxing', position: '55% 35%' },
  { image: media.taekwondoSparring, label: 'Taekwondo', to: '/services/taekwondo', position: '50% 30%' },
  { image: media.mmaExchange, label: 'MMA', to: '/services/mma', position: '50% 40%' },
]

/**
 * Facts shown in the home stats band. Keep these strictly true: they count
 * what the club offers, not members or results.
 */
export const clubFacts = [
  { value: 7, label: 'Coached programs' },
  { value: 4, label: 'Combat disciplines' },
  { value: 1, label: 'Dedicated special kids program' },
  { value: 6, label: 'Years of experience in all sports' },
]
