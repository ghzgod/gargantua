// Four-vector helpers for the ship in the ingoing chart (G = c = M = 1, f64).
import { radius, inverseMetric, metric, shipParams } from './kerr.js';

export function mulMV( M, v ) {

	return M.map( ( row ) => row[ 0 ] * v[ 0 ] + row[ 1 ] * v[ 1 ] + row[ 2 ] * v[ 2 ] + row[ 3 ] * v[ 3 ] );

}

export function invert4( M ) {

	// Gauss-Jordan on a copy
	const n = 4, A = M.map( ( r, i ) => [ ...r, ...[ 0, 1, 2, 3 ].map( ( j ) => ( i === j ? 1 : 0 ) ) ] );
	for ( let c = 0; c < n; c ++ ) {

		let p = c;
		for ( let i = c + 1; i < n; i ++ ) if ( Math.abs( A[ i ][ c ] ) > Math.abs( A[ p ][ c ] ) ) p = i;
		[ A[ c ], A[ p ] ] = [ A[ p ], A[ c ] ];
		const d = A[ c ][ c ];
		for ( let j = 0; j < 2 * n; j ++ ) A[ c ][ j ] /= d;
		for ( let i = 0; i < n; i ++ ) {

			if ( i === c ) continue;
			const k = A[ i ][ c ];
			for ( let j = 0; j < 2 * n; j ++ ) A[ i ][ j ] -= k * A[ c ][ j ];

		}

	}

	return A.map( ( r ) => r.slice( n ) );

}

// ---- 4-velocity helpers, either chart ( par.chart )

export function dot4( g, a, b ) {

	let s = 0;
	for ( let i = 0; i < 4; i ++ ) for ( let j = 0; j < 4; j ++ ) s += g[ i ][ j ] * a[ i ] * b[ j ];
	return s;

}

// u^mu = g^mu_nu p_nu for the state ( p spatial covariant, pt )
export function uFromState( P, p, pt, par = shipParams ) {

	const gi = inverseMetric( P, par );
	const q = [ pt, p[ 0 ], p[ 1 ], p[ 2 ] ];
	return gi.map( ( row ) => row[ 0 ] * q[ 0 ] + row[ 1 ] * q[ 1 ] + row[ 2 ] * q[ 2 ] + row[ 3 ] * q[ 3 ] );

}

// covariant state from u^mu ( normalised here so g( u, u ) = -1 )
export function stateFromU( P, u, par = shipParams ) {

	const g = metric( P, par );
	const n = Math.sqrt( - dot4( g, u, u ) );
	const v = u.map( ( x ) => x / n );
	const low = g.map( ( row ) => row[ 0 ] * v[ 0 ] + row[ 1 ] * v[ 1 ] + row[ 2 ] * v[ 2 ] + row[ 3 ] * v[ 3 ] );
	return { P: [ ...P ], p: [ low[ 1 ], low[ 2 ], low[ 3 ] ], pt: low[ 0 ], tau: 0, t: 0 };

}

// observer 4-velocities in either chart: ZAMO u = ( 1, - omega Y, omega X, 0 ) / alpha ( rigid rotation in KS Cartesian,
// see circularOrbitState ), static u = ( 1, 0, 0, 0 ) / sqrt( 1 - f )
export function zamoU( P, par = shipParams ) {

	const a = par.spin, r = radius( P, par );
	const c2 = P[ 2 ] * P[ 2 ] / ( r * r ), s2 = 1 - c2;
	const Delta = r * r - 2 * r + a * a, Sigma = r * r + a * a * c2;
	const A = ( r * r + a * a ) ** 2 - Delta * a * a * s2;
	const omega = 2 * a * r / A, alpha = Math.sqrt( Math.max( Delta * Sigma / A, 1e-300 ) );
	return [ 1 / alpha, - omega * P[ 1 ] / alpha, omega * P[ 0 ] / alpha, 0 ];

}

// ZAMO Lorentz factor of a state: gamma = ( E - omega L ) / alpha, E = -pt, L = X pY - Y pX
export function zamoGamma( P, p, pt, par = shipParams ) {

	const a = par.spin, r = radius( P, par );
	const c2 = P[ 2 ] * P[ 2 ] / ( r * r ), s2 = 1 - c2;
	const Delta = r * r - 2 * r + a * a, Sigma = r * r + a * a * c2;
	const A = ( r * r + a * a ) ** 2 - Delta * a * a * s2;
	const omega = 2 * a * r / A, alpha = Math.sqrt( Math.max( Delta * Sigma / A, 1e-300 ) );
	return ( - pt - omega * ( P[ 0 ] * p[ 1 ] - P[ 1 ] * p[ 0 ] ) ) / alpha;

}

