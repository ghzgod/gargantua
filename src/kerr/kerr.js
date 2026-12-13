// Kerr metric in ingoing Kerr-Schild Cartesian coordinates, f64, with the timelike geodesic integrator.
// Units G = c = M = 1. Positions and covariant momenta are in Kerr-Schild Cartesian coordinates
// (X, Y, Z) with the spin axis along +Z; world space is y-up with the hole at the origin:
//   X = x, Y = - z, Z = y   (right-handed: x cross ( - z ) = y)
// Signature ( -, +, +, + ). Massive bodies use pt < 0 (future-directed).
//
// Every function takes an optional trailing `par` (default: the shared `shipParams`) so a state for
// another spin can be built without touching the shared one.
//
// par.chart 'in' is the ingoing form, regular across the future horizon that a falling ship crosses;
// 'out' is the outgoing form. The only difference is the null vector:
// l_i(in) = ( rX + aY, rY - aX )/( r^2 + a^2 ), Z/r and l_i(out) = -l_i(in)|_(a -> -a).

export const horizonOf = ( a ) => 1 + Math.sqrt( Math.max( 1 - a * a, 0 ) );

export const makeParams = ( a, chart = 'in' ) => ( { spin: a, rHorizon: horizonOf( a ), chart } );

// the shared parameters for the game spin
export const shipParams = makeParams( 0.94, 'in' );

// one cached parameter set per spin value
const cache = new Map();
export function paramsFor( a ) {

	let p = cache.get( a );
	if ( ! p ) cache.set( a, p = makeParams( a, 'in' ) );
	return p;

}

// ---------------------------------------------------------------------------------- coordinates

// world (y-up) <-> Kerr-Schild Cartesian; a pure axis permutation, so it serves points and vectors
export function toKS( p ) {

	return [ p[ 0 ], - p[ 2 ], p[ 1 ] ];

}

export function fromKS( P ) {

	return [ P[ 0 ], P[ 2 ], - P[ 1 ] ];

}

// ---------------------------------------------------------------------------------- dual numbers

// forward-mode duals [ value, d/dX, d/dY, d/dZ ]: one pass gives the metric functions and their
// spatial gradient, which is all the Hamiltonian flow needs (the metric is stationary)
export const dConst = ( c ) => [ c, 0, 0, 0 ];
export const dAdd = ( a, b ) => [ a[ 0 ] + b[ 0 ], a[ 1 ] + b[ 1 ], a[ 2 ] + b[ 2 ], a[ 3 ] + b[ 3 ] ];
export const dSub = ( a, b ) => [ a[ 0 ] - b[ 0 ], a[ 1 ] - b[ 1 ], a[ 2 ] - b[ 2 ], a[ 3 ] - b[ 3 ] ];
export const dMul = ( a, b ) => [ a[ 0 ] * b[ 0 ], a[ 1 ] * b[ 0 ] + b[ 1 ] * a[ 0 ], a[ 2 ] * b[ 0 ] + b[ 2 ] * a[ 0 ], a[ 3 ] * b[ 0 ] + b[ 3 ] * a[ 0 ] ];
export const dScale = ( a, k ) => [ a[ 0 ] * k, a[ 1 ] * k, a[ 2 ] * k, a[ 3 ] * k ];

export function dDiv( a, b ) {

	const inv = 1 / b[ 0 ];
	const q = a[ 0 ] * inv;
	return [ q, ( a[ 1 ] - b[ 1 ] * q ) * inv, ( a[ 2 ] - b[ 2 ] * q ) * inv, ( a[ 3 ] - b[ 3 ] * q ) * inv ];

}

export function dSqrt( a ) {

	const s = Math.sqrt( Math.max( a[ 0 ], 1e-300 ) );
	const k = 0.5 / s;
	return [ s, a[ 1 ] * k, a[ 2 ] * k, a[ 3 ] * k ];

}

// ---------------------------------------------------------------------------------- metric

