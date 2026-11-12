import React from 'react';

/**
 * Editorial Character Illustration for Bankami Hero
 * Visual language directly inspired by MindMarket (Refero / Design System)
 * High-energy, joyful community champions with organic curves, clouds, and doodles.
 */
const MindMarketHeroArt = () => {
  return (
    <div className="mm-hero-illustration-box">
      <svg
        className="mm-hero-illustration-svg"
        viewBox="0 0 1000 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <filter id="soft-glow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#2c2e2a" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Floating Clouds in Background */}
        <g id="clouds" fill="#ffffff">
          {/* Left Cloud Puff */}
          <path
            d="M140 390C125 390 110 380 105 365C98 345 110 325 130 320C132 300 150 285 170 285C185 285 198 293 205 305C215 298 230 300 240 310C252 322 250 342 242 355C255 362 260 378 252 390H140Z"
            opacity="0.95"
          />
          {/* Center-Right High Cloud Arch (behind pointing character) */}
          <path
            d="M620 280C620 240 645 220 675 220C695 220 715 232 725 250C740 235 765 235 780 252C795 240 820 245 830 265C845 295 835 330 810 345L620 345V280Z"
            opacity="0.95"
          />
          {/* Subtle Far Left Cloud Puff */}
          <ellipse cx="290" cy="380" rx="45" ry="32" opacity="0.85" />
          <ellipse cx="500" cy="395" rx="70" ry="40" opacity="0.75" />
        </g>

        {/* Whimsical Floating Doodles (Yellow Squiggle & Dots) */}
        <g id="doodles">
          {/* Yellow noodle squiggle floating above pointing arm */}
          <path
            d="M570 310C580 300 592 315 605 305C618 295 625 310 638 300"
            stroke="#facc15"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Floating Blue Dot */}
          <circle cx="725" cy="225" r="7" fill="#38bdf8" />
          {/* Floating Yellow Dot */}
          <circle cx="270" cy="370" r="4.5" fill="#facc15" />
        </g>

        {/* Character Group */}
        <g id="characters">
          {/* -------------------------------------------------------------
              CHARACTER 3 (LEFT): Leaning forward in cyan shirt & yellow pants
             ------------------------------------------------------------- */}
          <g id="char-left">
            {/* Back Leg / Hip */}
            <path
              d="M250 420C250 380 290 370 320 370C350 370 365 390 370 420L360 480H230L250 420Z"
              fill="#eab308"
            />
            {/* Torso: Cyan Shirt */}
            <path
              d="M260 415C260 380 300 370 340 370C380 370 410 395 415 440C415 470 390 480 360 480H260V415Z"
              fill="#0284c7"
            />
            {/* Left Arm Resting on Ground */}
            <path
              d="M265 400C245 405 230 425 240 445C250 465 270 470 290 460L310 445"
              stroke="#fed7aa"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Hand details */}
            <ellipse cx="240" cy="445" rx="16" ry="12" fill="#fed7aa" />

            {/* Head & Hair */}
            {/* Hair Back */}
            <path
              d="M360 355C350 345 355 330 370 325C390 320 405 335 405 350L400 375H360V355Z"
              fill="#b45309"
            />
            {/* Face: Warm Lavender Tone */}
            <ellipse cx="380" cy="360" rx="20" ry="24" transform="rotate(-15 380 360)" fill="#e9d5ff" />
            {/* Pink Headband */}
            <path
              d="M365 350C375 345 390 342 398 348"
              stroke="#f472b6"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Yellow Fringe / Bangs */}
            <path
              d="M370 342C375 338 385 336 392 342"
              stroke="#facc15"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Facial expression: Closed joyful eye and smile */}
            <path
              d="M375 360C380 365 388 365 392 360"
              stroke="#2c2e2a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M378 370C382 374 388 373 391 370"
              stroke="#2c2e2a"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* -------------------------------------------------------------
              CHARACTER 2 (CENTER): Bright blue face with hair bun, flower, orange jacket
             ------------------------------------------------------------- */}
          <g id="char-center">
            {/* Lower Body: Bright Orange Pants */}
            <path
              d="M410 400C410 380 440 370 480 370C520 370 540 390 545 420C550 450 540 480 520 480H420C410 450 410 420 410 400Z"
              fill="#f97316"
            />

            {/* Inner Top / Floral White Shirt */}
            <path
              d="M440 380C440 360 460 350 485 350C510 350 530 360 530 380L525 430H445L440 380Z"
              fill="#ffffff"
            />
            {/* Flower Motif on White Shirt */}
            <circle cx="485" cy="385" r="7" fill="#f87171" />
            <circle cx="485" cy="385" r="3" fill="#facc15" />

            {/* Outer Orange/Terracotta Cardigan */}
            <path
              d="M420 390C420 355 450 345 485 345C520 345 540 355 545 390L535 450C510 440 460 440 430 450L420 390Z"
              fill="#c2410c"
              opacity="0.9"
            />

            {/* Head: Vibrant Cyan / Cerulean Blue */}
            <ellipse cx="485" cy="335" rx="25" ry="28" fill="#38bdf8" />

            {/* Turquoise Hair Buns */}
            <ellipse cx="445" cy="325" rx="16" ry="18" fill="#0d9488" />
            <ellipse cx="525" cy="325" rx="16" ry="18" fill="#0d9488" />
            <path
              d="M455 315C470 305 500 305 515 315"
              fill="#0d9488"
            />

            {/* White Daisy in Hair */}
            <g id="hair-flower">
              <circle cx="448" cy="318" r="5" fill="#ffffff" />
              <circle cx="442" cy="322" r="5" fill="#ffffff" />
              <circle cx="454" cy="322" r="5" fill="#ffffff" />
              <circle cx="445" cy="328" r="5" fill="#ffffff" />
              <circle cx="452" cy="328" r="5" fill="#ffffff" />
              <circle cx="448" cy="323" r="4" fill="#facc15" />
            </g>

            {/* Joyful Facial Features */}
            {/* Closed Smiling Eyes */}
            <path
              d="M472 332C475 329 480 329 482 332"
              stroke="#2c2e2a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M488 332C491 329 496 329 498 332"
              stroke="#2c2e2a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Big Wide Cheerful Smile */}
            <path
              d="M474 344C478 354 492 354 496 344"
              stroke="#2c2e2a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Cute Cheek Dots */}
            <circle cx="468" cy="340" r="3.5" fill="#f43f5e" opacity="0.6" />
            <circle cx="502" cy="340" r="3.5" fill="#f43f5e" opacity="0.6" />
          </g>

          {/* -------------------------------------------------------------
              CHARACTER 1 (RIGHT): Yellow Beanie, Lilac Top, Pointing Hand
             ------------------------------------------------------------- */}
          <g id="char-right">
            {/* Salmon Pants / Legs */}
            <path
              d="M495 420C495 385 530 365 570 365C620 365 650 395 655 440C660 480 620 480 580 480L500 480L495 420Z"
              fill="#fb7185"
            />

            {/* Yellow Shoes Peeking Out */}
            <path
              d="M625 455C645 450 670 455 680 470C685 480 670 480 650 480L625 480V455Z"
              fill="#facc15"
            />
            <path
              d="M655 460C665 460 675 468 678 475"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Torso: Lilac / Lavender Sweatshirt */}
            <path
              d="M500 375C510 330 550 320 600 320C640 320 660 340 665 385C665 420 635 440 595 440C545 440 510 415 500 375Z"
              fill="#c4b5fd"
            />
            {/* White Collar / Under-layer */}
            <path
              d="M525 348C535 340 550 340 560 348"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Head & Neck */}
            {/* Neck */}
            <path d="M535 345L540 315H565L560 345Z" fill="#fed7aa" />
            {/* Peach Head */}
            <ellipse cx="550" cy="300" rx="22" ry="24" transform="rotate(10 550 300)" fill="#fed7aa" />

            {/* Yellow Beanie Cap */}
            <path
              d="M530 290C530 270 545 260 565 260C582 260 590 275 588 290L585 295C565 290 545 290 530 295V290Z"
              fill="#facc15"
            />
            {/* Beanie Rim */}
            <path
              d="M526 295C545 288 575 288 592 295"
              stroke="#eab308"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Joyful Open-Mouth Face */}
            {/* Eye looking up */}
            <circle cx="560" cy="292" r="3.2" fill="#2c2e2a" />
            <circle cx="561.5" cy="290.5" r="1.2" fill="#ffffff" />
            {/* Eyebrow raised */}
            <path
              d="M555 285C560 283 568 284 570 287"
              stroke="#2c2e2a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Big Open Happy Mouth with Tongue */}
            <path
              d="M548 300C555 300 565 304 564 314C563 320 552 322 546 314C544 308 545 302 548 300Z"
              fill="#2c2e2a"
            />
            <path
              d="M549 310C553 315 561 314 562 310"
              fill="#f43f5e"
            />

            {/* -----------------------------------------------------------
                THE POINTING ARM AND HAND (Direct MindMarket Iconic Element)
               ----------------------------------------------------------- */}
            {/* Lilac Shoulder & Upper Arm */}
            <path
              d="M580 340C605 320 635 300 660 270"
              stroke="#c4b5fd"
              strokeWidth="32"
              strokeLinecap="round"
            />
            {/* Peach Forearm extending upward-right */}
            <path
              d="M650 280C665 260 690 235 710 210"
              stroke="#fed7aa"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* The Big Cartoon Pointing Hand */}
            {/* Palm */}
            <ellipse cx="715" cy="205" rx="18" ry="16" transform="rotate(-30 715 205)" fill="#fed7aa" />
            {/* Curled Fingers (thumb + knuckle creases) */}
            <path
              d="M705 215C710 225 725 225 730 215"
              stroke="#2c2e2a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M698 205C705 215 715 215 720 205"
              stroke="#2c2e2a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Long Pointing Index Finger pointing up-right with high energy */}
            <path
              d="M720 200C735 180 755 155 770 140C778 132 790 142 782 152C768 170 745 195 730 212"
              fill="#fed7aa"
            />
            <path
              d="M720 200C735 180 755 155 770 140C778 132 790 142 782 152C768 170 745 195 730 212Z"
              stroke="#2c2e2a"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default MindMarketHeroArt;

