// Renders every TARS line in tools/voice/lines.json on a Kokoro TTS server, one small file per line.
// Voice am_onyx at speed 0.92, each line trimmed of silence and loudness-normalised to -18 LUFS, 48 kHz mono.
// Writes <out>/<id>.webm (Opus, voip) and <out>/<id>.m4a (AAC, the Safari fallback), then the game's
// line table (--json, default src/dialogue.json) as { key: [ { id, text, tone, dur } ] } with each clip's length in seconds.
// Source format (--lines): [ { id, key, tone, text } ]. Tone is '' or d / w (humor), ds / db / ws / wb (humor then honesty).
// Usage: node render_tars.mjs --url http://<tts-host>:8881/v1/audio/speech --lines tools/voice/lines.json --out assets/voice
//        [--json src/dialogue.json] [--only id,id] (only re-renders the named ids, keeping the rest of the table)
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const arg = ( k, d ) => { const i = process.argv.indexOf( '--' + k ); return i > 0 ? process.argv[ i + 1 ] : d; };
const URL_ = arg( 'url', process.env.TTS_URL ), LINES = arg( 'lines' ), OUT = arg( 'out' ), JSON_OUT = arg( 'json', 'src/dialogue.json' );
const VOICE = arg( 'voice', 'am_onyx' ), SPEED = Number( arg( 'speed', '0.92' ) ), LUFS = - 18;
const ONLY = arg( 'only' ) ? new Set( arg( 'only' ).split( ',' ) ) : null;
if ( ! URL_ || ! LINES || ! OUT ) throw new Error( 'usage: --url <tts endpoint> --lines <lines.json> --out <dir> [--json <dialogue.json>]' );

const RATE = 48000;
const RESPELL = [ [ /\b(hmm+|hm+)\b/gi, 'mm' ], [ /\bugh\b/gi, 'ug' ], [ /\bahh?\b/gi, 'oh' ], [ /\bTARS\b/g, 'Tars' ] ];
const speakable = ( s ) => RESPELL.reduce( ( t, [ re, to ] ) => t.replace( re, to ), s ).replace( /[\u2013\u2014]/g, ', ' ).replace( /\s+/g, ' ' ).trim();

const lines = JSON.parse( readFileSync( LINES, 'utf8' ) );
const work = join( OUT, '.work' );
mkdirSync( work, { recursive: true } );
const run = ( cmd, args ) => execFileSync( cmd, args, { stdio: [ 'ignore', 'pipe', 'pipe' ], maxBuffer: 1 << 28 } );
const trim = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,';

// Previous durations, so a partial run keeps the table whole.
const known = {};
if ( existsSync( JSON_OUT ) ) for ( const list of Object.values( JSON.parse( readFileSync( JSON_OUT, 'utf8' ) ) ) ) for ( const e of list ) known[ e.id ] = e.dur;

const table = {};
let n = 0, total = 0;
for ( const line of lines ) {

	const { id, key, tone, text } = line;
	let dur = known[ id ];
	if ( ! ONLY || ONLY.has( id ) || dur === undefined ) {

		const res = await fetch( URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify( { model: 'kokoro', input: speakable( text ), voice: VOICE, response_format: 'wav', speed: SPEED } ) } );
		if ( ! res.ok ) throw new Error( id + ' ' + res.status );
		const raw = join( work, id + '.wav' ), pcm = join( work, id + '.pcm' );
		writeFileSync( raw, Buffer.from( await res.arrayBuffer() ) );
		// trim leading and trailing silence, measure loudness, then apply plain gain and a limiter
		const m = spawnSync( 'ffmpeg', [ '-hide_banner', '-nostats', '-i', raw, '-af', trim + 'ebur128', '-f', 'null', '-' ], { encoding: 'utf8' } );
		const found = /Integrated loudness:\s*\n\s*I:\s*(-?[\d.]+) LUFS/.exec( m.stderr );
		const gain = found && Number( found[ 1 ] ) > - 70 ? LUFS - Number( found[ 1 ] ) : 0;
		run( 'ffmpeg', [ '-y', '-i', raw, '-af', `${ trim }apad=pad_dur=0.12,volume=${ gain.toFixed( 2 ) }dB,alimiter=limit=0.89:level=false`, '-ac', '1', '-ar', String( RATE ), '-f', 's16le', pcm ] );
		dur = readFileSync( pcm ).length / 2 / RATE;
		const input = [ '-y', '-f', 's16le', '-ar', String( RATE ), '-ac', '1', '-i', pcm ];
		run( 'ffmpeg', [ ...input, '-c:a', 'libopus', '-b:a', '48k', '-vbr', 'on', '-application', 'voip', '-ac', '1', '-ar', String( RATE ), join( OUT, id + '.webm' ) ] );
		run( 'ffmpeg', [ ...input, '-c:a', 'aac', '-b:a', '48k', '-ac', '1', '-ar', String( RATE ), '-movflags', '+faststart', join( OUT, id + '.m4a' ) ] );
		rmSync( raw ); rmSync( pcm );
		process.stdout.write( `${ id } ${ dur.toFixed( 2 ) }s ${ found ? found[ 1 ] : '?' } LUFS in\n` );
		n ++;

	}
	( table[ key ] ??= [] ).push( { id, text, tone, dur: + dur.toFixed( 3 ) } );
	total += dur;

}

writeFileSync( JSON_OUT, JSON.stringify( table ) + '\n' );
rmSync( work, { recursive: true, force: true } );
console.log( `rendered ${ n }, lines ${ lines.length }, keys ${ Object.keys( table ).length }, ${ total.toFixed( 1 ) }s of speech` );