// Boyer-Lindquist r from KS Cartesian: r^2 = 1/2 ( w + sqrt( w^2 + 4 a^2 Z^2 ) ), w = |P|^2 - a^2
// (named `radius`: the WGSL kerrR would strip to a bare `r`, which every caller shadows)
export function radius( P, par = shipParams ) {

	const a = par.spin;
	const w = P[ 0 ] * P[ 0 ] + P[ 1 ] * P[ 1 ] + P[ 2 ] * P[ 2 ] - a * a;
	return Math.sqrt( Math.max( 0.5 * ( w + Math.sqrt( w * w + 4 * a * a * P[ 2 ] * P[ 2 ] ) ), 1e-300 ) );

}

// r, f and the spatial null vector as duals
function geom( P, par ) {

	const a = par.spin;
	const X = [ P[ 0 ], 1, 0, 0 ], Y = [ P[ 1 ], 0, 1, 0 ], Z = [ P[ 2 ], 0, 0, 1 ];
	const ZZ = dMul( Z, Z );
	const w = dSub( dAdd( dAdd( dMul( X, X ), dMul( Y, Y ) ), ZZ ), dConst( a * a ) );
	const r2 = dScale( dAdd( w, dSqrt( dAdd( dMul( w, w ), dScale( ZZ, 4 * a * a ) ) ) ), 0.5 );
	const r = dSqrt( r2 );
	const f = dDiv( dScale( dMul( r2, r ), 2 ), dAdd( dMul( r2, r2 ), dScale( ZZ, a * a ) ) );
	const inv = dDiv( dConst( 1 ), dAdd( r2, dConst( a * a ) ) );
	// ingoing: s = 1, al = a; outgoing: s = -1, al = -a (l(out) = -l(in) with a -> -a)
	const s = par.chart === 'in' ? 1 : - 1, al = s * a;
	return {
		r, f,
		lx: dScale( dMul( dAdd( dMul( r, X ), dScale( Y, al ) ), inv ), s ),
		ly: dScale( dMul( dSub( dMul( r, Y ), dScale( X, al ) ), inv ), s ),
		lz: dScale( dDiv( Z, r ), s ),
	};

}

// f = 2 r^3 / ( r^4 + a^2 Z^2 )
export function metricF( P, par = shipParams ) {

	return geom( P, par ).f[ 0 ];

}

// spatial part of the covariant null vector l_mu = ( 1, lx, ly, lz )
export function nullVector( P, par = shipParams ) {

	const g = geom( P, par );
	return [ g.lx[ 0 ], g.ly[ 0 ], g.lz[ 0 ] ];

}

// g_mu_nu = eta + f l_mu l_nu (4x4, order t X Y Z)
export function metric( P, par = shipParams ) {

	const f = metricF( P, par );
	const l = [ 1, ...nullVector( P, par ) ];
	const eta = [ - 1, 1, 1, 1 ];
	return l.map( ( li, i ) => l.map( ( lj, j ) => ( i === j ? eta[ i ] : 0 ) + f * li * lj ) );

}

// g^mu_nu = eta - f l^mu l^nu with l^mu = ( -1, lx, ly, lz )
export function inverseMetric( P, par = shipParams ) {

	const f = metricF( P, par );
	const l = [ - 1, ...nullVector( P, par ) ];
	const eta = [ - 1, 1, 1, 1 ];
	return l.map( ( li, i ) => l.map( ( lj, j ) => ( i === j ? eta[ i ] : 0 ) - f * li * lj ) );

}

// ---------------------------------------------------------------------------------- geodesic flow

// H = 1/2 g^mu_nu p_mu p_nu = 1/2 ( -pt^2 + |p|^2 ) - 1/2 f L^2, L = l^mu p_mu = -pt + p . l
export function hamiltonian( P, p, pt, par = shipParams ) {

	const f = metricF( P, par );
	const l = nullVector( P, par );
	const L = - pt + p[ 0 ] * l[ 0 ] + p[ 1 ] * l[ 1 ] + p[ 2 ] * l[ 2 ];
	return 0.5 * ( - pt * pt + p[ 0 ] * p[ 0 ] + p[ 1 ] * p[ 1 ] + p[ 2 ] * p[ 2 ] ) - 0.5 * f * L * L;

}

