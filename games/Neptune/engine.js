
/**
 * Space Voyage to Neptune, 2100 - JavaScript remake (game engine)
 *
 * Original game : "Space Voyage to Neptune, 2100" (BASIC listing)
 * Original author: David H. Ahl, (c) 1986
 * Original notice: "(c) by David H. Ahl, 1986"
 *
 * This is a modern reimplementation of the original BASIC program.
 * All credit for the game design, rules and scenario goes to the
 * original author. The engine below contains no DOM access so that
 * it can be unit tested with Node.js (node --test).
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api; // Node.js (tests)
  } else {
    root.NeptuneEngine = api; // Browser
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Trip stops. "distance" is the length (in million miles) of the leg
  // that STARTS at this stop. Neptune is the final stop.
  const STOPS = Object.freeze([
    Object.freeze({ name: 'Earth', distance: 391 }),
    Object.freeze({ name: 'Callisto', distance: 403 }),
    Object.freeze({ name: 'Titan', distance: 446 }),
    Object.freeze({ name: 'Alpha 1', distance: 447 }),
    Object.freeze({ name: 'Ariel', distance: 507 }),
    Object.freeze({ name: 'Theta 2', distance: 507 }),
    Object.freeze({ name: 'Neptune', distance: 0 }),
  ]);

  const LEG_COUNT = STOPS.length - 1; // 6 legs
  const TOTAL_DISTANCE = STOPS.reduce((sum, stop) => sum + stop.distance, 0); // 2701

  // Magic numbers of the original program, gathered in one place.
  const RULES = Object.freeze({
    startFuel: 3000,
    startCells: 120,
    minFuelReserve: 1500, // fuel that must remain after buying cells
    minCells: 50, // the reactor needs at least 50 cells
    solarBase: 56, // solar share (%) = 56 - 8 * segment
    solarStep: 8,
    fuelPerEfficiencyPoint: 40, // 40 lb of fuel = +1% efficiency
    maxEfficiency: 104,
    mphPerEfficiencyPoint: 513.89, // 100% = 51,389 mph
    daysScale: 41667, // 1,000,000 miles / 24 hours, rounded as in the original
    spentFuelPerCell: 20, // spent fuel needed to run one breeder cell
    seedFuelPerCell: 5, // primary fuel needed to seed one breeder cell
    perfectTripDays: 2190, // 6 years
    outstandingMarginDays: 30,
    estimateDaysPerMillionMiles: 0.81,
    returnDaysNumerator: 42250,
    returnMinDays: 405,
    comfortableReturnCells: 105,
  });

  const RATING_TEXT = Object.freeze({
    outstanding: 'Congratulations! Outstanding job!',
    excellent: 'excellent (room for slight improvement).',
    quiteGood: 'quite good (but could be better).',
    marginal: 'marginal (could do much better).',
    abysmal: 'abysmal (need lots more practice).',
  });
  const LATE_RATINGS = ['excellent', 'quiteGood', 'marginal', 'abysmal'];

  const ok = () => ({ ok: true });
  const fail = (error) => ({ ok: false, error });
  const isCount = (value) => Number.isInteger(value) && value >= 0;
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'}`;

  /** Solar contribution (%) for a 1-based segment number. */
  function solarPercent(segment) {
    return RULES.solarBase - segment * RULES.solarStep;
  }

  /** Engine efficiency (%) for a segment and an amount of nuclear fuel. */
  function computeEfficiency(segment, fuelUsed) {
    return Math.min(
      solarPercent(segment) + fuelUsed / RULES.fuelPerEfficiencyPoint,
      RULES.maxEfficiency
    );
  }

  /** Formats a number of days as "X years, Y months, Z days". */
  function formatDuration(days) {
    const total = Math.floor(days);
    const years = Math.floor(total / 365);
    const months = Math.floor((total / 365 - years) * 12);
    const rest = Math.max(0, Math.floor(total - years * 365 - months * 30.5));
    const parts = [];
    if (years > 0) parts.push(plural(years, 'year'));
    if (months > 0) parts.push(plural(months, 'month'));
    if (rest > 0) parts.push(plural(rest, 'day'));
    return parts.length > 0 ? parts.join(', ') : '0 days';
  }

  /** Rates a finished trip from its total duration in days. */
  function rateTrip(totalDays) {
    if (totalDays <= RULES.perfectTripDays + RULES.outstandingMarginDays) {
      return { onTime: true, overDays: 0, rating: 'outstanding', ratingText: RATING_TEXT.outstanding };
    }
    const overDays = totalDays - RULES.perfectTripDays;
    const index = Math.min(Math.floor(overDays / 365), LATE_RATINGS.length - 1);
    const rating = LATE_RATINGS[index];
    return { onTime: false, overDays, rating, ratingText: RATING_TEXT[rating] };
  }

  /** Estimated duration (days) of the return trip to Theta 2. */
  function returnTripDays(fuel) {
    const days = RULES.returnDaysNumerator / (8 + fuel / RULES.fuelPerEfficiencyPoint);
    return Math.max(RULES.returnMinDays, days);
  }

  /**
   * Creates a new game.
   * @param {() => number} rng - random source returning [0, 1). Injectable for tests.
   */
  function createGame(rng = Math.random) {
    const rollTradeRate = () => Math.floor(150 + 80 * rng());

    // "segment" is 1-based, as in the original: segment N goes from
    // STOPS[N - 1] to STOPS[N]. segment === 7 means "arrived at Neptune".
    const state = {
      segment: 1,
      distanceDone: 0,
      totalDays: 0,
      fuel: RULES.startFuel,
      cells: RULES.startCells,
      tradeRate: rollTradeRate(),
      lastLeg: null,
    };

    const isFinished = () => state.segment > LEG_COUNT;

    /** Read-only snapshot of everything the UI needs. */
    function getStatus() {
      const finished = isFinished();
      return {
        segment: state.segment,
        finished,
        location: STOPS[state.segment - 1].name,
        nextStop: finished ? null : STOPS[state.segment].name,
        distanceDone: state.distanceDone,
        distanceToNeptune: TOTAL_DISTANCE - state.distanceDone,
        solarPercent: finished ? 0 : solarPercent(state.segment),
        fuel: state.fuel,
        cells: state.cells,
        tradeRate: state.tradeRate,
        totalDays: state.totalDays,
        estimatedDays: Math.floor(RULES.estimateDaysPerMillionMiles * state.distanceDone),
        lastLeg: state.lastLeg,
      };
    }

    /** Maximum numbers of cells the player may buy or sell right now. */
    function tradeLimits() {
      return {
        maxBuy: Math.max(0, Math.floor((state.fuel - RULES.minFuelReserve - 1) / state.tradeRate)),
        maxSell: Math.max(0, state.cells - RULES.minCells),
      };
    }

    function validateTrade(buy, sell) {
      if (!isCount(buy) || !isCount(sell)) {
        return fail('Please enter whole numbers (0 or more).');
      }
      if (buy > 0 && sell > 0) {
        return fail('Choose either buying or selling cells, not both.');
      }
      if (buy > 0 && state.fuel - buy * state.tradeRate <= RULES.minFuelReserve) {
        return fail("That doesn't leave enough fuel to run the engines.");
      }
      if (sell > 0 && state.cells - sell < RULES.minCells) {
        return fail(
          `That would leave only ${state.cells - sell} cells. ` +
          `The reactor requires a minimum of ${RULES.minCells} cells to remain operational.`
        );
      }
      return ok();
    }

    /** Buys or sells cells. May be called several times before sailing. */
    function trade(buy, sell) {
      const check = validateTrade(buy, sell);
      if (!check.ok) return check;
      state.fuel += (sell - buy) * state.tradeRate;
      state.cells += buy - sell;
      return { ok: true, fuelDelta: (sell - buy) * state.tradeRate };
    }

    function validateBurn(fuelUsed, cellsUsed) {
      if (!isCount(fuelUsed) || !isCount(cellsUsed)) {
        return fail('Please enter whole numbers (0 or more).');
      }
      if (fuelUsed > state.fuel) {
        return fail("That's more fuel than you have.");
      }
      if (cellsUsed > state.cells) {
        return fail("You don't have that many cells.");
      }
      if (cellsUsed > fuelUsed / RULES.spentFuelPerCell) {
        return fail(
          'The spent fuel from your engines is only enough to operate ' +
          `${Math.floor(fuelUsed / RULES.spentFuelPerCell)} breeder reactor cells.`
        );
      }
      const fuelLeft = state.fuel - fuelUsed;
      if (cellsUsed * RULES.seedFuelPerCell > fuelLeft) {
        return fail(
          `You have only enough fuel to seed ${Math.floor(fuelLeft / RULES.seedFuelPerCell)} breeder cells.`
        );
      }
      return ok();
    }

    /**
     * Fuel budget of a planned burn: the stock the segment needs (fuel burned
     * plus seed fuel), what is missing, and how many cells would have to be
     * sold at the current rate to cover the gap.
     */
    function planFuel(fuelUsed, cellsUsed) {
      const needed = fuelUsed + RULES.seedFuelPerCell * cellsUsed;
      const shortfall = Math.max(0, needed - state.fuel);
      return { needed, shortfall, cellsToSell: Math.ceil(shortfall / state.tradeRate) };
    }

    /** Plays one trip segment. Random draws keep the original order. */
    function sail(fuelUsed, cellsUsed) {
      if (isFinished()) return fail('The voyage is already over.');
      const check = validateBurn(fuelUsed, cellsUsed);
      if (!check.ok) return check;

      const segment = state.segment;
      const miles = STOPS[segment - 1].distance;

      state.fuel -= fuelUsed + RULES.seedFuelPerCell * cellsUsed;

      // 10% chance of an engine malfunction (30% speed loss at most).
      let efficiency = computeEfficiency(segment, fuelUsed);
      const engineRoll = rng();
      let malfunction = null;
      if (engineRoll < 0.1) {
        malfunction = { reductionPercent: Math.floor(300 * engineRoll) };
        efficiency *= 1 - 3 * engineRoll;
      }

      const speedMph = efficiency * RULES.mphPerEfficiencyPoint;
      const days = Math.floor((miles * RULES.daysScale) / speedMph);

      // The breeder reactor turns spent fuel into new primary fuel.
      const fuelPerCell = Math.floor(16 + 18 * rng());
      state.fuel += fuelPerCell * cellsUsed;

      // 20% chance that part of the stored fuel decays.
      // Fix: "decayed" is a fresh local value on each leg (the BASIC
      // original reused a stale FUDCY and re-applied it every segment).
      const decayRoll = rng();
      const decayed = decayRoll < 0.2 ? Math.floor(decayRoll * state.fuel) : 0;
      state.fuel -= decayed;

      const leg = Object.freeze({
        segment,
        from: STOPS[segment - 1].name,
        to: STOPS[segment].name,
        miles,
        days,
        speedMph: Math.floor(speedMph),
        cellsUsed,
        fuelPerCell,
        decayed,
        malfunction,
      });

      state.distanceDone += miles;
      state.totalDays += days;
      state.segment += 1;
      state.lastLeg = leg;
      if (!isFinished()) state.tradeRate = rollTradeRate();

      return { ok: true, leg };
    }

    /** End-of-trip summary, or null while the trip is not finished. */
    function getSummary() {
      if (!isFinished()) return null;
      return {
        totalDays: state.totalDays,
        ...rateTrip(state.totalDays),
        fuel: state.fuel,
        cells: state.cells,
        returnComfortable: state.cells >= RULES.comfortableReturnCells,
        returnDays: returnTripDays(state.fuel),
      };
    }

    return { getStatus, tradeLimits, validateTrade, trade, validateBurn, planFuel, sail, getSummary };
  }

  return Object.freeze({
    STOPS,
    RULES,
    TOTAL_DISTANCE,
    createGame,
    solarPercent,
    computeEfficiency,
    formatDuration,
    rateTrip,
    returnTripDays,
  });
}));
// [EOF]
