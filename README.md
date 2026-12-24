# Gargantua

A browser space game set around the spinning black hole from Interstellar. You pilot
a Ranger in orbit around Gargantua, dock with Endurance, fly down to the worlds of the
system and, when you are ready, go through the wormhole to Saturn. Each frame bends the
light around the hole on its way to your eye, and clocks run slower the deeper you go.

**Play it now: https://ghzgod.github.io/gargantua/** (desktop, tablet or phone)

![The Ranger in orbit around Gargantua](docs/images/black_hole.jpg)

## What you can do

- Fly a Ranger around a real Kerr black hole. The sky is traced along curved light
  paths each frame, with an accretion disk colored by its temperature, Doppler beaming and catalog stars.
  Time dilation is computed from your orbit, so ship time and Earth time drift apart.
- Dock with Endurance. Line up on the spinning ring's hub by hand with precision
  thrust and lateral jets, or let TARS fly the approach. Hard seal, then undock when
  you want to leave.
- Walk through Endurance. Leave the pilot seat, climb aft through the hatch and
  the hub tunnel, and explore the decks of the ring while it turns.
- Enter planet atmospheres without a loading screen. Fly from orbit down through the
  clouds and land on three worlds, among them the ocean world and the ice world.
- Step outside the Ranger and run around with TARS. Open the hatch, walk out in the
  planet's gravity, and TARS comes along. Approach him and choose Talk to TARS.
- Cross the wormhole to Saturn. View all eight planets through the telescope
  or plot a course to one in the Ranger or Endurance.
- Cross Gargantua's horizon. Fly in far enough and the hole will not let you leave.
- A cockpit where every instrument works. Dials, screens, lamps and switches all read
  the live state of the ship: fuel, thrust, speed, ship and Earth clocks, tidal stretch,
  time dilation, frame dragging and docking range.
- Plays on a phone. A touch stick, a thumb cluster for thrust and brake, and camera
  buttons along the top. On iPhone, add it to the Home Screen to play full screen.

