// The camera: it rides behind the ferry, turns wherever the player looks, and
// drifts back behind the stern when the player stops looking round.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, lerp, smooth, turnTo } from './maths';
import { heightAt } from './places';

export interface View {
  camera: THREE.PerspectiveCamera;
  reset(heading: number): void;
  /** `aim` is something worth looking at, taken up only when the player is not looking round. */
  follow(dt: number, at: THREE.Vector3, heading: number, speed: number, lookX: number, lookY: number, aim: THREE.Vector3 | null): void;
  /** A slow turn about the harbour for the title. */
  drift(dt: number): void;
  /** The closing shot: draws back and up from the last lantern. */
  close(dt: number, at: THREE.Vector3): void;
}

export function makeView(kit: Kit): View {
  const camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.3, 1400);
  // Small things that the water need not mirror are on the second layer.
  camera.layers.enable(1);
  let yaw = 0;
  let pitch = 0.3;
  let still = 9;
  let reach = 13;
  let wander = 0;
  let closing = 0;
  let gaze = 0;
  const target = new THREE.Vector3();
  const place = new THREE.Vector3();
  const to = new THREE.Vector3();
  const look = new THREE.Vector3();
  // A tall, narrow view needs a wider lens to show the ferry and the shore on either side.
  const lens = (): void => {
    const want = camera.aspect < 0.8 ? 68 : camera.aspect < 1.2 ? 60 : 52;
    if (camera.fov !== want) { camera.fov = want; camera.updateProjectionMatrix(); }
  };
  const dry = (p: THREE.Vector3, clear: number): void => { p.y = Math.max(p.y, heightAt(p.x, p.z) + clear, 0.9); };

  return {
    camera,
    reset(heading) { yaw = heading; pitch = 0.3; still = 9; reach = 13; closing = 0; gaze = 0; target.set(0, -99, 0); },
    follow(dt, at, heading, speed, lookX, lookY, aim) {
      lens();
      if (lookX !== 0 || lookY !== 0) still = 0; else still += dt;
      yaw -= lookX;
      pitch = clamp(pitch - lookY, -0.12, 1.15);
      if (still > 1.8) {
        if (aim) {
          yaw += turnTo(yaw, Math.atan2(aim.x - at.x, aim.z - at.z)) * ease(0.8, dt);
          pitch += (0.24 - pitch) * ease(0.8, dt);
        } else if (Math.abs(speed) > 1.2) {
          const back = smooth(1.8, 3.4, still) * clamp(Math.abs(speed) / 6, 0, 1);
          yaw += turnTo(yaw, heading) * ease(1.5 * back, dt);
          pitch += (0.3 - pitch) * ease(0.7 * back, dt);
        }
      }
      to.set(at.x, 2.1, at.z);
      if (target.y < -50) target.copy(to);
      target.lerp(to, ease(7, dt));
      gaze += ((aim && still > 1.8 ? 1 : 0) - gaze) * ease(0.9, dt);
      reach += ((aim ? 17 : 12.5 + Math.abs(speed) * 0.18) * (camera.aspect < 0.8 ? 1.22 : 1) - reach) * ease(1.2, dt);
      const flat = Math.cos(pitch) * reach;
      place.set(target.x - Math.sin(yaw) * flat, target.y + Math.sin(pitch) * reach + 0.4, target.z - Math.cos(yaw) * flat);
      dry(place, 1.4);
      camera.position.copy(place);
      // Looking level, the view lifts to the sky; looking down, it settles on the deck.
      const ahead = lerp(9, 1.5, smooth(0, 0.9, pitch));
      const lift = lerp(5.5, 0, smooth(-0.12, 0.5, pitch));
      look.set(target.x + Math.sin(yaw) * ahead, target.y + lift * (ahead / 9) + 0.5, target.z + Math.cos(yaw) * ahead);
      // While something is happening in the sky the view tips up to it and keeps the ferry at its foot.
      to.set(place.x + Math.sin(yaw) * 20, place.y + 4, place.z + Math.cos(yaw) * 20);
      camera.lookAt(look.lerp(to, gaze));
    },
    drift(dt) {
      lens();
      wander += dt * (kit.reducedMotion ? 0.008 : 0.026);
      const a = 1.29 + Math.sin(wander) * 0.1;
      camera.position.set(Math.cos(a) * 77, 4.6 + Math.sin(wander * 0.7) * 0.9, Math.sin(a) * 77);
      // On a wide view the menu stands at the left, so the jetty is set to the right of it.
      const toward = camera.aspect < 0.9 ? 1.56 : 1.47;
      camera.lookAt(look.set(Math.cos(toward) * 104, camera.aspect < 0.9 ? 3 : 5.2, Math.sin(toward) * 104));
    },
    close(dt, at) {
      lens();
      closing += dt;
      const k = kit.reducedMotion ? 0.4 : smooth(0, 16, closing);
      const away = Math.atan2(-at.x, -at.z) + 0.5 - closing * (kit.reducedMotion ? 0 : 0.012);
      const far = lerp(17, 46, k);
      to.set(at.x + Math.sin(away) * far, lerp(6.5, 11, k), at.z + Math.cos(away) * far);
      dry(to, 2);
      camera.position.lerp(to, ease(0.9, dt));
      to.set(at.x, lerp(4, 11, k), at.z);
      target.lerp(to, ease(1.1, dt));
      camera.lookAt(target);
    },
  };
}
