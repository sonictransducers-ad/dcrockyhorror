export interface Show {
  date: Date;
  time: string;
  location: string;
  locationLink?: string;
  ticketLink?: string;
  doubleCast?: boolean;
  hatNightPlayers?: string[];
  cast?: {
    frank?: string;
    janet?: string;
    brad?: string;
    riff?: string;
    magenta?: string;
    columbia?: string;
    rocky?: string;
    eddie?: string;
    scott?: string;
    crim?: string;
    trixie?: string;
    lights?: string;
    stagemanager?: string;
    runningcrew?: string;
  };
}

export interface Dates {
  [key: string]: Show;
}

export type Day = [number, [string, Show][]] | [number, []];

export type Week = [Day, Day, Day, Day, Day, Day, Day];

// **** EXAMPLE ****

// "010824": {
//   date: new Date('January 8, 2024'),
//   time: "11:55pm",
//   location: "Landmark's E Street Cinema",
//   locationLink: "https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/",
//   ticketLink: ""
//   cast: {
//      frank: "",
//      janet: "",
//      brad: "",
//      riff: "",
//      magenta: "",
//      columbia: "",
//      rocky: "",
//      eddie: "",
//      scott: "",
//      crim: "",
//      trixie: "",
//      lights: "",
//      stagemanager: "",
//      runningcrew: ""
//   }
// }

// NOTE : not everyone uses their real name for the site. Check against bios before posting a cast list.
// D**** => Lady Morgan
// R***** => Roswell
// A** => Eden
// K*** => Kay Ray
// W*** => Sewrenity
// M**** => Marco-X

// New recruits/returning shouldn't be included here