| | |
| --- | --- |
| ![Ranger cockpit with live instruments](docs/images/cockpit.jpg) | ![Endurance in orbit around Gargantua](docs/images/endurance.jpg) |
| ![The hub tunnel into Endurance](docs/images/endurance_interior.jpg) | ![The Ranger down on the ocean planet](docs/images/ocean_planet.jpg) |
| ![On foot beside the Ranger with TARS](docs/images/tars.jpg) | ![Endurance at Saturn after the wormhole](docs/images/saturn.jpg) |
| ![Earth through the ship's telescope](docs/images/telescope.jpg) | |

## Fan project

Gargantua is made by fans of the film Interstellar (2014). It is not affiliated with,
sponsored or endorsed by Paramount Pictures, Warner Bros. Pictures, Legendary Pictures,
Syncopy or Lynda Obst Productions. Interstellar and its characters, ships, places and
designs are the property of their respective owners. All rights reserved. Full credits
for the data, models, fonts and music are in [CREDITS.txt](CREDITS.txt).

## Requirements

The first key press or click enables audio. Use a phone, tablet or desktop browser with WebGL 2 and graphics
acceleration. Mobile controls start with low graphics and a 30 fps limit.
Open Flight menu, then Settings, to adjust either one. WebGPU uses a secure context or localhost.

## Play

Use Flight menu in the top right and choose Credits & downloads.
Save offline game downloads Gargantua.html. Open it directly in a modern desktop browser.
Download source saves the editable project and a standalone copy.
On a desktop, use the square corners beside Pause to enter fullscreen.
On a phone, open the Flight menu and choose Enter fullscreen. On iPhone,
use Share, then Add to Home Screen in Safari and launch the game from there.
Press H to hide instruments. Use H again or tap the small restore label.
If you are using the source archive, extract it, open a terminal in its
Gargantua folder and run the following command.

    python3 -m http.server 3000 --bind 127.0.0.1

Then open http://localhost:3000/. The compiled game and assets are included.
There are no external services or accounts to configure.

## Touch controls

Use the camera button at the top left to switch views. Choose Mounts again
to cycle through the hull cameras. Tap the route or instrument readings
beside the camera for the full arrival time, speed, fuel, clocks and docking
or descent guidance. Tap again to close.

Tap Roll in space or Bank near a planet, then hold Left or Right.
Gear, drag and docking controls appear here when available. Use the
Flight menu for engine and crew actions.

The stick and thrust controls hide during assisted flight. Tap Take
control to fly manually.
To skip docking and the trip, tap Sleep as soon as the route starts.

The map, flight plan, TARS and manual controls slide in from the right.
The ship keeps moving while you use them. Choose **Dock to Endurance**
from the flight menu, TARS or the map to rendezvous from orbit. Take
control hands you the ship immediately. Pause stops the simulation.

During manual flight near a planet, open **Thrust** at the bottom of the
screen. Drag Main and Lift independently, or use the arrow keys on a
slider. Folding the controls keeps both settings. Hover sets lift to
balance the local gravity in level flight. Use Brake to slow a descent
or double-tap Lift to hold height. A lower setting allows a descent.
Cut releases both levers and altitude hold. The ship keeps its momentum.

| Gesture | Result |
| --- | --- |
| Move the left stick | Steer while seated, move on foot or move the free camera in space |
| Drag the scene | Look around the cockpit or turn on foot. Tap Face forward to recenter while seated |
| Hold Main or Retro | Forward or reverse thrust |
| Open Roll or Bank and hold Left or Right | Roll in space or bank in the atmosphere |
| Hold Lift | Climb vertically |
| Tap Thrust | Set Main and Lift power, balance gravity or cut both engines |
| Slide from Main onto Lift | Keep forward power and add lift with one thumb. Slide back to Main for forward power alone |
| Double-tap Lift | Hold altitude. Press Lift again to climb |
| Hold Brake or Drag | Brake or add aerodynamic drag |
| Tap Gear | Extend or retract the landing gear |
| Tap Fine near Endurance | Toggle precision thrust |
| Tap RCS near Endurance | Switch the stick to lateral and vertical translation. Tap again to steer |
| Hold Run and move the stick | Move faster outdoors or along the station ring |
| Tap Jump outdoors or aboard Endurance | Jump in local gravity |
| Slide from Run onto Jump | Keep sprinting through takeoff |
| Tap Push off when Endurance stops spinning | Float, then steer with the stick and your view |

Touch controls appear on touch devices and narrow windows. On a phone,
use the orbit icon for the map and the waveform to talk to TARS.

After landing, walk aft to open the hatch. Wait for the lock to match
the outside pressure, the hatch to unlock and the ramp to extend. TARS
shows the current pressure in kPa. After you board, the pilot waits for
TARS, retracts the ramp and seals the hatch. Lift becomes available when
the lock has returned to cabin pressure.
Tap Leave seat and walk aft to exit. Walk back to the seat to sit down.
While aboard the Ranger, tap Undock from any camera to return to the
pilot seat, start the engines and release the clamps.
If you see a key in the instructions, tap the corresponding action on screen.

## Flight

| Control | Action |
| --- | --- |
| C | Cycle cockpit, chase, free cam and three mounted views, plus docking and underside views in space. On foot, cycle helmet, third person and free cam |
| 1, 2, 3 | Cockpit, chase, free camera |
| 4, 5, 6 | Ranger wing, aft, nose or Endurance rim, berth, drives |
| I | Start or shut down the Ranger when landed or in free flight |
| W, S, Shift | Forward thrust, reverse thrust, boost |
| Arrows | Down raises the nose by default. Left and right roll in space and turn in atmosphere |
| A, D | Strafe in space, bank in atmosphere, turn while walking forward |
| 7 | Watch the seals and hooks during docking |
| 8 | Inspect the sealed underside port in space |
| T | Take control during assisted flight or select an autopilot task |
| Space | Lift in local flight, jump on foot, brake in space or restart after signal loss |
| Double-tap Space | Engage altitude hold in local flight |
| B | Brake and arrest sink in local flight, or show the deck map aboard Endurance |
| L | Extend or retract the landing gear |
| Z | Add aerodynamic drag or use precision thrust near a docking port |
| J, K, U, N | Yaw left or right in space, translate up or down |
| Drag in cockpit | Look around from a pilot seat |
| Drag in Chase | Orbit the ship. Release to ease back behind it |
| V or double-click | Recenter the seated view |
| F | Stand up or take the pilot seat |
| O | Teleport from the docked Ranger to the Endurance pilot seat |
| U | Return to the Ranger from Endurance, or undock from anywhere inside the Ranger. In Free Cam, use the on-screen Undock Ranger button. |
| WASD, drag, Shift | Walk, look around and run |
| Free Cam | WASD flies the ship. Move the camera with I, J, K, L and rise or descend with U and N. Tap Shift to cycle camera speed |
| Hold R in Chase | Look behind the ship |
| G, E | System map, TARS |
| Q, X | Planet scan, contextual action |
| M, H | Mute sound, hide instruments |
| Esc, / | Pause, controls |

In Flight settings, choose Hold or Toggle independently for W and Shift. With both set to Toggle, tap W to accelerate and tap Shift to add boost. Tap Shift again for normal thrust, or tap W again to coast. Braking and reverse clear both switches.

## Rendezvous

Press E or select Endurance on the system map (G) and choose Return to Endurance.
TARS matches the station's spin and holds about 12 meters from the port.
The Auto Dock prompt gives you ten seconds at 1×, even during fast-forward.
Choose Yes (Y) to start docking immediately or wait for the timer to expire.
Choose No (N) or Take control (T) to dock manually. Automatic docking
resumes your previous time speed.
Use 1× to watch the initial burn. Press F or tap Leave seat while TARS flies.
Walking and looking around leave the course active. Return to the pilot seat and use F to sit.

| Phase | What to look for |
| --- | --- |
| Alignment | TARS turns toward the staging point and cancels existing drift. |
| Acceleration | TARS commands W and Boost. The rear engines light and spool up to 100%. |
| Coast | Long approaches reach the 100.8 m/s local speed limit. The engines cut out and the HUD shows the time until braking. This docking limit is relative to Endurance. The velocity shown in open space includes orbital motion. |
| Flip | With 100 m between the collars, the Ranger brakes and pitches forward through 180°. The wings twist into alignment as the tail comes around. |
| Braking burn | A short engine burn brings the Ranger to a stop with 12 m between the collars. |
| Spin match | The Ranger matches the rotating port over five seconds before closing the gap. |
| Final approach | Translation jets control alignment. Closure slows to 0.115 m/s for the last 75 cm. |

Fuel defaults to Infinite (∞). Choose Realistic under Fuel in Flight settings to use
separate tanks. In this mode, docking from the standard start uses about half the Ranger’s tank.
Range, drift, available fuel, the ring and braking distance constrain the burn.
Very short maneuvers may use just the reaction control system (RCS).
A full-power translation jet provides much less acceleration than a main engine.

Press 7 to watch the jaws close. After contact the hooks
engage in sequence, the collar tightens and pressure equalizes. These 12 seconds
are included in the estimate. The hatch stays locked until this finishes.

For a manual approach use S in short pulses to back toward the port. Right arrow rolls
with the initial spin of 5.6 rpm. Use left arrow to match a reversed ring.
Aim for less than 0.15 m/s closing speed, 22 cm lateral offset, 4 degrees
of aim error, 6 degrees of roll error and 2 degrees per second of spin error.
A missed latch keeps the hatch closed and pushes the Ranger away.

After docking, press F to stand. Hold W through the Ranger aisle into the
hub. Hold Shift to run and press Space to jump. Your speed carries through
the jump. Gravity weakens near the hub. When the station stops spinning,
press Space to push off. Look up or down and hold W to steer, then release
it to drift. At the ladder, press L or select Ladder down.
Boot sounds follow each step on the deck. Running gives a heavier beat,
the ladder rings under your boots, and drifting in zero gravity is quiet.
Walk around the ring or press F at the pilot station to take the helm.
Press L to stop or resume climbing. To return, press L by the ladder
behind the Command seat and walk back into the Ranger, or select
Teleport to Ranger (U) to stand beside its pilot seat. From anywhere inside
the Ranger, select Undock Ranger. Your pilot walks to the seat, straps in
and starts the engines before release. You can cancel while the crew is
getting ready. Free Cam keeps its view and U still moves the camera up.
The aft pressure door sits in a recess in the loading ramp. The ramp folds
down on the surface. After docking, the center opens into Endurance while
the rim stays locked to the station. The floor hatch is circular.
Press 8 outside or look down while walking aft to see its two faces.
It stays sealed. Use the aft port to transfer to Endurance.

Call TARS from either ship or on a surface walk. Within two meters, the
Talk to TARS prompt appears. Press E to talk. Farther away, he comes to you when called.
Reloading restores your position and viewing direction aboard ship.

The Ranger is attached ahead of the hub, with its aft hatch facing the ring.
The ring and Ranger exhausts point in the same direction. Press 2 for
Chase. After the hard seal, stay in the Ranger seat and use W or S to
fly Endurance. Hold Shift with W for boost. The local speed readout
shows motion relative to your orbit. Use the arrows for pitch and roll, J and K for yaw.
On release, Chase faces the Ranger
head-on. The Ranger keeps the ring's spin for three seconds, then its
thrusters ease it level. Manual steering overrides the leveling maneuver.
Apply forward thrust with W. After 70 meters of separation, Chase begins
a five-second swing behind the Ranger.
Use arrows to aim. In docked Chase or at the Endurance helm, left arrow reduces
the signed spin rate and right arrow increases it. Release to keep the current rate.
The ring pauses for one second at zero. Release there to float or keep
holding to reverse. Both directions produce gravity. The chase camera
follows pitch and yaw while leaving axial spin visible. In Free Cam, WASD still flies the ship. To see the Command cockpit from outside, look
at the engine side of the ring where the ladder spoke meets the rim.
The wide window has two dark posts and an amber light at either end.
Use C to return to a piloting view.

Opposing jets change the ring's spin without accelerating the ship forward.
At 8 rpm, TARS warns you to countersteer. Watch the load at your seat.
The same spin produces much less force near the hub than out on the ring.
If your vision narrows, hold the indicated roll control to slow down.
If you black out, TARS brakes to 5.6 rpm in the current direction.
Release the roll control before resuming. At extreme speeds, the ring
can break before the rescue. The docked Ranger can separate at the hub.
The game varies the failure speed once per incident.

## Expeditions

Press G, choose a destination and select Plan flight. TARS offers direct
flight and optional scenic flybys, which take longer and burn more fuel because
Endurance's 2g drive outweighs the flyby boost. The estimate includes docking, both
powered legs for a flyby and braking into orbit. Each craft has its own tank.
TARS checks both before departure. A faster exit from a flyby can still
mean a longer trip and more fuel overall. The Ranger docks first, then
Endurance takes over. Deploy the Ranger in orbit to reach the surface.

During docking, transfers and scenic orbits, choose 1×, 2×, 4×, 8×, 16×, 32×, 64×,
100× or 500× above the flight view. Press T or select Take control to fly manually at 1×.
Steering or applying thrust during assisted flight makes Take control glow.
TARS holds the course while you walk or move the camera.
The scenic orbit circles a nearby planet or, in open space, Gargantua.

Normal transfers on the system map run on ship time. The estimated flight
can take days. You can select Crew sleep as soon as the flight starts,
including the approach to Endurance. Confirm sleep to finish docking and
wake at the selected destination. A manual approach stops short of the port.
With local browser storage enabled, refresh resumes the latest frame, including
the camera, clocks, position, fuel, walking, current course, gear, damage,
pressure, oxygen, surface weather, time speed, audio and graphics preferences.
The simulation waits for assets to load. Reopening an active interplanetary cruise
after closing the tab allows travel at 1× while away. Held buttons are released.
The footer shows the build version and update time. Select Update when a
new version appears to save the current position and reload in the same tab.
Use one tab per game. Saves belong to the browser and site or local file,
so downloading the game does not transfer your progress. Private browsing,
disabled storage and restrictions on file URLs may prevent persistence.
Use Flight settings and Restart flight for a fresh mission.

### Collision and pressure

A failed latch at low speed separates the ships. Hitting a rotating module,
spine, central hub or port at speed damages the sections in contact. Select
the damage readout to see the affected locations, integrity, pressure, station
rotation and drift. An off-center impulse changes angular momentum. The ring
can wobble around its new axis. Leaks vent gas, adding recoil as pressure falls.
Pressure is tracked separately in each isolated volume. The exposed engines
and wings have no pressurized cabin volume. An engine hit can reduce thrust.

A survivable impact leaves you in control. A catastrophic breach ejects the
suited pilot. Use arrows or the touch stick to look around as you drift.
The three-minute emergency oxygen reserve is a gameplay setting. The impact
model uses approximate hull bounds, simplified masses and an isothermal gas
model. The debris uses detached parts and triangles of the rendered vessels.
The flash and vent effects are simulated light and gas.

### Atmosphere and surface

In orbit, choose guided or manual descent, or stay in orbit. On a guided
departure, TARS flies straight out along the port axis. If the ring
blocks the approach, the Ranger moves sideways to clear it before turning.
For manual flight, W builds forward thrust. Watch the entry bands and use
B to slow before the cloud deck. Keep room to brake. At 100 m/s downward,
even 17 m/s² of net upward acceleration needs about 294 meters to arrest
the descent without drag. Steer between the shelves on Mann’s Planet.
T hands control back without ordering an ascent. E opens the TARS panel
with sensor readings and assisted flight commands.

Hold Space or touch Lift to build vertical thrust. On release the jets
hold briefly and fade to idle over two seconds. Tap again during the
fade to build from the current level. Combine lift with W to build speed.
Look for the forward flight indicator before easing off Space. Pitch up
to flare and use Z for extra drag. The lifting body needs power and airspeed
to sustain flight. Without power it loses altitude. Double-tap Space to
hold height. Yaw with left and right arrows. Press Space again to resume
manual lift. Release movement controls in a hold to brake drift. Allow stopping distance near terrain. Hover consumes fuel. Keep wings level for touchdown.

| Contact | Maximum sink | Maximum ground speed |
| --- | --- | --- |
| Gear retracted | 2.4 m/s | 7 m/s |
| Gear fully extended | 5 m/s | 13 m/s |

Normal touchdown leaves the engines idling. I shuts them down or starts
them. F leaves the seat and opens the ramp. Walk down the aisle and out
the back. C changes view. Press Space to jump. TARS surveys independently.
Use E to ask him to follow, hold, return or take samples. X collects the
amber sensor. Walk back up the ramp, through the cabin to the front seats
and press F. Wait for the crew and seal before takeoff.

### Surviving Miller’s Planet

One hour here adds seven years to the Earth clock. After the first day,
the clock shows elapsed years, days and hours. The line under the time
dilation factor shows how much time passes on Earth per local hour.

The wave train follows the ship clock even while off-world. The local
period is 250 seconds. Arriving near a wave can leave very little time.
On Miller, one local hour equals seven Earth years at the surface. Both clocks
remain visible on the HUD. A flooded Ranger slides down the incoming face with
no engine power. Recovery controls appear only when their action is available.
Mann has frozen cloud shelves. Mann and Edmunds have no timed fatal weather.
Crashes and high-speed ground impacts can still end a flight.

1. Return to your seat and seal the hatch before the wave hits. Watch the
   height and speed as the Ranger rises, pitches over and slides down.
2. When the hull settles, press X to open the drains. Wait for gravity
   drainage to finish. Residual water needs pressure pulses.
3. Press X once per pulse. Wait for full pressure between pulses. Each
   valve opening spends 0.75 percentage points of propellant. Short
   intervals can waste gas without removing much water.
4. When the intakes read dry, wait for at least 78% pressure. Press X to ignite. Wait for
   the engines to stabilize. Hold Space to lift off or use E to request
   a guided ascent. Another wave can flood the engines again.

## Survey

Visit Miller’s Planet, Mann’s Planet, Edmunds’ Planet and the wormhole.
Use Q for scans or collect the surface sensors. Hold position for three seconds
to finish scanning. Return all four scans to Endurance.

### Wormhole and Solar System

Open G, select Wormhole and plan a flight. Endurance completes the long journey.
At the mouth, aim at the center and hold W, or press X for TARS to fly through.
TARS can also fly back through the same throat. Manual control preserves your
exit speed, so brake if you want to linger near Saturn. The 1 km throat radius
comes from James, von Tunzelmann, Franklin and Thorne, Visualizing Interstellar’s
Wormhole (https://arxiv.org/abs/1502.03809). The lens effect and crossing
geometry are simplified. The guided crossing follows an angled path through the throat.

Press G on the Saturn side and select a planet. Telescope follows the planet
from your ship. The chart uses [JPL orbital elements](https://ssd.jpl.nasa.gov/planets/approx_pos.html)
and [rotation models](https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc)
at the current UTC time. Surface imagery and clouds are illustrative.
The display compresses distances and enlarges planets for visibility.

Choose Fly to send Endurance at 2g or an undocked Ranger at 1g. The planner
uses the current positions and includes braking. Crew sleep advances the
flight to arrival. A new course keeps Cockpit or Chase and switches other
camera views to Chase.

## Simulation

Graphics and Frame rate both start on Auto. Touch devices and compact windows
start at Low and 30 fps. Larger windows start at High and 60 fps, or Medium
and 30 fps on devices with limited resources. Auto uses local frame timing,
processing time and skipped sky frames. Under load it reduces detail first,
then limits updates to as few as 20 per second. It restores performance in
steps after sustained smooth flight. Flight time follows elapsed time.

Choose Low, High or Ultra to hold a detail level. Ultra traces finer rays near
Gargantua, uses shadow maps up to 4096 pixels and improves reflections. It uses
native viewport pixels up to 4K, with a lower cap on constrained devices.
Choose 20, 30 or 60 fps to set an update limit. Max follows the display.
Higher settings can use more power. Each choice saves independently on this
device. Select Auto in either row to return control to the game.
Settings shows the current detail, frame limit, sky renderer and drawing resolution.

On compatible hardware the sky uses WebGPU passes, including numerical Kerr photon tracing, temporal
accumulation, sharpening and bloom. Three.js draws the vessels, interiors and
worlds in WebGL 2. The WebGL sky solver uses the same photon equations with
separate geometry and lighting passes. Software graphics normally reproject
a precomputed sky for the default spin. Devices without renderable floating
point textures use the cache if WebGPU is unavailable. WebGL 2 is required
for the flight layer.

Long courses use a fixed route with 2 g proper acceleration and midpoint
braking. Destinations stay fixed in the chart frame. Coasting uses a simplified,
central force model with the prograde Kerr circular frequency.
This is a fictional propulsion model. TARS uses a 4 t Ranger tank and
a 100 t Endurance tank. The Ranger docking estimate depends on changes in
speed and maneuver time. Endurance uses a 100 t dry mass and an effective
exhaust speed of 185,000 km/s. Flybys use a patched-conic estimate with
assumed planetary velocities and an 8.8 km/s excess speed. The speed change
is applied at the encounter between two modeled legs. These estimates do
not propagate a moving planetary system or price every course correction.
The route excludes landing and the return trip. A resumed course starts
a new estimate from the current position. Docking uses a separate local meter scale. The three local flight zones use effective
radii of 12, 13.5 and 14.7 km. At 1,800 m the flight computer changes
coordinates. Orbital and local views share one curved horizon, cloud field,
sun direction and day-night cycle. The atmosphere uses twelve samples along
each line of sight to estimate scattering and absorption. The dry landing sites have a limited flat
approach area. The 1.13 km nominal breaker is a traveling analytic profile.
Five probes drive buoyancy and attitude. Gravity projected onto the
slope, horizontal flow and drag drive hull motion. Seven short waves use
finite-depth dispersion. A 128 by 128 shallow-water grid adds local wakes.
The breaker does not resolve three-dimensional fluid flow or hull damage.
The game assumes 1.30 g on Miller, 0.80 g on Mann and 1 g on Edmunds. The buoyancy model, purge cost and ignition sequence are gameplay
approximations. Oxygen is an oxidizer, and the game counts its use against
the combined propellant reserve. The approximate clocks, wave timing,
spin matching, six capture hooks and pressure sequence are game models.

To try the one-way cinematic descent use G, Gargantua and Cross horizon.
If docked, both vessels descend together. The Ranger burns off its sideways
motion, then falls along the Kerr geodesic with the clock sped up, so the
fall takes about twenty seconds. Taking the controls hands you the real state
at once. Free flight everywhere follows Kerr geodesics, and time dilation is
tuned so that Miller's orbit runs at one hour to seven years, rising toward
the horizon. At the horizon the clock slows again and the final plunge is
shown in slow motion, modeled as radial infall. The stretch and squeeze
follow the actual tidal acceleration 2/r^3 on the hull, in the cockpit view
and the chase view alike. The Signal lost card appears only after the craft
is completely stretched, then a short hold. At this mass a real craft would
survive the crossing; the stretch is shown close to the singularity.

The helmeted suit uses a skeleton, weighted fabric, a procedural gait
and leg inverse kinematics. Foot placement samples the ground and ramp.
There is no full cloth or muscle simulation.

The interiors are reconstructions. The displays change during flight.
Individual switches and analog dials are decorative. Endurance movement
uses a standing collision footprint against the rendered room solids.
The cabin uses a stabilized frame. Interior paths simplify the exterior
geometry and the change in gravity along the spoke.

## Rendering budget

The game prepares terrain during entry. On the surface the main loop
skips orbital updates and sky tracing, retires the sky history and bloom
buffers and drops the station and its detailed deck collision mesh. It
keeps shared assets, sky source images and compiled pipelines available.
On ascent it rebuilds the station and releases terrain buffers when clear.
Low and reduced detail also scale down terrain rendering during approach.

## Development

Use Node.js 20 or later, npm and Python 3. Run npm ci, then npm test and
npm run package. This builds dist, the standalone HTML and the source ZIP.
Run npm start after building to serve dist locally. Gameplay modules are in src. The two
light solvers are src/kerr.wgsl and src/ray.glsl with src/light.glsl.
See CREDITS.txt for provenance and license texts. This personal build includes
supplied meshes whose redistribution terms have not been verified.

## Build checklist

- [x] Show current graphics and frame limits on separate lines. Preserve the position of the flight settings when changing either.
- [x] Add an expandable Flight menu, time selector, fullscreen button and HUD restore label.
- [x] Restore offline game and source downloads in the hosted credits panel.
- [x] Save manual and automatic flight, pressure, damage, surface state and camera locally.
- [x] Change drawing resolution, ray steps, shadows and water with the quality preset.
- [x] Use available boost, then brake and synchronize with the ring before final capture.
- [x] Keep cockpit seating and the arrival prompt usable while TARS flies.
- [x] Maintain VTOL across atmosphere boundaries and show both clocks on the surface.
- [x] Keep one moving wave train, use an unpowered slide and gate X by recovery state.
- [x] Remove timed deaths on dry planets and check extended surface stays.
- [x] Cross the wormhole manually or with TARS and observe all eight Solar System planets.
- [x] Break off model pieces, track pressure per compartment, apply recoil and simulate emergency oxygen.

- [x] Add a touch stick, multi-touch thrust and lift, gear, braking, roll, docking trim, camera control and EVA actions. Check phone layouts in Chromium emulation.
- [x] Rework the supplied Ranger hull, close the aft underside and attach all four lift nozzles.
- [x] Use common attitude and translation inputs for manual and assisted docking, with thrust, RCS and coast indicators.
- [x] Watch both collar faces and capture hooks on camera 7. Stay seated in the Ranger after docking.
- [x] Walk the connecting passage in both directions. Let the pilot look around and return to forward view.
- [x] Offer fuel comparisons, time controls and a nonblocking course prompt.
- [x] Support manual atmospheric entry and reversal, hazard guidance, independent VTOL and main power, altitude hold, air braking and manual gear.
- [x] Retain engine state on routine touchdown. Provide a separate manual pressure and ignition sequence after flooding.
- [x] Track Miller’s wave train on mission time. Connect tide motion to hull position and rotation.
- [x] Show sensor readings, suppress return calls inside the cabin and separate robot field tasks from player movement.
- [x] Exercise lifting, coasting, docking, walking, landing, recovery and hazard cases in the simulation checks.
- [x] Compare the default TARS burn to manual W input and test throttle continuity after reloading the flight.
- [x] Inspect the visible cabin, seat and pressure door features in the supplied stills. Rebuild the paired side windows, seat bolsters, stitching and control plates. Move the seated camera with the chair.
- [x] Register the floor hatch to the ventral collar. Check opposite normals, center lines, rim coverage and the walkable path past the sealed hatch.
- [x] Fit and test the traveling wave profile against laboratory measurements. Test the separate hull response, drainage, oxygen pulses, failed ignition and relaunch in the game.

## What the measurements establish

The Ranger measures 18.50 m from nose to aft seal and 11.20 m across
the wingtips. The supplied drawing gives approximate dimensions. The game
retains the rear service housing from the uploaded mesh. The new pressure
shell has 22 separate panes, including a low trapezoidal windshield for
each front seat. The cabin lining follows those openings.

Both floor hatch faces sit 5.56 m aft of the model origin, 0.251 m apart.
The opposing aft seals meet at a 13.795 m center separation, putting the
nose 23.95 m ahead of the station center. The Ranger seal sits 14 cm above
the ramp. Six jaws on the Endurance receiver draw the seals together.

The exterior draws on supplied stills 10, 26 through 28, 30, 35, 36 and
49. Stills 19 through 23, 32, 40, 41, 45 and 47 informed the cabin, seats
and hatches. Hidden surfaces and instrument positions are approximations.

For Miller’s Planet, src/measurements.js compares the wave shape with 299
samples of a breaking solitary wave from NOAA’s Synolakis benchmark.
The comparison aligns the measured crest position and amplitude in each
frame. Error is root mean square deviation as a percentage of peak height.

| Dimensionless time | Samples | Previous shape | Revised shape |
| --- | --- | --- | --- |
| 15, used to fit widths | 82 | 14.65% | 1.95% |
| 20 | 67 | 17.61% | 10.26% |
| 25 | 73 | 39.44% | 30.08% |
| 30 | 77 | 27.78% | 16.85% |

The largest mismatch occurs as water runs up the beach. The model uses
the crest displacement between times 15 and 20 to set the travel speed.
The test suite also runs a separate one-dimensional shallow-water solver
against the four snapshots. That solver runs only during testing.
The game scales height and horizontal length independently for the scene.
The benchmark cannot verify kilometer-scale breaking waves, pressure on
the Ranger, or the real motion of a spacecraft riding a wave.

## Music

The default build plays an original lo-fi score with Web Audio. Music starts
after the first key press or click. The source archive builds with this score.

For private listening, run `COVERS_SRC=/path/to/folder tools/music/fetch_covers.sh`
with both the WebM and M4A versions of the six tracks in that folder. Use
`MUSIC=covers npm run build` to play them locally. Run `npm run package` to
build the game and downloads with the original score again.
