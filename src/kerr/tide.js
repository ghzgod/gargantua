// Tidal acceleration of the hole, the shared math of the stretch at the end of a plunge.
const G_MSUN = 1.32712440018e20; // m^3 s^-2
const C = 299792458; // m s^-1
const G0 = 9.80665; // m s^-2
export const MASS_MSUN = 1e8; // the hole, in solar masses

// gravitational radius GM / c^2 of the hole, metres
export const RG = G_MSUN * MASS_MSUN / ( C * C );

// radial tidal acceleration 2GM / R^3 per metre of separation, in g, at radius r ( units of M )
export function tidalGPerM( r, massMsun = MASS_MSUN ) {

	const rg = G_MSUN * massMsun / ( C * C );
	return 2 * C * C / ( rg * rg * r * r * r ) / G0;

}

// the same quantity in geometric units: principal eigenvalue of the tidal tensor, M^-2
export const tideEigen = ( r ) => 2 / ( r * r * r );
