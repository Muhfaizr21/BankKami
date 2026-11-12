import React from 'react';

const MindMarketShowcaseRibbon = () => {
  return (
    <div className="relative aspect-[2268/1350] overflow-hidden rounded-lg">
      <div className="c-inner-parallax absolute inset-0 block overflow-hidden" data-scroll="true" data-speed="0.1">
        <picture
          className="absolute top-0 left-0 w-full h-full z-above will-change-[transform] c-image block"
          data-scroll="true"
          data-scroll-speed="-0.1"
        >
          <img
            src="/timeline/mm-audience-front.png"
            alt="Warga dan pengurus bank sampah kelurahan"
            className="c-image_img object-cover w-full h-full"
            loading="lazy"
            style={{ aspectRatio: '2000 / 1190' }}
          />
        </picture>
      </div>

      <div className="c-inner-parallax absolute inset-0 block overflow-hidden" data-scroll="true" data-speed="0.1">
        <picture
          className="absolute top-0 left-0 w-full h-full will-change-[transform] c-image block"
          data-scroll="true"
          data-scroll-speed="-0.1"
        >
          <img
            src="/timeline/mm-audience-bg.jpg"
            alt="Latar komunitas bank sampah kelurahan"
            className="c-image_img object-cover w-full h-full"
            loading="lazy"
            style={{ aspectRatio: '2000 / 1190' }}
          />
        </picture>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        viewBox="0 0 1512 563"
        className="absolute top-0 left-0 h-full w-full will-change-[transform] max-md:transform-none!"
        data-scroll="true"
        data-scroll-speed="-0.05"
        aria-hidden="true"
      >
        <path fill="#f5e211" d="M555.3 555.2q-40.2 0-77.9-2.1c-59-3.3-140.5-12.3-193.9-36.6-24.4-11.1-42.3-23.3-54.7-37.2a73 73 0 0 1-19.7-59c3.9-30.6 27.2-58.7 71.3-86 31.9-19.7 75.5-39.6 129.7-59.2 91.4-33 209.7-63.7 316.5-82.3 118.9-20.7 219.1-.2 335 23.4q50.5 10.5 106.1 20.5c-19.8-45.3-46.7-79.1-81.9-103.3-32.5-22.3-71.4-35.9-119.1-41.7-92-11.2-197.8 10.4-282.7 27.7q-33.2 6.8-62.4 12.2C395.8 172.1 232.9 216.3-31 346a37.5 37.5 0 0 1-33.1-67.3c132.2-65 244.9-111.4 354.8-146 93.9-29.6 185.9-51.2 317.6-74.7q28-5.1 60.6-11.9c90.3-18.4 202.6-41.2 306.7-28.6 127.8 15.5 216.8 82.2 264.5 198.2q7 17 10.1 33.8c83 10.6 178.2 16 293.9 9a37.6 37.6 0 0 1 4.5 74.9 1637 1637 0 0 1-304.2-9.1 178 178 0 0 1-45.6 67.7c-41.8 40.3-107.8 74.5-196.4 101.8-75.4 23.2-166.4 41-263.1 51.3a1741 1741 0 0 1-184 10.1M284.1 428.6c2.3 2.9 9.5 10.1 30.4 19.6 70.2 31.9 241.6 41.1 416.9 22.3 195.8-20.9 351.1-70.5 415.5-132.6q12.9-12.4 20.4-25.1c-43.6-7.3-83.5-15.4-120.6-23-113-23-202.3-41.2-307.2-23a1934 1934 0 0 0-298.5 77c-48.9 17.4-88 34.7-116.3 51.4-30 17.7-38.4 29.5-40.6 33.4" />
      </svg>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        viewBox="0 0 1512 563"
        className="absolute top-0 left-0 z-above h-full w-full will-change-[transform] max-md:transform-none!"
        data-scroll="true"
        data-scroll-speed="-0.05"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ribbon-shadow-grad"
            x1="1055.2"
            x2="812.2"
            y1="138.6"
            y2="355.6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".1" stopColor="#cebd22" />
            <stop offset=".3" stopColor="#e4d218" />
            <stop offset=".4" stopColor="#f5e211" />
          </linearGradient>
        </defs>
        <path fill="url(#ribbon-shadow-grad)" d="M1167.3 312.9q-7.5 12.6-20.4 25c-64.4 62.1-219.7 111.7-415.5 132.6-60.8 6.5-121.1 9.6-176.9 9.6-105 0-194.1-11.1-239.9-32a37.4 37.4 0 1 0-31 68.2c53.5 24.3 135 33.3 193.9 36.6q37.7 2.1 77.9 2.1c59.1 0 121.5-3.4 184-10.1a1409 1409 0 0 0 263.1-51.2c88.6-27.3 154.7-61.6 196.4-101.8a179 179 0 0 0 45.6-67.7q-41.7-5.2-77.2-11.3" />
      </svg>
    </div>
  );
};

export default MindMarketShowcaseRibbon;