// dX^i/dl = dH/dp_i = p_i - f L l_i ; dp_i/dl = -dH/dX^i = 1/2 d_i( f L^2 ) = 1/2 ( L^2 d_i f + 2 f L d_i L )
// pt is conserved (stationary metric) and not integrated.
export function rhs( P, p, pt, par = shipParams ) {

	const g = geom( P, par );
	const l = [ g.lx[ 0 ], g.ly[ 0 ], g.lz[ 0 ] ];
	const L = - pt + p[ 0 ] * l[ 0 ] + p[ 1 ] * l[ 1 ] + p[ 2 ] * l[ 2 ];
	const f = g.f[ 0 ];
	const dP = [ 0, 1, 2 ].map( ( i ) => p[ i ] - f * L * l[ i ] );
	const dp = [ 1, 2, 3 ].map( ( k ) => {

		const dL = p[ 0 ] * g.lx[ k ] + p[ 1 ] * g.ly[ k ] + p[ 2 ] * g.lz[ k ];
		return 0.5 * ( L * L * g.f[ k ] + 2 * f * L * dL );

	} );
	return { dP, dp };

}

const axpy = ( a, k, b ) => [ a[ 0 ] + k * b[ 0 ], a[ 1 ] + k * b[ 1 ], a[ 2 ] + k * b[ 2 ] ];

// classic RK4; `extra` is a constant addition to dp/dl (ship thrust), zero for photons
export function stepRK4( P, p, pt, h, par = shipParams, extra = null ) {

	const f = ( Q, q ) => {

		const d = rhs( Q, q, pt, par );
		if ( extra ) d.dp = d.dp.map( ( v, i ) => v + extra[ i ] );
		return d;

	};

	const k1 = f( P, p );
	const k2 = f( axpy( P, 0.5 * h, k1.dP ), axpy( p, 0.5 * h, k1.dp ) );
	const k3 = f( axpy( P, 0.5 * h, k2.dP ), axpy( p, 0.5 * h, k2.dp ) );
	const k4 = f( axpy( P, h, k3.dP ), axpy( p, h, k3.dp ) );
	const sum = ( a, b, c, d ) => [ 0, 1, 2 ].map( ( i ) => ( a[ i ] + 2 * b[ i ] + 2 * c[ i ] + d[ i ] ) * h / 6 );
	const dP = sum( k1.dP, k2.dP, k3.dP, k4.dP );
	const dp = sum( k1.dp, k2.dp, k3.dp, k4.dp );
	return { P: [ P[ 0 ] + dP[ 0 ], P[ 1 ] + dP[ 1 ], P[ 2 ] + dP[ 2 ] ], p: [ p[ 0 ] + dp[ 0 ], p[ 1 ] + dp[ 1 ], p[ 2 ] + dp[ 2 ] ] };

}

// ---------------------------------------------------------------------------------- ship

// Ship functions default to shipParams (ingoing chart). A state built here is not in the photon
// chart: the two Cartesian frames differ by a rotation about Z that depends on r (it vanishes at
// infinity and for a = 0), so a camera on the ship needs that conversion before it seeds a ray.

// dt/dtau = g^t_mu p_mu = eta^tt pt - f l^t ( l^mu p_mu ) with eta^tt = -1 and l^t = -1,
//         = -pt + f L
export function shipTimeRate( P, p, pt, par = shipParams ) {

	const f = metricF( P, par );
	const l = nullVector( P, par );
	const L = - pt + p[ 0 ] * l[ 0 ] + p[ 1 ] * l[ 1 ] + p[ 2 ] * l[ 2 ];
	return - pt + f * L;

}

