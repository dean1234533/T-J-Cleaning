// ─────────────────────────────────────────────────────────────
//  PRIVATE TRAVEL SETTINGS — server-side only, never sent to the browser.
//  Edit these to match the owner's real bus journeys.
//
//  Zones are matched by postcode "outward code" (the first half, e.g. LS6, BD10).
//  Distance is only a rough straight-line hint — it is NOT bus time or cost.
//  The owner can always override the allowance per enquiry in /admin.
//
//  allowance: default £ travel allowance to suggest (null = assess individually)
// ─────────────────────────────────────────────────────────────
export const zones = {
  local: {
    label: 'Local Leeds area — standard travel allowance',
    outward: ['LS1', 'LS2', 'LS3', 'LS4', 'LS5', 'LS6', 'LS7', 'LS8'], // EDIT
    allowance: null, // e.g. 3 — set once confirmed
  },
  extended: {
    label: 'Extended Leeds area — additional travel allowance',
    outward: ['LS9', 'LS10', 'LS11', 'LS12', 'LS13', 'LS14', 'LS15', 'LS16', 'LS17', 'LS18', 'LS19', 'LS25', 'LS26', 'LS27', 'LS28'], // EDIT
    allowance: null,
  },
  surrounding: {
    label: 'Surrounding area — travel individually assessed',
    outward: ['BD1', 'BD2', 'BD3', 'BD4', 'BD10', 'BD11', 'BD17', 'BD18', 'WF1', 'WF2', 'WF3', 'WF10', 'LS20', 'LS21', 'LS22', 'LS23', 'LS24', 'HG3'], // EDIT
    allowance: null, // always assessed by hand
  },
};

export const outside = { label: 'Outside service area — enquiry subject to approval', allowance: null };

// Optional: a rough distance hint in miles beyond which an unlisted postcode is "outside".
export const maxHintMiles = 20;