export const showDates: Dates = {
  phantom29: {
    date: new Date('March 29, 2024'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
    ticketLink: '',
  },
  phantom30: {
    date: new Date('March 30, 2024'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
    ticketLink: '',
  },
  halloween: {
    date: new Date('October 31, 2024'),
    time: '8:00pm',
    location: 'The Lincoln Theatre',
    locationLink:
      'https://www.thelincolndc.com/e/rocky-horror-picture-show-the-49th-anniversary-spectaular-tour/',
    ticketLink:
      'https://www.thelincolndc.com/e/rocky-horror-picture-show-the-49th-anniversary-spectaular-tour/',
  },
  '011025': {
    date: new Date('January 10, 2025'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
  },
  '011125': {
    date: new Date('January 11, 2025'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/eee2e699-1c65-471d-b808-c9fcacae2ec7/b142e7ab-9ae8-4ea2-a182-1d8465396d67',
    cast: {
      frank: 'nuAlli',
      janet: 'RBG',
      brad: 'Lilka',
      riff: 'Mike',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Damia',
      eddie: 'Cris',
      scott: 'Rachel',
      crim: 'Aliye',
      trixie: 'Sasha',
      lights: 'Lee, Brian',
      stagemanager: 'Stewart',
      runningcrew:
        'Leandra, Sewrenity, Peaches, Maria, Adrian, Sasha, Bray, Becca',
    },
  },
  '021425': {
    date: new Date('February 14, 2025'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/eee2e699-1c65-471d-b808-c9fcacae2ec7/be3d5499-182d-4cfe-877b-0941fc9da23c',
    cast: {
      frank: 'Leandra',
      janet: 'Kelly',
      brad: 'Mike',
      riff: 'Petra',
      magenta: 'Lindsay',
      columbia: 'Eden',
      rocky: 'Kay Ray',
      eddie: 'Talia',
      scott: 'Caitlyn',
      crim: 'Nat',
      trixie: 'Kay Ray',
      lights: 'Lee, Brian',
      stagemanager: 'Brad',
      runningcrew:
        'Adrian, Bethany, Bray, Caitlyn, Cate, Jack, MJ, Talia, Sewrenity',
    },
  },
  '021525': {
    date: new Date('February 15, 2025'),
    time: '11:55pm',
    location: "Landmark's E Street Cinema",
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06oa-landmark-e-street-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/eee2e699-1c65-471d-b808-c9fcacae2ec7/45a131d0-988a-4971-a2c9-2e40413800e6',
    cast: {
      frank: 'Kelly',
      janet: 'Rachel',
      brad: 'Brad',
      riff: 'Mike',
      magenta: 'Lindsay',
      columbia: 'Damia',
      rocky: 'Stewart',
      eddie: 'Petra',
      scott: 'Jack',
      crim: 'TBD',
      trixie: 'Sasha',
      lights: 'Brian, Lee',
      stagemanager: 'Leandra',
      runningcrew:
        'Adrian, Bethany, CG, Jack, Maria, MJ, Petra, Sasha, Sewrenity, Cherry',
    },
  },
  '041125': {
    date: new Date('April 11, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/44fcfda4-eb38-4237-b22f-75894192c3b4',
  },
  '041225': {
    date: new Date('April 12, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/0b3ea879-d19b-48ed-a757-5cbde6f48abf',
  },
  '050925': {
    date: new Date('May 9, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/5c1dfb66-d04b-4b38-95c9-da9c7004941a',
  },
  '051025': {
    date: new Date('May 10, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/13badd1c-dbbc-4e4a-9130-429af9286347',
  },
  '061325': {
    date: new Date('June 13, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/4a10f4cb-5fb0-4ae4-a260-e57d925f9c01',
  },
  '061425': {
    date: new Date('June 14, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/cf3eb707-bfaf-42eb-8822-ee82a45b86d4',
  },
  '071125': {
    date: new Date('July 11, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/68d71253-d617-40e4-8317-150c96ec625e',
    cast: {
      frank: 'Nat',
      janet: 'Oscar',
      brad: 'Petra',
      riff: 'Mike2',
      magenta: 'Cherry',
      columbia: 'Eden',
      rocky: 'Kay Ray',
      eddie: 'Sara',
      scott: 'Lilka',
      crim: 'Lindsay',
      trixie: 'Cris',
      lights: 'Lee, Brian, Cate',
      stagemanager: 'Damia',
      runningcrew:
        'Axel, Cris, Lilka, Lyla, Peaches, Rachel, Sara, Tori, Sewrenity',
    },
  },
  '071225': {
    date: new Date('July 12, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/dd85ec48-1a02-4591-ad8c-9bf289607ff4',
    cast: {
      frank: 'nuAlli',
      janet: 'Rachel',
      brad: 'Kelly',
      riff: 'Kay Ray',
      magenta: 'Sewrenity',
      columbia: 'Lady Morgan',
      rocky: 'Oscar',
      eddie: 'Petra',
      scott: 'Lindsay',
      crim: 'Brad',
      trixie: 'Petra',
      lights: 'Lee, Brian',
      stagemanager: 'Eden',
      runningcrew:
        'Axel, CG, Cherry, Damia, Geoff, Lilka, Lyla, Maria, Mike2, Peaches, Petra',
    },
  },
  '080825': {
    date: new Date('August 08, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/eb2247d0-0fd1-4582-9cd9-ed9552695d6c',
    cast: {
      frank: 'Rachel',
      janet: 'Oscar',
      brad: 'Leandra',
      riff: 'Petra',
      magenta: 'Sewrenity',
      columbia: 'Eden',
      rocky: 'Jack',
      eddie: 'Cris',
      scott: 'Lindsay',
      crim: 'Kelly',
      trixie: 'Cris',
      lights: 'Lee, Brian, Cate',
      stagemanager: 'Brad',
      runningcrew: 'Axel, Cherry, Cris, Lyla, Nature, Peaches, Talia, Tori',
    },
  },
  '080925': {
    date: new Date('August 09, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/ec693eaf-f515-4e67-a2ba-85a8996dd6ea',
    cast: {
      frank: 'Eden',
      janet: 'Rachel',
      brad: 'Petra',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Oscar',
      eddie: 'Cate',
      scott: 'Tori',
      crim: 'TBD',
      trixie: 'CG',
      lights: 'Lee, Brian',
      stagemanager: 'Leandra',
      runningcrew:
        'Cate, CG, Cherry, Lyla, Peaches, Talia, Tori, Sewrenity, Sam',
    },
  },
  '091225': {
    date: new Date('September 12, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/fd6ed11e-b172-4518-abbf-3043ddca16dd',
  },
  '091325': {
    date: new Date('September 13, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/89115133-aa4a-4383-838a-7a58267c2596',
  },
  '100225': {
    date: new Date('October 2, 2025'),
    time: '8:00pm',
    location: 'Warner Theatre',
    locationLink: 'https://www.warnertheatredc.com/visit',
    ticketLink:
      'https://www.ticketmaster.com/the-rocky-horror-picture-show-50th-washington-district-of-columbia-10-02-2025/event/15006296AFA62B93',
  },
  '101025': {
    date: new Date('October 10, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/e7069d51-9977-469e-93b7-f358cbf40176',
    cast: {
      frank: 'Oscar',
      janet: 'Leandra',
      brad: 'Lilka',
      riff: 'Damia',
      magenta: 'Sewrenity',
      columbia: 'Jeff',
      rocky: 'Jack',
      eddie: 'Sara',
      scott: 'Lindsay',
      crim: 'Brad',
      trixie: 'Cris',
      lights: 'Lee, Eden',
      stagemanager: 'Kelly',
      runningcrew:
        'CG, Cris, Emma, Hannah, Lindsay, Marco-X, Mariah, Maryjo, Peaches, Sara, Virgil, Cherry',
    },
  },
  '101125': {
    date: new Date('October 11, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/1fad6a17-2c0d-4a1e-9446-b4014126e591',
    cast: {
      frank: 'Jeff',
      janet: 'NuAlli',
      brad: 'Petra',
      riff: 'Brad',
      magenta: 'Lilka',
      columbia: 'Lady Morgan',
      rocky: 'Kay Ray',
      eddie: 'Nature',
      scott: 'Geoff',
      crim: 'Kelly',
      trixie: 'Oscar and Leandra',
      lights: 'Lee, Brian',
      stagemanager: 'Damia',
      runningcrew:
        'Eden, CG, Cris, Emma, Geoff, Leandra, Lyla, Marco-X, Nature, Oscar, Peaches, Samantha, Silva, Tyler, Sewrenity, Cherry',
    },
  },
  '102425': {
    date: new Date('October 24, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/baa56317-23f0-4106-b273-435bbfb80e7c',
    cast: {
      frank: 'Nature',
      janet: 'Rachel',
      brad: 'Oscar',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Giorgio',
      rocky: 'Eden',
      eddie: 'Leandra',
      scott: 'Lilka',
      crim: 'Sara',
      trixie: 'Cris',
      lights: 'Lee',
      stagemanager: 'Leandra',
      runningcrew:
        'CG, Cherry, Cris, Hannah, Jack, Lilka, Marco-X, Talia, Virgil, Sewrenity',
    },
  },
  '102525': {
    date: new Date('October 25, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/12e19986-844a-40d5-a677-84d642409783',
    cast: {
      frank: 'Eden',
      janet: 'Rachel',
      brad: 'Lilka',
      riff: 'Leandra',
      magenta: 'Cherry',
      columbia: 'Lady Morgan',
      rocky: 'Jack',
      eddie: 'Talia',
      scott: 'Virgil',
      crim: 'Marco-X',
      trixie: 'Lady Morgan',
      lights: 'Lee',
      stagemanager: 'Damia',
      runningcrew:
        'Cris, Hannah, Marco-X, Maslin, Talia, Tori, Virgil, Sewrenity',
    },
  },
  '103125': {
    date: new Date('October 31, 2025'),
    time: '8:00pm',
    location: 'Lincoln Theater',
    locationLink:
      'https://www.thelincolndc.com/e/the-rocky-horror-picture-show/',
    ticketLink:
      'https://www.ticketmaster.com/the-rocky-horror-picture-show-washington-district-of-columbia-10-31-2025/event/15006295B2FD7751',
    cast: {
      frank: 'Rachel',
      janet: 'Leandra',
      brad: 'Oscar',
      riff: 'Damia',
      magenta: 'Sewrenity',
      columbia: 'Lady Morgan',
      rocky: 'Eden',
      eddie: 'Sara',
      scott: 'Virgil',
      crim: 'Samantha',
      trixie: 'Cris',
      lights: '',
      stagemanager: 'Lee',
      runningcrew:
        'Cate, Cherry, Cris, Hannah, Marco-X, Mariah, Molly, Sara, Tyler, Virgil',
    },
  },
  '111425': {
    date: new Date('November 14, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/4d11dbda-d2c8-4e2e-8b43-6898b331ee99',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Jeff',
      riff: 'Brad',
      magenta: 'Lindsay',
      columbia: 'Eden',
      rocky: 'Oscar',
      eddie: 'Cris',
      scott: 'Tori',
      crim: 'Marco-X',
      trixie: 'Hannah',
      lights: 'Lee',
      stagemanager: 'Leandra',
      runningcrew:
        'Cherry, Cris, Emma, Hannah, Lilka, Peaches, Sara, Silva, Tori',
    },
  },
  '111525': {
    date: new Date('November 15, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/startticketing/993e2dc1-6712-4dfd-b72b-afb69e2c9027/6cad59db-aa94-4b6f-820b-685e1337502e',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Petra',
      magenta: 'Lilka',
      columbia: 'Lady Morgan',
      rocky: 'Leandra',
      eddie: 'Nature',
      scott: 'Lindsay',
      crim: 'CG',
      trixie: 'Cherry',
      lights: 'Lee, Brian',
      stagemanager: 'Eden',
      runningcrew:
        'Cherry, Emma, Hannah, Lindsay, Marco-X, Nature, Peaches, Silva, Tori',
    },
  },
  '121225': {
    date: new Date('December 12, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/aba2b2e7-b064-5978-822f-c3f00db8bc27',
    cast: {
      frank: 'Kelly',
      janet: 'Leandra',
      brad: 'Rachel',
      riff: 'Brad',
      magenta: 'Sara',
      columbia: 'Emma',
      rocky: 'Eden',
      eddie: 'Cris',
      scott: 'Peaches',
      crim: 'Marco-X',
      trixie: 'Cris',
      lights: 'Lee, Brian',
      stagemanager: 'Damia',
      runningcrew: 'Cherry, Cris, Hannah, Lilka, Peaches, Sewrenity',
    },
  },
  '121325': {
    date: new Date('December 13, 2025'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/f1f2d8b4-75e6-5c02-a091-fc56f10ab156',
    hatNightPlayers: [
      'Brad',
      'Kelly',
      'Leandra',
      'Lilka',
      'Nature',
      'Petra',
      'Rachel',
      'Talia',
      'Sewrenity',
    ],
    cast: {
      crim: 'Hannah',
      trixie: 'CG',
      lights: 'Brian',
      stagemanager: 'Damia',
      runningcrew: 'CG, Cherry, Emma, Jack, Marco-X, Maslin, Peaches',
    },
  },
  '010926': {
    date: new Date('January 9, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/3a3e5476-092f-526e-996a-4fd04b90b0e7',
  },
  '011026': {
    date: new Date('January 10, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/ab8346b3-c442-57f2-a629-ba93f73d8911',
  },
  '021326': {
    date: new Date('February 13, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/645f1255-f1f0-58b6-b7c2-9359e53e25a4',
    cast: {
      frank: 'Oscar',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Petra',
      magenta: 'Lilka',
      columbia: 'Eden',
      rocky: 'Rachel',
      eddie: 'Marco-X',
      scott: 'Lindsay',
      crim: 'Hannah',
      trixie: 'CG',
      lights: 'Lee, Brian',
      stagemanager: 'Brad',
      runningcrew: 'CG, Leandra, Marco-X, Maslin, Silva, Sophia, Sewrenity',
    },
  },
  '021426': {
    date: new Date('February 14, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/8d2313b0-d99a-50bc-add6-8dfb67766b0e',
    cast: {
      frank: 'Giorgio',
      janet: 'Talia',
      brad: 'Lilka',
      riff: 'Brad',
      magenta: 'Lindsay',
      columbia: 'Nature',
      rocky: 'Sewrenity',
      eddie: 'Marco-X',
      scott: 'Cris',
      crim: 'Geoff',
      trixie: 'Cris',
      lights: 'Lee, Kelly',
      stagemanager: 'Eden',
      runningcrew: 'Cris, Hannah, Lauryn, Leandra, Marco, Silva',
    },
  },
  '031326': {
    date: new Date('March 13, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/32ed115b-a9ee-5790-870a-242111775114',
    cast: {
      frank: 'nuAlli',
      janet: 'Talia',
      brad: 'Rachel',
      riff: 'Brad',
      magenta: 'Lindsay',
      columbia: 'Nature',
      rocky: 'Jack',
      eddie: 'Sara',
      scott: 'Peaches',
      crim: 'Sam',
      trixie: 'Sam',
      lights: 'Lee, Eden, Brian',
      stagemanager: 'Kelly and Tyler',
      runningcrew:
        'Cherry, Hannah, Lilka, Maslin, Mike, Oscar, Peaches, Sara, Virgil',
    },
  },
  '031426': {
    date: new Date('March 14, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/f698ee9b-13b3-5f3b-9d75-e94d1b0f537a',
    cast: {
      frank: 'Rachel',
      janet: 'Hannah',
      brad: 'Cris',
      riff: 'Damia',
      magenta: 'Lilka',
      columbia: 'Lady Morgan',
      rocky: 'Eden',
      eddie: 'Marco-X',
      scott: 'Talia',
      crim: 'Lindsay',
      trixie: 'Talia',
      lights: 'Lee, Brian',
      stagemanager: 'Leandra',
      runningcrew: 'Marco-X, Mike, Peaches, Petra, Talia',
    },
  },
  '041026': {
    date: new Date('April 10, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/a450d418-39d5-584a-a22c-d957448903fe',
    cast: {
      frank: 'Rachel',
      janet: 'Kelly',
      brad: 'Brad',
      riff: 'Petra',
      magenta: 'Sewrenity',
      columbia: 'Eden',
      rocky: 'Jack',
      eddie: 'Sara',
      scott: 'Lindsay',
      crim: 'Marco-X',
      trixie: 'Cris',
      lights: 'Lee and Brian',
      stagemanager: 'Leandra and Lilka',
      runningcrew:
        'Cris, Gabi, Hannah, Lindsay, Molly2, Peaches, Sara, Silva, Talia',
    },
  },
  '041126': {
    date: new Date('April 11, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/d15eb104-1924-5d05-a529-68a8c3a566ec',
    cast: {
      frank: 'Kelly',
      janet: 'Talia',
      brad: 'Oscar',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Sewrenity',
      eddie: 'Lilka',
      scott: 'Peaches',
      crim: 'Brad',
      trixie: 'Gabi',
      lights: 'Lee and Brian',
      stagemanager: 'Eden',
      runningcrew:
        'CG, Cris, Eli, Gabi, Hannah, Lilka, Maslin, Molly2, Peaches, Rachel',
    },
  },
  '050826': {
    date: new Date('May 8, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/d2c1c2b0-ec2c-553c-a298-1a32b3918eba',
    cast: {
      frank: 'Rachel',
      janet: 'Hannah',
      brad: 'Cris',
      riff: 'Petra',
      magenta: 'Lilka',
      columbia: 'Leandra',
      rocky: 'Jack',
      eddie: 'Marco-X',
      scott: 'Lindsay',
      crim: 'Sara',
      trixie: 'Gabi',
      lights: 'Lee and Brian',
      stagemanager: 'Tyler',
      runningcrew: 'CG, Gabi, Lindsay, Mike, Molly2, Peaches, Sam, Zen',
    },
  },
  '050926': {
    date: new Date('May 9, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/8877f84e-308f-527a-9851-6fe77579a4c3',
    cast: {
      frank: 'Oscar',
      janet: 'Rachel',
      brad: 'Cris',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Sewrenity',
      eddie: 'Sara',
      scott: 'Peaches',
      crim: 'Geoff',
      trixie: 'Hannah',
      lights: 'Brian and Lee',
      stagemanager: 'Eden',
      runningcrew: 'Gabi, Hannah, Lilka, Marco-X, Mike, Molly2, Peaches, Eli',
    },
  },
  '061226': {
    date: new Date('June 12, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/dbe7c7aa-1ef4-58eb-a55b-6d11bf40ced1',
    cast: {
      frank: 'Nature',
      janet: 'Oscar',
      brad: 'Rachel',
      riff: 'Brad',
      magenta: 'Lilka',
      columbia: 'Petra',
      rocky: 'Jack',
      eddie: 'Cris',
      scott: 'Lindsay',
      crim: 'Marco-X',
      trixie: 'CG',
      lights: 'Lee, Brian',
      stagemanager: 'Kelly',
      runningcrew: 'Cherry, Cris, Gabi, Lindsay, Mike, Talia, Virgil, Zen',
    },
  },
  '061326': {
    date: new Date('June 13, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/ea9484bf-f921-54bd-a157-f7b3d57eb5ba',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Mike',
      magenta: 'Lindsay',
      columbia: 'Damia',
      rocky: 'Leandra',
      eddie: 'Marco-X',
      scott: 'CG',
      crim: 'Geoff',
      trixie: 'Gabi',
      lights: 'Lee, Brian',
      stagemanager: 'Eden',
      runningcrew: 'CG, Cherry, Gabi, Lilka, Marco-X',
    },
  },
  '071026': {
    date: new Date('July 10, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/0cc03508-4540-5a64-b8df-2787f8488a10',
    cast: {
      frank: 'Oscar',
      janet: 'Hannah',
      brad: 'Lilka',
      riff: 'Leandra',
      magenta: 'Cherry',
      columbia: 'Petra',
      rocky: 'Talia',
      eddie: 'Marco-X',
      scott: 'CG',
      crim: 'Lindsay',
      trixie: 'Zen',
      lights: 'Lee and Brian',
      stagemanager: 'Eden',
      runningcrew:
        'Amanda, CG, Gabi, Marco-X, Molly2, Molly3, Peaches, Rachel, Sewrenity, Zen',
    },
  },
  '071126': {
    date: new Date('July 11, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/2a955f51-84ae-5f75-95f1-cef5eedc66d8',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Sewrenity',
      eddie: 'Leandra',
      scott: 'Peaches',
      crim: 'Hannah',
      trixie: 'CG',
      lights: 'Lee and Brian',
      stagemanager: 'Eden',
      runningcrew: 'CG, Gabi, Leandra, Lilka, Molly2, Molly3, Peaches, Quinn',
    },
  },
  '081426': {
    date: new Date('August 14, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/cb1f7685-aac7-5748-844c-b9c320ce31a9',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Jeff',
      riff: 'Leandra',
      magenta: 'Sewrenity',
      columbia: 'Petra',
      rocky: 'Jack',
      eddie: 'Marco-X',
      scott: 'Lindsay',
      crim: 'Kristi',
      trixie: 'Cris',
      lights: 'Lee, Cherry',
      stagemanager: 'Eden',
      runningcrew: 'Brylie, Claire, Lexi, Lindsay, Marco-X, Molly2',
    },
  },
  '081526': {
    date: new Date('August 15, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/c970bafa-acac-5b8f-955d-6387b2439c60',
    cast: {
      frank: 'nuAlli',
      janet: 'Hannah',
      brad: 'Rachel',
      riff: 'Damia',
      magenta: 'Leandra',
      columbia: 'Lady Morgan',
      rocky: 'Sewrenity',
      eddie: 'Cris',
      scott: 'Geoff',
      crim: 'Lindsay',
      trixie: 'Cherry',
      lights: 'Lee, Sam',
      stagemanager: 'Eden',
      runningcrew:
        'Cherry, Cris, Gabi, Geoff, Jack, Lexi, Marco-X, Mike, Oscar, Talia, Tyler',
    },
  },
  '091126': {
    date: new Date('September 11, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/b71d0d54-3bd2-5364-997c-6a9c8ba128a9',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Petra',
      magenta: 'Lilka',
      columbia: 'Leandra',
      rocky: 'Kay Ray',
      eddie: 'Marco-X',
      scott: 'Peaches',
      crim: 'Lindsay',
      trixie: 'Cherry',
      lights: 'Brian, Brad, Molly3',
      stagemanager: 'Kelly',
      runningcrew:
        'Brylie, Cherry, Claire, Lexi, Marco-X, Meg, Nature, Peaches, Tyler, Zen',
    },
  },
  '091226': {
    date: new Date('September 12, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/a2e01243-9113-5c96-95b2-23b49377807b',
    cast: {
      frank: 'Oscar',
      janet: 'Rachel',
      brad: 'Brad',
      riff: 'Damia',
      magenta: 'Lindsay',
      columbia: 'Lady Morgan',
      rocky: 'Talia',
      eddie: 'Marco-X',
      scott: 'Peaches',
      crim: 'Kelly',
      trixie: 'Gabi',
      lights: 'Molly3, Kelly',
      stagemanager: 'Leandra',
      runningcrew: 'Hannah, Gabi, Marco-X, Peaches, Cris, Virgil',
    },
  },
  '100926': {
    date: new Date('October 9, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/97a3364a-3bfb-5634-a939-5f6a7bd15112',
  },
  '101026': {
    date: new Date('October 10, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/5d957df6-e31f-5eaa-96cd-96ec0fde37fd',
  },
  '102326': {
    date: new Date('October 23, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/f527f78b-a8c4-5827-8677-10918d3ed959',
    cast: {
      frank: 'Rachel',
      janet: 'Hannah',
      brad: 'Oscar',
      riff: 'Brad',
      magenta: 'Lindsay',
      columbia: 'Leandra',
      rocky: 'Jack',
      eddie: 'Cris',
      scott: 'Peaches',
      crim: 'Kelly',
      trixie: 'Cris',
      lights: 'Lee and Brian',
      stagemanager: 'Eden',
      runningcrew:
        'Augustus, Cris, Dana, Lexi, Lilka, Marco-X, Meg, Peaches, Talia, Virgil',
    },
  },
  '102426': {
    date: new Date('October 24, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/033679b2-cad9-504a-ab0f-5b9641109279',
    cast: {
      frank: 'Kelly',
      janet: 'Oscar',
      brad: 'Cris',
      riff: 'Dana',
      magenta: 'Lilka',
      columbia: 'Lady Morgan',
      rocky: 'Leandra',
      eddie: 'Marco-X',
      scott: 'Lindsay',
      crim: 'Brad',
      trixie: 'Eden',
      lights: 'Lee and Sam',
      stagemanager: 'Eden',
      runningcrew: 'Brylie, Lindsay, Marco-X, Mike, Molly2, Peaches, Tyler',
    },
  },
  '103126': {
    date: new Date('October 31, 2026'),
    time: '8:00pm',
    location: 'Lincoln Theatre',
    locationLink:
      'https://www.thelincolndc.com/e/the-rocky-horror-picture-show/',
    ticketLink:
      'https://www.ticketmaster.com/the-rocky-horror-picture-show-washington-district-of-columbia-10-31-2026/event/150064B3991F54F6?_gl=1*ijr6l1*_ga*MzI5MzgzNTU1LjE3ODgyOTc5NDM.*_ga_2N5K4XJ2XP*czE3ODgyOTc5NDMkbzEkZzEkdDE3ODgyOTc5NTgkajQ1JGwwJGgw',
    cast: {
      frank: 'Rachel',
      janet: 'Talia',
      brad: 'Cris',
      riff: 'Petra',
      magenta: 'Kelly',
      columbia: 'Lady Morgan',
      rocky: 'Jack',
      eddie: 'Marco-X',
      scott: 'Dana',
      crim: 'Brad',
      trixie: 'Gabi and Oscar',
      stagemanager: 'Eden',
      runningcrew:
        'Brian, Sam, Lee, Tyler, Oscar, Leandra, Augustus, Dana, Gabi, Hannah, Marco-X, Molly2, Molly3, Zen',
    },
  },
  '111326': {
    date: new Date('November 13, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/849461c0-0ded-5bb2-8a7d-cedaa6ab2b1b',
    cast: {
      frank: "Kelly",
      janet: "Talia",
      brad: "Lilka",
      riff: "Brad",
      magenta: "Lindsay",
      columbia: "Leandra",
      rocky: "Rachel",
      eddie: "Cris",
      scott: "Jack",
      crim: "Gabi",
      trixie: "Taz",
      lights: "Lee and Brian",
      stagemanager: "Eden",
      runningcrew: "Claire, Cris, Jack, Marco-X, Meg, Taz, Willow, Sara"
    }
  },
  '111426': {
    date: new Date('November 14, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink:
      'https://booking.landmarktheatres.com/launch/ticketing/ecde5968-25ca-5dfd-b628-545e1480bfe5',
    cast: {
      frank: "Leandra",
      janet: "Rachel",
      brad: "Cris",
      riff: "Brad",
      magenta: "Kelly",
      columbia: "Petra",
      rocky: "Talia",
      eddie: "Lilka",
      scott: "Geoff",
      crim: "Lindsay",
      trixie: "Talia",
      lights: "Lee and Molly3",
      stagemanager: "Eden",
      runningcrew: "Gabi, Geoff, Lilka, Peaches, Willow"
    }
  },
  '121126': {
    date: new Date('December 11, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink: 'https://booking.landmarktheatres.com/launch/ticketing/19702215-004c-51e0-9eae-36b77965d51d'
  },
  '121226': {
    date: new Date('December 12, 2026'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/',
    ticketLink: 'https://booking.landmarktheatres.com/launch/ticketing/d0431cfd-559a-58b0-bf88-af3405c10f66'
  },
  '01082027': {
    date: new Date('January 8, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '01092027': {
    date: new Date('January 9, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '02122027': {
    date: new Date('February 12, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '02132027': {
    date: new Date('February 13, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '03122027': {
    date: new Date('March 12, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '03132027': {
    date: new Date('March 13, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '04092027': {
    date: new Date('April 9, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '04102027': {
    date: new Date('April 10, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '05142027': {
    date: new Date('May 14, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '05152027': {
    date: new Date('May 15, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '06112027': {
    date: new Date('June 11, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '06122027': {
    date: new Date('June 12, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '07092027': {
    date: new Date('July 9, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '07102027': {
    date: new Date('July 10, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '08132027': {
    date: new Date('August 13, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '08142027': {
    date: new Date('August 14, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '09102027': {
    date: new Date('September 10, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '09112027': {
    date: new Date('September 11, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '10082027': {
    date: new Date('October 8, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '10092027': {
    date: new Date('October 9, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '11122027': {
    date: new Date('November 12, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '11132027': {
    date: new Date('November 13, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '12102027': {
    date: new Date('December 10, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  },
  '12112027': {
    date: new Date('December 11, 2027'),
    time: '10:30pm',
    location: 'Landmark Bethesda Row Cinema',
    locationLink:
      'https://www.landmarktheatres.com/our-locations/x06c1-landmark-bethesda-row-cinema/'
  }
};