// Mass 1 normalisation g^mu_nu p_mu p_nu = -1 (H = -1/2) with L = -pt + q, q = p . l, is
//   -( 1 + f ) pt^2 + 2 f q pt + |p|^2 - f q^2 + 1 = 0
//   pt = ( f q +- sqrt( f^2 q^2 + ( 1 + f ) ( |p|^2 - f q^2 + 1 ) ) ) / ( 1 + f )
// Future-directed massive bodies have energy -pt > 0, so take the negative (lower) root. When
// |p|^2 - f q^2 + 1 > 0 the roots have opposite signs and this is the only negative one.
export function solvePt( P, p, par = shipParams ) {

	const f = metricF( P, par );
	const l = nullVector( P, par );
	const q = p[ 0 ] * l[ 0 ] + p[ 1 ] * l[ 1 ] + p[ 2 ] * l[ 2 ];
	const pp = p[ 0 ] * p[ 0 ] + p[ 1 ] * p[ 1 ] + p[ 2 ] * p[ 2 ];
	const D = f * f * q * q + ( 1 + f ) * ( pp - f * q * q + 1 );
	return ( f * q - Math.sqrt( Math.max( D, 0 ) ) ) / ( 1 + f );

}

// state = { P: [X,Y,Z] KS, p: [pX,pY,pZ] covariant, pt, tau, t }, mutated and returned.
// thrustWorld: acceleration in world axes (c per M). RK4 substeps hold pt fixed (the RHS only
// depends on it through L) and add the KS-converted thrust to dp_i/dtau; pt is then re-solved
// from the mass-shell constraint, which is where thrust changes the energy.
// t advances by the trapezoid of dt/dtau at both ends of the step.
export function shipStep( state, thrustWorld, h, par = shipParams ) {

	const rate0 = shipTimeRate( state.P, state.p, state.pt, par );
	const next = stepRK4( state.P, state.p, state.pt, h, par, toKS( thrustWorld || [ 0, 0, 0 ] ) );
	state.P = next.P;
	state.p = next.p;
	state.pt = solvePt( state.P, state.p, par );
	const rate1 = shipTimeRate( state.P, state.p, state.pt, par );
	state.t += 0.5 * h * ( rate0 + rate1 );
	state.tau += h;
	return state;

}

// Prograde circular equatorial orbit at Boyer-Lindquist radius r. On the equator X^2 + Y^2 = r^2 + a^2.
// u^mu = u^t ( 1, -Omega Y, Omega X, 0 ) is a rigid rotation in KS Cartesian; p_mu = g_mu_nu u^nu =
// eta_mu_nu u^nu + f l_mu ( l_nu u^nu ).
export function circularOrbitState( r, a, phase = 0, chart = 'in' ) {

	const par = makeParams( a, chart );
	const rho = Math.sqrt( r * r + a * a );
	const P = [ rho * Math.cos( phase ), rho * Math.sin( phase ), 0 ];
	const omega = 1 / ( Math.pow( r, 1.5 ) + a );
	const ut = ( Math.pow( r, 1.5 ) + a ) / ( Math.pow( r, 0.75 ) * Math.sqrt( Math.pow( r, 1.5 ) - 3 * Math.sqrt( r ) + 2 * a ) );
	const u = [ ut, - ut * omega * P[ 1 ], ut * omega * P[ 0 ], 0 ];
	const f = metricF( P, par );
	const l = [ 1, ...nullVector( P, par ) ];
	const lu = l[ 0 ] * u[ 0 ] + l[ 1 ] * u[ 1 ] + l[ 2 ] * u[ 2 ] + l[ 3 ] * u[ 3 ];
	return {
		P,
		p: [ u[ 1 ] + f * l[ 1 ] * lu, u[ 2 ] + f * l[ 2 ] * lu, u[ 3 ] + f * l[ 3 ] * lu ],
		pt: - u[ 0 ] + f * l[ 0 ] * lu,
		tau: 0,
		t: 0,
	};

}
