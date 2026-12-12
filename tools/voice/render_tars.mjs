// Renders every TARS line in src/dialogue.json on a Kokoro TTS server into one audio sprite.
// Voice am_onyx at speed 0.92, each line loudness-normalised to -18 LUFS, 48 kHz mono.
// Writes <out>/tars.wav (the sprite), <out>/tars.webm (Opus) and <out>/dialogue.json with new offsets.
// Usage: node render_tars.mjs --url http://<tts-host>:8881/v1/audio/speech --lines src/dialogue.json --out <dir>
// The AAC fallback (assets/tars.m4a) is encoded from tars.wav afterwards.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const arg = ( k, d ) => { const i = process.argv.indexOf( '--' + k ); return i > 0 ? process.argv[ i + 1 ] : d; };
const URL_ = arg( 'url', process.env.TTS_URL ), LINES = arg( 'lines' ), OUT = arg( 'out' );
const VOICE = arg( 'voice', 'am_onyx' ), SPEED = Number( arg( 'speed', '0.92' ) ), LUFS = - 18;
if ( ! URL_ || ! LINES || ! OUT ) throw new Error( 'usage: --url <tts endpoint> --lines <dialogue.json> --out <dir>' );

const RATE = 48000, GAP = 0.25; // seconds of silence before and between lines
const RESPELL = [ [ /\b(hmm+|hm+)\b/gi, 'mm' ], [ /\bugh\b/gi, 'ug' ], [ /\bahh?\b/gi, 'oh' ], [ /\bTARS\b/g, 'Tars' ] ];
const speakable = ( s ) => RESPELL.reduce( ( t, [ re, to ] ) => t.replace( re, to ), s ).replace( /[\u2013\u2014]/g, ', ' ).replace( /\s+/g, ' ' ).trim();

const lines = JSON.parse( readFileSync( LINES, 'utf8' ) );
const work = join( OUT, 'work' );
mkdirSync( work, { recursive: true } );
const run = ( cmd, args ) => execFileSync( cmd, args, { stdio: [ 'ignore', 'pipe', 'pipe' ], maxBuffer: 1 << 28 } );
const silence = Buffer.alloc( Math.round( GAP * RATE ) * 2 );

const parts = [ silence ];
let at = GAP;
const out = {};
for ( const [ id, line ] of Object.entries( lines ) ) {

	const res = await fetch( URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify( { model: 'kokoro', input: speakable( line[ 0 ] ), voice: VOICE, response_format: 'wav', speed: SPEED } ) } );
	if ( ! res.ok ) throw new Error( id + ' ' + res.status );
	const raw = join( work, id + '.wav' ), pcm = join( work, id + '.pcm' );
	writeFileSync( raw, Buffer.from( await res.arrayBuffer() ) );
	// trim leading and trailing silence, measure loudness, then apply plain gain and a limiter
	const trim = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,';
	const m = spawnSync( 'ffmpeg', [ '-hide_banner', '-nostats', '-i', raw, '-af', trim + 'ebur128', '-f', 'null', '-' ], { encoding: 'utf8' } );
	const found = /Integrated loudness:\s*\n\s*I:\s*(-?[\d.]+) LUFS/.exec( m.stderr );
	const gain = found && Number( found[ 1 ] ) > - 70 ? LUFS - Number( found[ 1 ] ) : 0;
	run( 'ffmpeg', [ '-y', '-i', raw, '-af', `${ trim }apad=pad_dur=0.12,volume=${ gain.toFixed( 2 ) }dB,alimiter=limit=0.89:level=false`, '-ac', '1', '-ar', String( RATE ), '-f', 's16le', pcm ] );
	const clip = readFileSync( pcm );
	const dur = clip.length / 2 / RATE;
	parts.push( clip, silence );
	out[ id ] = [ line[ 0 ], [ +at.toFixed( 4 ), +dur.toFixed( 4 ) ], [ +at.toFixed( 4 ), +dur.toFixed( 4 ) ] ];
	at += dur + GAP;
	process.stdout.write( `${ id } ${ dur.toFixed( 2 ) }s ${ found ? found[ 1 ] : '?' } LUFS in\n` );

}

const body = Buffer.concat( parts ), header = Buffer.alloc( 44 );
header.write( 'RIFF', 0 ); header.writeUInt32LE( 36 + body.length, 4 ); header.write( 'WAVEfmt ', 8 );
header.writeUInt32LE( 16, 16 ); header.writeUInt16LE( 1, 20 ); header.writeUInt16LE( 1, 22 );
header.writeUInt32LE( RATE, 24 ); header.writeUInt32LE( RATE * 2, 28 ); header.writeUInt16LE( 2, 32 ); header.writeUInt16LE( 16, 34 );
header.write( 'data', 36 ); header.writeUInt32LE( body.length, 40 );
const wav = join( OUT, 'tars.wav' );
writeFileSync( wav, Buffer.concat( [ header, body ] ) );
run( 'ffmpeg', [ '-y', '-i', wav, '-c:a', 'libopus', '-b:a', '48k', '-vbr', 'on', '-application', 'voip', '-ac', '1', '-ar', String( RATE ), join( OUT, 'tars.webm' ) ] );
writeFileSync( join( OUT, 'dialogue.json' ), JSON.stringify( out ) );
rmSync( work, { recursive: true, force: true } );
console.log( `lines ${ Object.keys( out ).length }, sprite ${ at.toFixed( 1 ) }s` );
